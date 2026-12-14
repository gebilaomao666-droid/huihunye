// 独立通道。统计请求不参与 api.js 的离线判定，也不等待游戏会话创建。
import { API_BASE } from './api.js?v=20261012-end';
import { readRaw, writeRaw } from './storage.js?v=20261012-end';

const OFF = 'hhs_metrics_off';
const VISITOR = 'hhs_metrics_visitor';
export const metricsQueryOff = new URLSearchParams(location.search).get('metrics') === 'off';
export const metricsAllowed = () => !metricsQueryOff && readRaw(OFF, '') !== '1';

function randomId() {
    const buf = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(buf, n => n.toString(16).padStart(2, '0')).join('');
}

export function startMetrics(onPreference) {
    let enabled = metricsAllowed();
    let visible = !document.hidden, paused = false;
    let visitor, visit, seq = 0, generation = 0;
    let mode = 'menu', chapter = '', starts = 0, resumes = 0;
    let elapsed = 0, tick = performance.now();

    function account() {
        const now = performance.now();
        if (enabled && visible && !paused && mode === 'play') elapsed += now - tick;
        tick = now;
    }

    async function transmit(body, version, retry = true) {
        if (!enabled || version !== generation) return;
        try {
            const response = await fetch(API_BASE + '/api/pulse', {
                method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
                credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true, body
            });
            if (response.status < 500) return;
        } catch (_) { /* 弱网或请求被拦截时不影响游玩 */ }
        // 同一包重发一次，序号不变，服务端可对死亡和结局去重。
        if (retry && enabled && version === generation) {
            setTimeout(() => transmit(body, version, false), 1500);
        }
    }

    function send(kind, label) {
        if (!enabled || (!visible && !visit)) return;
        if (!visit) {
            // 仅在页面第一次可见且允许统计时分配。禁用存储时只在内存中使用。
            try {
                visitor = readRaw(VISITOR, '');
                if (!/^[0-9a-f]{32}$/.test(visitor)) {
                    visitor = randomId();
                    writeRaw(VISITOR, visitor);
                }
                visit = randomId();
            } catch (_) { return; }
        }
        const data = {
            visitor, visit, seq: ++seq, mode: visible ? mode : 'hidden', playing: mode === 'play',
            chapter, starts, resumes, seconds: Math.floor(elapsed / 1000)
        };
        if (kind) {
            data.kind = kind;
            data.label = label.slice(0, 64);
        }
        transmit(JSON.stringify(data), generation);
    }

    function applyPreference(value) {
        if (enabled === value) return;
        account();
        enabled = value;
        generation++;
        onPreference(enabled);
        if (enabled && visible) send();
    }

    function storageChanged(e) {
        if (e.key === OFF || e.key === null) applyPreference(metricsAllowed());
    }

    function visibility(show) {
        if (visible === show) return; // visibilitychange 与 pagehide / pageshow 可能成对触发
        account();
        visible = show;
        send();
    }
    const visibilityChanged = () => visibility(!document.hidden);
    const hide = () => visibility(false);
    window.addEventListener('storage', storageChanged);
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', visibilityChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
    const timer = setInterval(() => {
        if (!enabled || !visible) return;
        account();
        send();
    }, 30000);
    if (visible) send();

    return {
        setEnabled(value) {
            if (metricsQueryOff) return;
            writeRaw(OFF, value ? '0' : '1');
            applyPreference(value);
        },
        pause(open) {
            account();
            paused = open;
        },
        enter(node, start, restore) {
            const next = node.isDeath ? 'death' : node.isEnding || node.isFinal ? 'ending' : 'play';
            const title = (node.chapter || chapter).slice(0, 64);
            if (!start && !restore && next === mode && chapter === title) return;
            account();
            mode = next;
            chapter = title;
            if (!enabled) return;
            if (start) starts++;
            if (restore) resumes++;
            if (mode === 'death') send(mode, node.deathName || '无名之死');
            else if (mode === 'ending') send(mode, [node.endingCode, node.endingName].filter(Boolean).join(' · ') || '最终结局');
            else send();
        },
        menu() {
            if (mode === 'menu') return;
            account();
            mode = 'menu';
            send();
        },
        stop() {
            hide();
            clearInterval(timer);
            window.removeEventListener('storage', storageChanged);
            window.removeEventListener('pagehide', hide);
            window.removeEventListener('pageshow', visibilityChanged);
            document.removeEventListener('visibilitychange', visibilityChanged);
        }
    };
}
