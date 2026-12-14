// node scripts/test_story.mjs
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { NODES, ITEMS } from '../vue-frontend/js/nodes.js';
import { createGameRuntime } from '../vue-frontend/js/rpg/runtime.js';

const game = createGameRuntime({ nodes: NODES, items: ITEMS });
const story = (id, flags) => game.storyText(NODES[id], flags);
const options = (id, flags) => game.getVisibleChoices(NODES[id], { flags, inventory: [] }).map(c => c.next);
const taken = (id, index) => NODES[id].choices[index].setFlags;

// 错字藏在短信里。只在翻看手机时点明，避免开场直接解释。
const countMessage = str => str.match(/爷爷走了，今晚(.*?)回村/)[0].replace('，', '').length;
assert.equal(countMessage(story('node01')), 10);
assert.equal(countMessage(story('node_endH')), 9);
assert.doesNotMatch(story('node8x_mother_free'), /那句是娘说的/);
assert.match(story('node8x_mother_free', { call_resisted: true }), /那句是娘说的[\s\S]+那天吵架/);
assert.match(story('node28', taken('node8x_phone', 0)), /^“娘知道。/);
assert.match(story('node28', taken('node8x_phone', 1)), /^“寄过一回。/);
assert.doesNotMatch(story('node28'), /挂了电话才骂|寄过一回/);

// 读信才有喜帕。交出去后再次回到堂屋，不会重复送出。
const letter = taken('node6x_letter', 0);
assert.ok(!options('node29', {}).includes('node9x_stitch'));
assert.ok(options('node29', letter).includes('node9x_stitch'));
const silk = { ...letter, ...taken('node9x_stitch', 0) };
assert.ok(!options('node29', silk).includes('node9x_stitch'));
assert.ok(!options('node29', { heard_bridge: true }).includes('node29b'));
assert.match(story('node_endH', silk), /像鸭子[\s\S]+你走过桥[\s\S]+小剪子/);
assert.doesNotMatch(story('node_endH'), /像鸭子|小剪子|敲了两下/);
assert.match(story('node_endH', { heard_driver_knock: true }), /敲了两下[\s\S]+“爹。”/);

// 只有拼好遗照才能在结局认出绣禾。试过两种顺序，渲染不会污染下一局。
const before = story('node_endE');
assert.match(before, /不知道，她长什么样/);
for (const key of ['photo', 'old_photo']) {
    const result = game.combineItem(['photo','old_photo'], key);
    assert.deepEqual(result.inventory, ['old_photo']);
    assert.ok(result.flags.bride_face_seen);
    const after = story('node_endE', result.flags);
    assert.match(after, /左眼角[\s\S]+笑了没有[\s\S]+走出堂屋/);
    assert.doesNotMatch(after, /不知道，她长什么样/);
    assert.doesNotMatch(story('node_dead_bride', result.flags), /想不出来/);
}
assert.equal(story('node_endE'), before);
const turn = NODES.node10x_turn.choices.find(c => c.next === 'node_endH');
for (let mask = 0; mask < 16; mask++) {
    const flags = { knows_bride_name: mask & 1, bride_face_seen: mask & 2, mother_freed: mask & 4, charm_placed: mask & 8 };
    assert.equal(game.resolveChoiceTarget(turn, { flags }), mask === 15 ? 'node_endH' : 'node_dead_bride');
}

