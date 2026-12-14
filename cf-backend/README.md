# 后端（Cloudflare Workers + D1）

免费托管版后端，接口与 `java-backend` 完全一致，前端不用改调用。

## 首次部署

```bash
cd cf-backend
npx wrangler login                                   # 浏览器里授权一次
npx wrangler d1 create weikongbu                     # 把输出的 database_id 填进 wrangler.toml
npx wrangler d1 execute weikongbu --remote --file=schema.sql
npx wrangler d1 execute weikongbu --remote --file=metrics.sql
npx wrangler deploy                                  # 输出的 *.workers.dev 地址填到前端 js/api.js 的 REMOTE_API
```

## 本地调试

```bash
npx wrangler d1 execute weikongbu --local --file=schema.sql
npx wrangler dev --port 8080
```

前端在 localhost 下会直接请求 `http://localhost:8080`。

## 日常

改完 `src/index.js` 后 `npx wrangler deploy` 即可。数据看：`npx wrangler d1 execute weikongbu --remote --command "select count(*) from sessions"`。

## 试玩统计

- 旧站升级只执行一次 `metrics.sql`。它只创建 `play_visits`、`play_hours`、`play_outcomes` 和索引，不修改旧表。先建表，再更新 Worker，最后发布前端。回滚时撤回前端和 Worker 版本即可，保留新表。
- 统计页在 Worker 的 `/monitor`。为每个环境生成独立的 36 字节随机口令，编码成 48 个 Base64URL 字符并保存在凭据管理器。通过 `wrangler secret put MONITOR_SHA256` 交互输入口令的 SHA-256 小写十六进制摘要。请勿复用扩展内容密钥。报表接口只接受请求头中的口令，返回汇总数据。
- 游戏设置里可以关闭试玩统计。验收用 `?metrics=off` 可关闭本页统计，原有云存档和游戏接口照常工作。完整隔离请使用本地 Worker，配置 `--var METRICS_LOCAL:1`，此开关不要带到线上。
- `node scripts/test_monitor.mjs` 在内存中验证统计和跨日逻辑，需 Node 24。日期按北京时间，按服务器收到上报的时刻入账。跨整点最多有一个上报间隔的时长归入后一个时段，弱网时误差会增加。
- 测量从发布开始。独立浏览器使用本地随机编号，刷新另计打开次数。旧 session、招魂码、IP、名称不导入试玩统计。重试按页面编号和序号去重。前台每 30 秒上报，离开前台会尝试标记隐藏，最近 90 秒内仍可见的浏览器计在线。退出章节按最后游玩后过 30 分钟估算。开放站点的客户端上报只用于观察试玩趋势。
