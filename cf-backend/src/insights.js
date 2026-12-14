// 与玩家账号、旧存档完全分开。一次页面加载一个 visit，同一浏览器一个 visitor。
// 只用服务器时间，计数和前台秒数由客户端累计，重试、乱序均按序号处理。
const HOUR = 3600;
const DAY = HOUR * 24;
const BJ = HOUR * 8;
const ID = /^[0-9a-f]{32}$/;
const MODES = ['menu', 'play', 'death', 'ending', 'hidden'];
const text = v => typeof v === 'string' && v.length <= 64 && !/[\x00-\x1f\x7f<>]/.test(v);
const number = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const status = code => new Response(null, { status: code });

function valid(p) {
    return p && typeof p.visitor === 'string' && ID.test(p.visitor)
        && typeof p.visit === 'string' && ID.test(p.visit)
        && number(p.seq, 1e9) && p.seq > 0 && MODES.includes(p.mode)
        && typeof p.playing === 'boolean' && (p.mode === 'hidden' || p.playing === (p.mode === 'play'))
        && number(p.starts, p.seq) && number(p.resumes, p.seq) && number(p.seconds, 31536000)
        && text(p.chapter)
        && (p.kind === undefined || (['death', 'ending'].includes(p.kind) && text(p.label)
            && p.label.trim() && (p.mode === p.kind || p.mode === 'hidden')));
}

export async function pulse(req, env, now = Math.floor(Date.now() / 1000)) {
    // 浏览器跨站表单也能发送 text/plain，校验来源后才能写。仅显式开启本地测试时放行回环地址。
    const origin = req.headers.get('origin') || '';
    const local = env.METRICS_LOCAL === '1' && /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
    if (!local && (!origin || !(env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim()).includes(origin))) return status(403);
    if (Number(req.headers.get('content-length')) > 2048) return status(413);
    if (!/^text\/plain(;|$)/i.test(req.headers.get('content-type') || '')) return status(415);
    const raw = await req.text();
    if (raw.length > 2048) return status(413);
    let p;
    try { p = JSON.parse(raw); } catch { return status(400); }
    if (!valid(p)) return status(400);
    const { visit, visitor, seq, starts, resumes, seconds, mode, chapter } = p;
    const db = env.DB;
    const bucket = now - now % HOUR;
    // 整批事务内先算新增量，再推进页面快照。仅切换小时也不会重算一局。
    const batch = [
        db.prepare(`INSERT INTO play_hours
            (bucket,visit,visitor,views,starts,resumes,seconds,played,played_at,chapter)
            SELECT ?1,?2,?3,v.visit IS NULL,
                max(0,?5-coalesce(v.starts,0)),max(0,?6-coalesce(v.resumes,0)),max(0,?7-coalesce(v.seconds,0)),
                ?8 OR ?5>coalesce(v.starts,0) OR ?6>coalesce(v.resumes,0) OR ?7>coalesce(v.seconds,0),?9,?10
            FROM (SELECT 1) LEFT JOIN play_visits v ON v.visit=?2
            WHERE v.visit IS NULL OR (v.visitor=?3 AND v.seq<?4)
            ON CONFLICT(bucket,visit) DO UPDATE SET
                starts=starts+excluded.starts,resumes=resumes+excluded.resumes,seconds=seconds+excluded.seconds,
                played=max(played,excluded.played),
                played_at=CASE WHEN excluded.played THEN excluded.played_at ELSE played_at END,
                chapter=CASE WHEN excluded.played THEN excluded.chapter ELSE chapter END`)
            .bind(bucket,visit,visitor,seq,starts,resumes,seconds,Number(p.playing || !!p.kind),now,
                p.kind || mode === 'death' || mode === 'ending' ? '' : chapter),
        db.prepare(`INSERT INTO play_visits (visit,visitor,seq,opened,seen,mode,starts,resumes,seconds)
            VALUES (?1,?2,?3,?4,?4,?5,?6,?7,?8)
            ON CONFLICT(visit) DO UPDATE SET
                seq=excluded.seq,seen=excluded.seen,mode=excluded.mode,
                starts=max(starts,excluded.starts),resumes=max(resumes,excluded.resumes),seconds=max(seconds,excluded.seconds)
            WHERE visitor=excluded.visitor AND seq<excluded.seq`)
            .bind(visit,visitor,seq,now,mode,starts,resumes,seconds)
    ];
    // 死亡或结局有可能晚于下一次心跳到达，事件自身按 (visit,seq) 去重。
    if (p.kind) batch.push(db.prepare(`INSERT OR IGNORE INTO play_outcomes (visit,seq,visitor,happened,kind,chapter,label)
        SELECT ?1,?2,?3,?4,?5,?6,?7 WHERE EXISTS(SELECT 1 FROM play_visits WHERE visit=?1 AND visitor=?3)`)
        .bind(visit,seq,visitor,now,p.kind,chapter,p.label));
    await db.batch(batch);
    return status(204);
}

