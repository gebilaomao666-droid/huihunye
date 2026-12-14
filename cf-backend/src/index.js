import dashboard from './dashboard.html';
import { pulse, insights, presence } from './insights.js';

// 回魂夜 后端：Cloudflare Worker + D1
// 接口路径、请求体、返回字段与 java-backend 的 /api 契约一致（snake_case），前端不用改调用。
// 任何失败都返回 JSON，前端 api.js 遇到非 2xx/非 JSON 会自动进离线模式。

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8' };

// 允许的前端来源：GitHub Pages、本地调试
function corsHeaders(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allow = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    const ok = allow.length === 0 || allow.includes(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    return {
        'Access-Control-Allow-Origin': ok ? origin || '*' : 'null',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type,X-Admin-Key',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin'
    };
}

const json = (data, status = 200, extra = {}) =>
    new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...extra } });

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clip = (s, n) => (typeof s === 'string' && s.length > n ? s.slice(0, n) : s);
const str = (v, n = 255) => (v == null ? null : clip(String(v), n));
const now = () => new Date().toISOString().replace('T', ' ').slice(0, 19);

function newSessionId() {
    const b = new Uint8Array(8);
    crypto.getRandomValues(b);
    return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

async function readBody(req) {
    try {
        const t = await req.text();
        if (!t) return {};
        const v = JSON.parse(t);
        return v && typeof v === 'object' ? v : {};
    } catch (e) {
        return {};
    }
}

// ---------------- 各接口 ----------------

async function createSession(db, body, req) {
    const sid = newSessionId();
    const name = str(body.name, 64) || '匿名';
    const ip = req.headers.get('CF-Connecting-IP') || '';
    await db.prepare('INSERT INTO sessions (session_id, ip_address, user_agent, name) VALUES (?1, ?2, ?3, ?4)')
        .bind(sid, ip, str(body.user_agent, 512), name).run();
    const row = await db.prepare('SELECT started_at FROM sessions WHERE session_id = ?1').bind(sid).first();
    return { session_id: sid, started_at: row ? row.started_at : now(), message: '它已注意到你。' };
}

async function getSession(db, sid) {
    const s = await db.prepare('SELECT session_id, name, started_at, fear_score, ending_type, death_count FROM sessions WHERE session_id = ?1').bind(sid).first();
    if (!s) return { error: '会话不存在。' };
    return s;
}

async function saveProgress(db, b) {
    const sid = str(b.session_id, 64), node = str(b.node_id, 64);
    if (!sid || !node) return { error: '缺少 session_id 或 node_id' };
    await db.prepare(`INSERT INTO progress (session_id, node_id, chapter, time_in_game, choice_path, ghost_opacity, inventory, flags, updated_at)
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
        ON CONFLICT(session_id) DO UPDATE SET node_id = excluded.node_id, chapter = excluded.chapter, time_in_game = excluded.time_in_game,
            choice_path = excluded.choice_path, ghost_opacity = excluded.ghost_opacity, inventory = excluded.inventory, flags = excluded.flags, updated_at = excluded.updated_at`)
        .bind(sid, node, str(b.chapter, 64), str(b.time_in_game, 16), str(b.choice_path, 20000),
            typeof b.ghost_opacity === 'number' ? b.ghost_opacity : 0.01, str(b.inventory, 20000), str(b.flags, 20000), now()).run();
    return { status: 'saved', session_id: sid, node };
}

async function getProgress(db, sid) {
    const p = await db.prepare('SELECT session_id, node_id, chapter, time_in_game, choice_path, ghost_opacity, inventory, flags, updated_at AS saved_at FROM progress WHERE session_id = ?1').bind(sid).first();
    if (!p) return { error: '没有存档。也许你从未踏入过那扇门。' };
    return p;
}

async function deathCount(db) {
    const r = await db.prepare('SELECT COUNT(*) AS c FROM deaths').first();
    return { count: r ? r.c : 0 };
}

async function logDeath(db, b) {
    const sid = str(b.session_id, 64), node = str(b.node_id, 64), name = str(b.death_name, 64) || '未知';
    if (!sid || !node) return { error: '缺少 session_id 或 node_id' };
    await db.batch([
        db.prepare('INSERT INTO deaths (session_id, node_id, death_name, death_desc, chapter) VALUES (?1, ?2, ?3, ?4, ?5)')
            .bind(sid, node, name, str(b.death_desc, 1000), str(b.chapter, 64)),
        db.prepare('INSERT INTO node_stats (node_id, deaths) VALUES (?1, 1) ON CONFLICT(node_id) DO UPDATE SET deaths = deaths + 1, updated_at = ?2').bind(node, now()),
        db.prepare('UPDATE sessions SET death_count = death_count + 1, updated_at = ?2 WHERE session_id = ?1').bind(sid, now())
    ]);
    return { session_id: sid, death_name: name, message: pick(['又一个人留在了老宅里。', '纸人名单中多了一个名字。', '黄裱纸上的朱砂还未干透。', '它很满意。']) };
}

async function lastDeath(db) {
    const d = await db.prepare('SELECT session_id, death_name, death_desc, chapter, died_at FROM deaths ORDER BY id DESC LIMIT 1').first();
    if (!d) return { error: '暂无死亡记录。你是第一个。' };
    return d;
}

async function submitLastWord(db, b) {
    const content = typeof b.content === 'string' ? b.content.trim() : '';
    if (!content) return { status: 'ignored', message: '空遗言不存。' };
    await db.prepare('INSERT INTO last_words (session_id, content, ending_name, player_name) VALUES (?1, ?2, ?3, ?4)')
        .bind(str(b.session_id, 64), clip(content, 255), str(b.ending_name, 64), str(b.player_name, 64) || '匿名').run();
    return { status: 'saved', message: '你的遗言已被封入黄裱纸。' };
}

async function randomLastWord(db) {
    const lw = await db.prepare('SELECT content, ending_name, player_name, created_at FROM last_words ORDER BY RANDOM() LIMIT 1').first();
    if (!lw) return { has_word: false };
    return { has_word: true, ...lw };
}

async function bumpNode(db, b, col) {
    const node = str(b.node_id, 64);
    if (!node) return { error: '缺少 node_id' };
    await db.prepare(`INSERT INTO node_stats (node_id, ${col}) VALUES (?1, 1) ON CONFLICT(node_id) DO UPDATE SET ${col} = ${col} + 1, updated_at = ?2`).bind(node, now()).run();
    return { status: 'ok', node_id: node };
}

async function nodeStats(db, node) {
    const s = (await db.prepare('SELECT visits, deaths, passes FROM node_stats WHERE node_id = ?1').bind(node).first()) || { visits: 0, deaths: 0, passes: 0 };
    const total = Math.max(s.visits, 1);
    return { node_id: node, visits: s.visits, deaths: s.deaths, passes: s.passes,
        survival_rate: Math.round((s.passes / total) * 1000) / 10, death_rate: Math.round((s.deaths / total) * 1000) / 10 };
}

async function logEvent(db, b) {
    const sid = str(b.session_id, 64);
    if (!sid) return { error: '缺少 session_id' };
    await db.prepare('INSERT INTO events (session_id, event_type, node_id, payload) VALUES (?1, ?2, ?3, ?4)')
        .bind(sid, str(b.event_type, 32) || 'unknown', str(b.node_id, 64), str(b.payload, 4000)).run();
    return { status: 'recorded', session_id: sid };
}

async function logAnswer(db, b) {
    const sid = str(b.session_id, 64);
    if (!sid) return { error: '缺少 session_id' };
    await db.batch([
        db.prepare('INSERT INTO answers (session_id, question_index, question_text, choice_index, choice_text, node_id, chapter) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
            .bind(sid, Number(b.question_index) || 0, str(b.question_text, 1000), Number(b.choice_index) || 0, str(b.choice_text, 1000), str(b.node_id, 64), str(b.chapter, 64)),
        db.prepare('UPDATE sessions SET choice_count = choice_count + 1 WHERE session_id = ?1').bind(sid)
    ]);
    return { status: 'recorded', session_id: sid };
}

async function submitResult(db, b) {
    const sid = str(b.session_id, 64);
    const s = sid && await db.prepare('SELECT * FROM sessions WHERE session_id = ?1').bind(sid).first();
    if (!s) return { error: '会话未找到。它不记得你了。' };
    const endingType = typeof b.ending_type === 'string' ? b.ending_type.trim().toUpperCase().slice(0, 16) : '';
    if (!endingType) return { error: '缺少 ending_type 参数。' };
    const rankOf = async (score) => {
        const t = await db.prepare('SELECT COUNT(*) AS c FROM sessions WHERE fear_score IS NOT NULL').first();
        const r = await db.prepare('SELECT COUNT(*) AS c FROM sessions WHERE fear_score > ?1').bind(score).first();
        return { total: t.c, rank: r.c + 1 };
    };
    if (s.ended_at) {
        const { total, rank } = await rankOf(s.fear_score || 0);
        return { session_id: sid, fear_score: s.fear_score, ending_type: s.ending_type, rank, total_participants: total, message: '结局已结算。' };
    }
    const fear = Math.max(0, Math.min(100, Number(b.fear_score) || 0));
    const endedAt = now();
    const started = Date.parse((s.started_at || '').replace(' ', 'T') + 'Z');
    const survive = Number.isFinite(started) ? Math.max(0, Math.round((Date.now() - started) / 1000)) : 0;
    const stmts = [
        db.prepare('UPDATE sessions SET ended_at = ?2, fear_score = ?3, ending_type = ?4, survive_time = ?5, updated_at = ?2 WHERE session_id = ?1')
            .bind(sid, endedAt, fear, endingType, survive)
    ];
    if (Array.isArray(b.answers)) {
        b.answers.slice(0, 200).forEach((a, i) => {
            if (!a || typeof a !== 'object') return;
            stmts.push(db.prepare('INSERT INTO answers (session_id, question_index, question_text, choice_index, choice_text, node_id, chapter) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
                .bind(sid, i, str(a.question_text, 1000), Number(a.choice_index) || 0, str(a.choice_text, 1000), str(a.node_id, 64), str(a.chapter, 64)));
        });
    }
    await db.batch(stmts);
    const { total, rank } = await rankOf(fear);
    return { session_id: sid, fear_score: fear, ending_type: endingType, rank, total_participants: total,
        message: pick(['报告已归档。不要试图删除它。', '数据永久保存。和你一样。', '服务器记得一切。即使你不记得。', '归档完成。它很满意。']) };
}

async function leaderboard(db, limit) {
    const n = limit > 0 && limit <= 100 ? limit : 10;
    const rows = (await db.prepare('SELECT name, ending_type, fear_score, created_at FROM sessions WHERE fear_score IS NOT NULL ORDER BY fear_score DESC, id ASC LIMIT ?1').bind(n).all()).results || [];
    const total = (await db.prepare('SELECT COUNT(*) AS c FROM sessions WHERE fear_score IS NOT NULL').first()).c;
    const epitaphs = ['一个被遗忘的名字', '凌晨三点的访客', '镜子里的陌生人', '没有关紧的柜门', '床底的呼吸声', '楼梯上的脚步声', '手机屏幕的微光', '永远打不通的电话', '最后一班车', '停电那夜的影子'];
    return { items: rows.map((r, i) => ({ rank: i + 1, name: r.name || '匿名', ending_type: r.ending_type || '?', fear_score: r.fear_score || 0, created_at: r.created_at || '', epitaph: pick(epitaphs) })), total };
}

async function stats(db) {
    const a = await db.prepare('SELECT COUNT(*) AS total, COUNT(fear_score) AS completed, AVG(fear_score) AS avg FROM sessions').first();
    const d = await db.prepare('SELECT COUNT(*) AS c FROM deaths').first();
    const dist = {};
    for (const k of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']) dist[k] = 0;
    const rows = (await db.prepare('SELECT ending_type AS k, COUNT(*) AS c FROM sessions WHERE ending_type IS NOT NULL GROUP BY ending_type').all()).results || [];
    for (const r of rows) if (r.k in dist) dist[r.k] = r.c;
    return {
        total_sessions: a.total, total_completed: a.completed,
        avg_fear_score: Math.round((a.avg || 0) * 100) / 100,
        ending_distribution: dist, total_deaths: d.c,
        latest_epitaph: pick(['一个被遗忘的名字', '凌晨三点的访客', '镜子里的陌生人', '没有关紧的柜门', '床底的呼吸声', '楼梯上的脚步声'])
    };
}

async function online(db) {
    const s = await presence(db).first();
    const d = await db.prepare('SELECT COUNT(*) AS c FROM deaths WHERE died_at > datetime(\'now\', \'-1 day\')').first();
    return {
        active_players: s.playingNow, recent_deaths: d.c,
        message: pick(['还有人在黑暗中挣扎。', '纸人的名单越来越长了。', '老宅里不止你一个人。', '它们都在看着。', '你听到阁楼上的脚步声了吗？', '有人在低声念你的名字。'])
    };
}

async function playerAchievements(db, pid) {
    const rows = (await db.prepare('SELECT achievement_code AS code, unlocked_at FROM player_achievements WHERE player_id = ?1').bind(pid).all()).results || [];
    return { player_id: pid, achievements: rows.map((r) => ({ code: r.code, unlocked: true, unlocked_at: r.unlocked_at })), total_unlocked: rows.length };
}

async function unlockAchievement(db, b) {
    const pid = str(b.player_id, 64), code = str(b.code, 32);
    if (!pid || !code) return { error: '缺少 player_id 或 code' };
    const r = await db.prepare('INSERT OR IGNORE INTO player_achievements (player_id, achievement_code, session_id) VALUES (?1, ?2, ?3)').bind(pid, code, str(b.session_id, 64)).run();
    return r.meta && r.meta.changes > 0 ? { status: 'unlocked', code } : { status: 'already_unlocked', code };
}

// ---------------- 招魂码(跨设备进度) + 全服账簿 ----------------
// 招魂码: 8 位, 去掉易混字符; 客户端离线也能先自生成, 服务端只认格式
const SOUL_RE = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;
const normSoul = (v) => (typeof v === 'string' ? v.toUpperCase().replace(/[^0-9A-Z]/g, '') : '');
const uniqStr = (arr, n, max) => Array.isArray(arr) ? [...new Set(arr.filter((x) => typeof x === 'string').map((x) => x.slice(0, n)))].slice(0, max) : [];
const parseList = (t) => { try { const v = JSON.parse(t || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };

async function soulGet(db, code) {
    const c = normSoul(code);
    if (!SOUL_RE.test(c)) return { error: '招魂码格式不对。' };
    const r = await db.prepare('SELECT * FROM souls WHERE code = ?1').bind(c).first();
    if (!r) return { error: '没有这个招魂码。' };
    return soulView(r);
}
function soulView(r) {
    return {
        code: r.code, name: r.name || '', endings: parseList(r.endings), deaths_seen: parseList(r.deaths_seen),
        achievements: parseList(r.achievements), death_count: r.death_count || 0, runs: r.runs || 0, ng_plus: r.ng_plus || 0,
        created_at: r.created_at, updated_at: r.updated_at
    };
}
// 同步: 客户端上传本地进度, 服务端做并集后回传; 没有这个码就建
async function soulSync(db, b) {
    const c = normSoul(b.code);
    if (!SOUL_RE.test(c)) return { error: '招魂码格式不对。' };
    const old = await db.prepare('SELECT * FROM souls WHERE code = ?1').bind(c).first();
    const endings = uniqStr([...parseList(old && old.endings), ...(b.endings || [])], 8, 32);
    const deaths = uniqStr([...parseList(old && old.deaths_seen), ...(b.deaths_seen || [])], 64, 200);
    const ach = uniqStr([...parseList(old && old.achievements), ...(b.achievements || [])], 32, 100);
    const deathCount = Math.max(old ? old.death_count : 0, Number(b.death_count) || 0);
    const runs = Math.max(old ? old.runs : 0, Number(b.runs) || 0);
    const ng = Math.max(old ? old.ng_plus : 0, Number(b.ng_plus) || 0);
    const name = str(b.name, 16) || (old && old.name) || '';
    await db.prepare(`INSERT INTO souls (code, name, endings, deaths_seen, achievements, death_count, runs, ng_plus, updated_at)
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
        ON CONFLICT(code) DO UPDATE SET name = excluded.name, endings = excluded.endings, deaths_seen = excluded.deaths_seen,
            achievements = excluded.achievements, death_count = excluded.death_count, runs = excluded.runs, ng_plus = excluded.ng_plus, updated_at = excluded.updated_at`)
        .bind(c, name, JSON.stringify(endings), JSON.stringify(deaths), JSON.stringify(ach), deathCount, runs, ng, now()).run();
    const r = await db.prepare('SELECT * FROM souls WHERE code = ?1').bind(c).first();
    return { status: old ? 'merged' : 'created', ...soulView(r) };
}

// 全服账簿: 死法排行 / 结局分布 / 人数 / 通关时长
async function world(db) {
    const a = await db.prepare('SELECT COUNT(*) AS total, COUNT(ending_type) AS completed FROM sessions').first();
    const d = await db.prepare('SELECT COUNT(*) AS c, COUNT(DISTINCT session_id) AS s FROM deaths').first();
    const deathRows = (await db.prepare('SELECT death_name AS name, chapter, COUNT(*) AS c FROM deaths GROUP BY death_name ORDER BY c DESC LIMIT 20').all()).results || [];
    const endRows = (await db.prepare('SELECT ending_type AS k, COUNT(*) AS c FROM sessions WHERE ending_type IS NOT NULL GROUP BY ending_type').all()).results || [];
    const endings = {};
    for (const r of endRows) endings[r.k] = r.c;
    // 通关时长中位数(秒), 只算 3 分钟~6 小时之间的, 滤掉挂机
    const times = (await db.prepare('SELECT survive_time AS t FROM sessions WHERE ending_type IS NOT NULL AND survive_time BETWEEN 180 AND 21600 ORDER BY t').all()).results || [];
    const median = times.length ? times[Math.floor(times.length / 2)].t : 0;
    const souls = await db.prepare('SELECT COUNT(*) AS c, SUM(CASE WHEN ng_plus > 0 THEN 1 ELSE 0 END) AS ng FROM souls').first();
    const recent = (await db.prepare('SELECT death_name, chapter, died_at FROM deaths ORDER BY id DESC LIMIT 5').all()).results || [];
    return {
        total_sessions: a.total, total_completed: a.completed, total_deaths: d.c, dead_sessions: d.s,
        deaths: deathRows.map((r) => ({ name: r.name, chapter: r.chapter || '', count: r.c })),
        endings, median_clear_seconds: median,
        souls: souls ? souls.c : 0, ng_plus_souls: souls ? (souls.ng || 0) : 0,
        recent_deaths: recent
    };
}

// ---------------- 扩展内容: 章节与素材存在库里, 按招魂码的收集进度放行 ----------------
const EXT_REQUIRE = ['A', 'B', 'C', 'D', 'E', 'G', 'H', 'Z'];
async function extChapter(db, key, soul) {
    const c = normSoul(soul);
    if (!SOUL_RE.test(c)) return { error: '需要招魂码。' };
    const r = await db.prepare('SELECT endings FROM souls WHERE code = ?1').bind(c).first();
    const have = parseList(r && r.endings);
    if (!EXT_REQUIRE.every((k) => have.includes(k))) return { error: '还没到时候。' };
    const row = await db.prepare('SELECT data FROM ext_chapters WHERE key = ?1').bind(str(key, 32)).first();
    if (!row) return { error: '没有这一章。' };
    try { return { key, nodes: JSON.parse(row.data) }; } catch (e) { return { error: '章节损坏。' }; }
}
// 扩展公告: 首次结局时给玩家的一段话, 内容存在库里
async function extNotice(db) {
    const row = await db.prepare('SELECT data FROM ext_chapters WHERE key = ?1').bind('notice').first();
    if (!row) return { error: '没有公告。' };
    try { return JSON.parse(row.data); } catch (e) { return { error: '公告损坏。' }; }
}
async function extAsset(db, key) {
    const row = await db.prepare('SELECT mime, data FROM ext_assets WHERE key = ?1').bind(str(key, 64)).first();
    if (!row) return json({ error: 'not found' }, 404);
    // D1 的 BLOB 在不同运行时可能回 ArrayBuffer 或数字数组, 统一成字节
    const d = row.data;
    const bytes = d instanceof ArrayBuffer ? new Uint8Array(d) : (ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : Uint8Array.from(d || []));
    return new Response(bytes, { status: 200, headers: { 'content-type': row.mime || 'application/octet-stream', 'content-length': String(bytes.byteLength), 'Cache-Control': 'public, max-age=86400' } });
}
function adminOk(req, env) {
    const k = req.headers.get('X-Admin-Key') || '';
    return !!env.EXT_ADMIN_KEY && k.length === env.EXT_ADMIN_KEY.length && k === env.EXT_ADMIN_KEY;
}
async function extPutChapter(db, key, req) {
    const t = await req.text();
    try { JSON.parse(t); } catch (e) { return { error: 'bad json' }; }
    await db.prepare('INSERT INTO ext_chapters (key, data, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at')
        .bind(str(key, 32), t, now()).run();
    return { status: 'ok', key, bytes: t.length };
}
async function extPutAsset(db, key, req) {
    const buf = await req.arrayBuffer();
    const mime = req.headers.get('content-type') || 'application/octet-stream';
    await db.prepare('INSERT INTO ext_assets (key, mime, data, updated_at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(key) DO UPDATE SET mime = excluded.mime, data = excluded.data, updated_at = excluded.updated_at')
        .bind(str(key, 64), str(mime, 64), buf, now()).run();
    return { status: 'ok', key, bytes: buf.byteLength };
}

// ---------------- 路由 ----------------

async function route(req, env) {
    const db = env.DB;
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, '');
    const m = req.method;
    if (path === '/monitor' && m === 'GET') {
        return new Response(dashboard, { headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'",
            'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
            'X-Robots-Tag': 'noindex, nofollow, noarchive'
        }});
    }
    if (path === '/api/pulse' && m === 'POST') return pulse(req, env);
    if (path === '/api/insights' && m === 'GET') return insights(req, env);
    const seg = path.split('/').filter(Boolean);   // ['api', ...]
    if (seg[0] !== 'api') return json({ error: 'not found' }, 404);
    const rest = seg.slice(1);
    const body = m === 'POST' ? await readBody(req) : null;   // PUT 由各自处理函数读 body

    if (m === 'GET' && rest.join('/') === 'health') return json({ status: 'alive', whisper: '它没睡。' });
    if (m === 'POST' && rest.join('/') === 'session') return json(await createSession(db, body, req));
    if (m === 'GET' && rest[0] === 'session' && rest[1]) return json(await getSession(db, decodeURIComponent(rest[1])));
    if (m === 'POST' && rest.join('/') === 'progress') return json(await saveProgress(db, body));
    if (m === 'GET' && rest[0] === 'progress' && rest[1]) return json(await getProgress(db, decodeURIComponent(rest[1])));
    if (m === 'GET' && rest.join('/') === 'death-count') return json(await deathCount(db));
    if (m === 'POST' && rest.join('/') === 'death') return json(await logDeath(db, body));
    if (m === 'GET' && rest.join('/') === 'last_death') return json(await lastDeath(db));
    if (m === 'POST' && rest.join('/') === 'last-word') return json(await submitLastWord(db, body));
    if (m === 'GET' && rest.join('/') === 'last-word/random') return json(await randomLastWord(db));
    if (m === 'POST' && rest.join('/') === 'node_visit') return json(await bumpNode(db, body, 'visits'));
    if (m === 'POST' && rest.join('/') === 'node_pass') return json(await bumpNode(db, body, 'passes'));
    if (m === 'GET' && rest[0] === 'node_stats' && rest[1]) return json(await nodeStats(db, decodeURIComponent(rest[1])));
    if (m === 'POST' && rest.join('/') === 'event') return json(await logEvent(db, body));
    if (m === 'POST' && rest.join('/') === 'answer') return json(await logAnswer(db, body));
    if (m === 'POST' && rest.join('/') === 'result') return json(await submitResult(db, body));
    if (m === 'GET' && rest.join('/') === 'leaderboard') return json(await leaderboard(db, Number(url.searchParams.get('limit')) || 10));
    if (m === 'GET' && rest.join('/') === 'stats') return json(await stats(db));
    if (m === 'GET' && rest.join('/') === 'online') return json(await online(db));
    if (m === 'GET' && rest[0] === 'player_achievements' && rest[1]) return json(await playerAchievements(db, decodeURIComponent(rest[1])));
    if (m === 'POST' && rest.join('/') === 'achievement/unlock') return json(await unlockAchievement(db, body));
    if (m === 'GET' && rest.join('/') === 'world') return json(await world(db));
    if (m === 'GET' && rest[0] === 'ext' && rest[1] === 'notice') return json(await extNotice(db));
    if (m === 'GET' && rest[0] === 'ext' && rest[1] === 'chapter' && rest[2]) return json(await extChapter(db, decodeURIComponent(rest[2]), url.searchParams.get('soul') || ''));
    if (m === 'GET' && rest[0] === 'ext' && rest[1] === 'asset' && rest[2]) return extAsset(db, decodeURIComponent(rest[2]));
    if (m === 'PUT' && rest[0] === 'ext' && rest[1] === 'admin' && rest[2] === 'chapter' && rest[3]) return adminOk(req, env) ? json(await extPutChapter(db, decodeURIComponent(rest[3]), req)) : json({ error: 'forbidden' }, 403);
    if (m === 'PUT' && rest[0] === 'ext' && rest[1] === 'admin' && rest[2] === 'asset' && rest[3]) return adminOk(req, env) ? json(await extPutAsset(db, decodeURIComponent(rest[3]), req)) : json({ error: 'forbidden' }, 403);
    if (m === 'POST' && rest.join('/') === 'soul/sync') return json(await soulSync(db, body));
    if (m === 'GET' && rest[0] === 'soul' && rest[1]) return json(await soulGet(db, decodeURIComponent(rest[1])));
    return json({ error: 'not found' }, 404);
}

export default {
    async fetch(req, env) {
        const privatePage = /^\/(monitor|api\/insights)\/*$/.test(new URL(req.url).pathname);
        const cors = privatePage ? {} : corsHeaders(req, env);
        if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
        let res;
        try {
            res = await route(req, env);
        } catch (e) {
            res = json({ error: '它出了点问题。' }, 500);
        }
        const h = new Headers(res.headers);
        for (const [k, v] of Object.entries(cors)) h.set(k, v);
        h.set('Cache-Control', 'no-store');
        return new Response(res.body, { status: res.status, headers: h });
    }
};
