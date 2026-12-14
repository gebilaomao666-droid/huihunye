// node scripts/test_monitor.mjs（Node 24）。仅使用内存数据库，允许反复运行。
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { pulse,report,insights } from '../cf-backend/src/insights.js';
const sql=new DatabaseSync(':memory:');
const migration=readFileSync(new URL('../cf-backend/metrics.sql',import.meta.url),'utf8');
sql.exec(migration);
sql.exec(migration);
const db={
    prepare(query) {
        const st=sql.prepare(query);
        return { bind: (...args)=>()=>({ results: st.all(...args).map(row=>({...row})) }) };
    },
    async batch(queries) {
        sql.exec('BEGIN');
        try {
            const rows=queries.map(f=>f());
            sql.exec('COMMIT');
            return rows;
        } catch(e) { sql.exec('ROLLBACK'); throw e; }
    }
};
const env={DB:db,ALLOWED_ORIGINS:'https://test.invalid'};
const p={visitor:'1'.repeat(32),visit:'2'.repeat(32),seq:1,starts:0,resumes:0,seconds:0,mode:'menu',playing:false,chapter:''};
const midnight=Date.parse('2026-12-14T00:00:00+08:00')/1000;
async function send(t,body,expect=204,origin=env.ALLOWED_ORIGINS) {
    const req=new Request('https://worker.invalid/api/pulse',{method:'POST',headers:{Origin:origin},body:JSON.stringify(body)});
    assert.equal((await pulse(req,env,midnight+t)).status,expect);
}
const reportAt=(t,d=1)=>report(db,d,midnight+t);
const check=(r,fields)=>Object.entries(fields).forEach(([k,v])=>assert.deepEqual(r[k],v,k));
assert.equal((await insights(new Request('https://local.invalid/api/insights'),env)).status,401);
await send(0,p,403,'https://other.invalid');
await send(0,{...p,visit:'bad'},400);
await send(0,{...p,chapter:'<html>'},400);
await send(0,{...p,starts:-1},400);
check(await reportAt(0),{visitors:0,players:0,avgSeconds:0,online:0,views:0});
await send(-100,p);
const a={...p,seq:2,mode:'play',playing:true,chapter:'第一章',starts:1};
await send(-90,a);
await send(-1,{...a,seq:3,seconds:89});
await send(10,{...a,seq:4,seconds:100});
check(await reportAt(10),{visitors:1,players:1,avgSeconds:11,views:0,starts:0,online:1,playingNow:1});
check(await reportAt(10,7),{visitors:1,views:1,starts:1,avgSeconds:100,repeatPlayers:0});
const dead={...a,seq:5,seconds:105,mode:'death',playing:false,kind:'death',label:'纸人迎亲'};
await send(15,dead);
await send(16,dead);
await send(17,a);
check(await reportAt(1816),{deaths:1,chapters:[],online:0,playingNow:0});
const again={...a,seq:6,seconds:105,resumes:1,chapter:'第二章'};
await send(20,again);
await send(21,dead);
await send(26,{...again,seq:7,mode:'hidden',seconds:111});
check(await reportAt(26),{deaths:1,resumes:1,starts:0,online:0,playingNow:0,avgSeconds:22,chapters:[]});
check(await reportAt(1827),{chapters:[{label:'第二章',count:1}]});
const retry={...again,seq:9,mode:'play',starts:2,seconds:112,chapter:'第一章'};
await send(1830,retry);
const end={...again,seq:8,mode:'ending',playing:false,seconds:111,kind:'ending',label:'H · 回魂'};
await send(1831,end);
await send(1832,end);
check(await reportAt(1832),{starts:1,repeatPlayers:1,online:1,playingNow:1,finishers:1,finishes:1,avgSeconds:23});
await send(1835,{...end,seq:10,starts:2,seconds:117});
await send(1840,{...p,visit:'3'.repeat(32)});
await send(1840,{...p,visitor:'4'.repeat(32),visit:'5'.repeat(32)});
await send(1841,{...a,visitor:'4'.repeat(32),seq:20,starts:19});
check(await reportAt(1841),{views:2,visitors:2,online:2,players:1,starts:1,playingNow:0,finishes:2,
    endings:[{label:'H · 回魂',players:1,count:2}]});
check(await reportAt(3750),{online:0,chapters:[]});
const r=await reportAt(3750,30);
check(r,{visitors:2,players:1,views:3,starts:2,avgSeconds:117,deaths:1,since:'2026-11-15'});
assert.equal(r.trend.length,30);
assert.equal(r.trend.at(-1).visitors,2);
assert.equal((await reportAt(3750)).trend.length,2);
assert.ok(!JSON.stringify(r).includes(p.visitor));
console.log('统计测试通过：重复迁移、拒绝越权及无效数据、北京时间跨天、重试和乱序、切后台、超时暂离、重复开局、死亡和结局、同浏览器多页、两位访客、时长、日报及月报。');