export function presence(db, now = Math.floor(Date.now() / 1000)) {
    return db.prepare(`SELECT count(DISTINCT visitor) AS online,
        count(DISTINCT CASE WHEN mode='play' THEN visitor END) AS playingNow
        FROM play_visits WHERE seen>?1 AND mode<>'hidden'`).bind(now-90);
}

const date = seconds => new Date((seconds+BJ)*1000).toISOString().slice(0,10);
const pad = n => String(n).padStart(2,'0');

export async function report(db, days, now = Math.floor(Date.now() / 1000)) {
    const start = Math.floor((now+BJ)/DAY)*DAY-BJ-(days-1)*DAY;
    const step = days === 1 ? HOUR : DAY;
    const q = sql => db.prepare(sql).bind(start);
    const [live, summary, outcomes, series, chapters, deaths, endings] = (await db.batch([
        presence(db,now),
        q(`WITH people AS (
            SELECT visitor,max(played) played,sum(views) views,sum(starts) starts,sum(resumes) resumes,sum(seconds) seconds
            FROM play_hours WHERE bucket>=?1 GROUP BY visitor
        )
        SELECT count(*) visitors,coalesce(sum(views),0) views,coalesce(sum(played),0) players,
            count(CASE WHEN starts>0 THEN 1 END) starters,coalesce(sum(starts),0) starts,coalesce(sum(resumes),0) resumes,
            count(CASE WHEN played AND (SELECT sum(v.starts) FROM play_visits v WHERE v.visitor=people.visitor)>=2 THEN 1 END) repeatPlayers,
            coalesce(round(1.0*sum(seconds)/nullif(sum(played),0)),0) avgSeconds FROM people`),
        q(`SELECT count(DISTINCT CASE WHEN kind='ending' THEN visitor END) finishers,
            count(CASE WHEN kind='ending' THEN 1 END) finishes,count(CASE WHEN kind='death' THEN 1 END) deaths
            FROM play_outcomes WHERE happened>=?1`),
        db.prepare(`SELECT (bucket-?1)/?2 AS idx,count(DISTINCT visitor) visitors,
            count(DISTINCT CASE WHEN played THEN visitor END) players
            FROM play_hours WHERE bucket>=?1 GROUP BY idx ORDER BY idx`).bind(start,step),
        db.prepare(`WITH latest AS (
            SELECT visitor,chapter,played_at,row_number() OVER(PARTITION BY visitor ORDER BY played_at DESC,bucket DESC,visit DESC) AS n
            FROM play_hours WHERE bucket>=?1 AND played=1
        ) SELECT chapter AS label,count(*) AS count FROM latest
          WHERE n=1 AND played_at<=?2 AND chapter<>''
          GROUP BY chapter ORDER BY count DESC,label LIMIT 30`).bind(start,now-1800),
        q(`SELECT label,chapter,count(*) AS count FROM play_outcomes WHERE happened>=?1 AND kind='death'
            GROUP BY label,chapter ORDER BY count DESC,label LIMIT 50`),
        q(`SELECT label,count(*) AS count,count(DISTINCT visitor) AS players FROM play_outcomes
            WHERE happened>=?1 AND kind='ending' GROUP BY label ORDER BY count DESC,label LIMIT 50`)
    ])).map(r => r.results);
    const trend = Array.from({length: Math.floor((now-start)/step)+1}, (_,i) => ({
        label: days === 1 ? pad(i) : date(start+i*step).slice(5), visitors:0,players:0
    }));
    for (const {idx,visitors,players} of series) {
        if (trend[idx]) Object.assign(trend[idx],{visitors,players});
    }
    return {asOf:new Date(now*1000).toISOString(),since:date(start),days,...live[0],...summary[0],...outcomes[0],
        trend,chapters,deathList:deaths,endings};
}

// 统计口令与扩展内容管理权限隔离，Worker 只保留高熵口令的摘要。
export async function insights(req, env) {
    const auth = req.headers.get('authorization') || '';
    if (!env.MONITOR_SHA256 || !/^Bearer [a-zA-Z0-9_-]{32,96}$/.test(auth)) return status(401);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(auth.slice(7))));
    const hex = [...hash].map(x => x.toString(16).padStart(2,'0')).join('');
    let diff = hex.length ^ env.MONITOR_SHA256.length;
    for (let i=0;i<hex.length;i++) diff |= hex.charCodeAt(i) ^ env.MONITOR_SHA256.charCodeAt(i);
    if (diff) return status(401);
    const days = Number(new URL(req.url).searchParams.get('days') || '1');
    if (![1,7,30].includes(days)) return status(400);
    return Response.json(await report(env.DB,days));
}