const words = story('ng_endZ', taken('ng_09', 0));
const stroke = story('ng_endZ', { ...taken('ng_09', 1), ng_saw_face: true });
assert.match(words, /别坐最后一排[\s\S]+你的手松了/);
assert.doesNotMatch(words, /划歪|她站在村口/);
assert.match(stroke, /划歪[\s\S]+你的手松了[\s\S]+她站在村口/);
assert.doesNotMatch(stroke, /草稿箱/);
for (const node of Object.values(NODES)) {
    for (const paragraph of node.condTexts || []) {
        assert.ok(paragraph.at >= 0 && paragraph.at <= node.text.split('\n\n').length);
    }
}
// 每个支线只带回自己发现的内容。重复进入石门、堂屋时不能再送出同一件信物。
const rewound = taken('node6x_driver', 0);
assert.ok(options('node_after_cave', {}).includes('node6x_driver'));
assert.ok(!options('node_after_cave', rewound).includes('node6x_driver'));
assert.match(story('node8x_mother', rewound), /十秒钟/);
assert.doesNotMatch(story('node8x_mother'), /十秒钟/);
assert.match(story('node8x_mother_free', { read_rules: true }), /别信写纸的人/);
assert.doesNotMatch(story('node8x_mother_free'), /别信写纸的人/);
assert.match(story('node29b', { coffin_closed: true }), /二伯家那孩子/);
assert.doesNotMatch(story('node29b', rewound), /二伯家那孩子/);
const lock = NODES.node7x_funeral_explore.hotspots.find(h => h.id === 'coffin_lock');
const saved = { ...taken('node7x_coffin_alive', 1), ...lock.setFlags };
const teacher = story('node_endH', { ...saved, ...taken('node7x_sole', 0) });
const mechanic = story('node_endH', { ...saved, ...taken('node7x_sole', 1) });
assert.match(teacher, /何冬生[\s\S]+冬生拉下了卷帘门/);
assert.doesNotMatch(teacher, /旧自行车|请半天假/);
assert.match(mechanic, /旧自行车/);
assert.doesNotMatch(mechanic, /冬生拉下了卷帘门/);
assert.match(story('node_endH'), /请半天假/);
assert.match(story('node_endG', saved), /零四一七[\s\S]+徒弟来辞行/);
assert.doesNotMatch(story('node_endG'), /徒弟来辞行/);
assert.match(story('node_endE', taken('node9x_eyes', 0)), /老婆婆/);
assert.doesNotMatch(story('node_endE'), /老婆婆/);
assert.match(story('node28', { vat_seen: true }), /怎么写一遍/);
assert.doesNotMatch(story('node28'), /怎么写一遍/);
assert.match(story('ng_03', { ng_saw_receipt: true }), /三毛六/);
assert.match(story('ng_endY', taken('ng_apprentice', 1)), /红纸[\s\S]+两个蛋/);
assert.doesNotMatch(story('ng_endY'), /两个蛋|红纸/);
const son = story('ng_09', { ...taken('ng_08', 0), ...taken('ng_last_shift', 0) });
assert.match(son, /请几天假/);
assert.doesNotMatch(son, /替他爹躺过/);
const father = story('ng_09', { ...taken('ng_08', 1), ...taken('ng_08b', 0) });
assert.match(father, /替他爹躺过/);
assert.doesNotMatch(father, /请几天假/);
assert.ok(options('ng_08', {}).includes('ng_last_shift'));
assert.ok(options('ng_last_shift', {}).includes('ng_09'));
for (const n of Object.values(NODES)) {
    // 同一结局在收集册里只依赖该结局本身读取的旗标。
    if (!n.isEnding) continue;
    const flags = { ...rewound, ...saved, ...silk, ...taken('node7x_sole', 0), ...taken('node8x_phone', 0) };
    const replay = Object.fromEntries((n.condTexts || []).filter(c => flags[c.flag]).map(c => [c.flag, true]));
    assert.equal(game.storyText(n, flags), game.storyText(n, replay));
}

const pictures = new Set(JSON.stringify({ NODES, ITEMS }).match(/img\/[\w/-]+\.(?:webp|jpg|png)/g));
for (const path of pictures) assert.ok(existsSync(new URL('../vue-frontend/' + path, import.meta.url)), path);
console.log('剧情分支、照片合成、回头条件的 16 种组合、二周目两种临终选择及 ' + pictures.size + ' 张引用图片检查通过');
