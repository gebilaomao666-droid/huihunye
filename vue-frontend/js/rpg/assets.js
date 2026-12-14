const CHAPTER_BACKGROUNDS = {
    '第一章：末班车与夜路': 'img/night/bg/ch01_bus.webp',
    '第二章：三条死规矩': 'img/night/bg/ch02_living_room.webp',
    '第三章：熄灭的灯与厨房': 'img/night/bg/ch03_kitchen.webp',
    '第四章：纸人围灵': 'img/night/bg/ch02_living_room.webp',
    '第五章：出棺': 'img/night/bg/ch02_living_room.webp',
    '第六章：地下的喜房': 'img/night/bg/ch04_basement.webp',
    '第七章：纸人村': 'img/night/bg/ch06_village_street.webp',
    '第八章：冥婚大典': 'img/night/bg/ch05_shrine.webp',
    '第九章：真相': 'img/night/bg/ch02_living_room.webp',
    '第十章：回魂': 'img/night/bg/ch10_ritual.webp',
    '二周目：第一个新郎': 'img/night/bg/ng_workshop.webp'
};

const SCENE_NAMES = {
    '第一章：末班车与夜路': '村路',
    '第二章：三条死规矩': '老宅堂屋',
    '第三章：熄灭的灯与厨房': '厨房',
    '第四章：纸人围灵': '堂屋',
    '第五章：出棺': '堂屋',
    '第六章：地下的喜房': '地下',
    '第七章：纸人村': '纸人村',
    '第八章：冥婚大典': '祠堂',
    '第九章：真相': '堂屋',
    '第十章：回魂': '回魂坛',
    '二周目：第一个新郎': '纸扎铺'
};

const CHAPTER_OBJECTIVES = [
    { match: ['末班车', '夜路'], text: '自己判断在哪儿下车' },
    { match: ['三条死规矩'], text: '记住规矩，守住长明灯' },
    { match: ['厨房'], text: '找到能点着的火' },
    { match: ['纸人围灵'], text: '数眼睛，别数纸人' },
    { match: ['出棺'], text: '别回头，守住这一夜' },
    { match: ['地下的喜房'], text: '找到被这家人藏起来的名字' },
    { match: ['纸人村'], text: '分清活人和纸人' },
    { match: ['冥婚'], text: '别让这场婚礼办成' },
    { match: ['真相'], text: '听她说完' },
    { match: ['回魂'], text: '把她的名字还给她' },
    { match: ['第一个新郎'], text: '看她一眼' }
];

// 界面实物素材(ui3: 暗红漆木 + 旧铜令牌 + 暗漆名牌 + 黄裱纸), 由 css/hhy.css 按界面打开时取用
const UI_ASSETS = {
    board: 'img/ui2/board.webp',
    boardMid: 'img/ui2/board_mid.webp',
    plaque: 'img/ui2/plaque.webp',
    tokA: 'img/ui2/tok_a.webp',
    tokB: 'img/ui2/tok_b.webp',
    tokC: 'img/ui2/tok_c.webp',
    tokD: 'img/ui2/tok_d.webp',
    tokTasselA: 'img/ui2/tokt_a.webp',
    tokTasselB: 'img/ui2/tokt_b.webp',
    sheet: 'img/ui2/sheet.webp',
    banner: 'img/ui2/banner.webp',
    slot: 'img/ui2/slot.webp',
    paperTile: 'img/ui2/paper_tile.webp'
};

// 立绘 → 对白板上的角色名牌
const CHARACTER_NAMES = {
    it_shadow: '它',
    bride_paper: '纸新娘',
    mother: '娘',
    grandpa_normal: '爷爷',
    grandpa_ghost: '爷爷',
    mirror_player: '另一个你',
    driver: '司机'
};

const OPTIONAL_ART_ASSETS = [
    'img/night/bg/ch01_bus.webp',
    'img/night/closeup/closeup_phone_message.webp',
    'img/night/closeup/closeup_rearview_mirror.webp',
    'img/night/closeup/closeup_driver_hands.webp',
    'img/night/bg/ch01_village_gate_burning_paper.webp',
    'img/night/item/item_note.webp',
    'img/night/item/item_match.webp',
    'img/night/item/item_red_string.webp',
    'img/night/item/item_key.webp',
    'img/night/item/item_peach_talisman.webp'
];

function sceneNameForChapter(chapter = '') {
    return SCENE_NAMES[chapter] || chapter || '';
}

function objectiveForNode(node, state = {}) {
    if (state.selectedItem) return `使用：${state.selectedItem.name}`;
    if (state.sceneExploreVisible) return '搜查场景里的异常物件';
    if (node?.puzzle) return '解开眼前的机关';
    if (node?.exploreScene) return '进入场景调查';

    const chapter = node?.chapter || '';
    const entry = CHAPTER_OBJECTIVES.find((item) => item.match.some((word) => chapter.includes(word)));
    return entry?.text || '继续调查';
}

function speakerForCharacter(url = '') {
    const key = String(url).split('/').pop().replace(/\.[a-z0-9]+$/i, '');
    return CHARACTER_NAMES[key] || '';
}

function preloadImageList() {
    return [
        'img/night/death/death_12_wedding.webp',
        'img/night/death/death_01_lost_paper_people.webp',
        'img/night/death/death_09_possess.webp',
        'img/night/bg/under_bed.webp',
        'img/night/bg/ch02_hall_explore_v2.webp',
        'img/night/closeup/closeup_blood_note.webp',
        'img/night/closeup/closeup_spirit_lamp_dim.webp',
        'img/night/closeup/closeup_altar_ash_red_string.webp',
        'img/night/closeup/closeup_coffin_sealed_name_tag.webp',
        ...Object.values(CHAPTER_BACKGROUNDS),
        ...Object.values(UI_ASSETS)
    ];
}

export {
    CHAPTER_BACKGROUNDS,
    OPTIONAL_ART_ASSETS,
    UI_ASSETS,
    sceneNameForChapter,
    speakerForCharacter,
    objectiveForNode,
    preloadImageList
};
