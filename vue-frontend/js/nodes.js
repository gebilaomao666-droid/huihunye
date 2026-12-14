// ===== 回魂夜 · 剧情节点数据 =====
// 本文件由 tools/build_nodes.mjs 从 docs/剧情定稿/*.md 生成, 不要手改; 改剧情请改 md 后重新生成:
//   node tools/build_nodes.mjs
// 118 个节点 | 23 种死法 | 10 个结局节点 | 10 个谜题

const EPITAPHS = [
    "最后一排的温座",
    "灰色的小圈",
    "刻歪的那一笔",
    "没点睛的纸人",
    "倒头饭的余火",
    "写了又抹的名字",
    "眼角那颗痣",
    "鞋尖朝里的布鞋",
    "梁下那双脚",
    "七十年没人叫的名字",
    "第五个指印",
    "没说出口的“到”"
];

const NODES = {
    "node01": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "末班车",
        "time": "23:30",
        "text": "末班车上只有你一个乘客。\n\n座位全空着，只有最后一排的坐垫是凹的。你坐下去。还是温的，像有人刚起身。\n\n手机停在母亲那条短信上：“爷爷走了，今晚务必回村。”\n\n刚收到的时候，你记得是九个字。\n\n你把手机往工装裤上一擦。没擦干净，屏上多了一弯黑油。修车第六年，等天亮，你也该带徒弟了。\n\n村里人管那地方叫纸人村。家家会扎纸，爷爷扎得最好。他的纸人和真人一般高，眉眼齐全，只是从不点眼珠。\n\n小时候你最爱数他的手指，一遍遍数，总少一根。他左手只有四根指头，那道旧疤平得发亮。你问那根去了哪儿，他从不说，只是把你的小手整个攥进他冰凉粗糙的掌心里，攥得你指头发疼，压着嗓子说：“娃，长大别回这村。回来了，就走不脱了。”他还在你掌心里划了一笔。痒得很。你笑着挣开了手。\n\n你想给母亲回个电话。通讯录里，她的名字后面有个灰色的小圈。你盯着那个圈，拇指在上头搓了两下。拨出去，屏幕亮着，没有声音。\n\n车里没有报站。窗外没有灯。\n\n你抬起头。车厢里什么都太安静了，安静得像爷爷糊的那些纸人，正排成一排，听你来。",
        "vibration": null,
        "signal": 4,
        "battery": 80,
        "bgImage": "img/night/bg/ch01_bus.webp?v=df7360ee",
        "sceneImage": "img/night/bg/ch01_bus.webp?v=df7360ee",
        "fx": "flicker",
        "hideCharacter": true,
        "choices": [
            {
                "text": "压低身子，先看看这节车厢",
                "next": "node01_explore"
            }
        ]
    },

    "node01_explore": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "末班车车厢",
        "time": "23:41",
        "text": "你没有立刻抬头。\n\n手机的冷光贴着掌心，慢慢扫过车厢。扶手上有干掉的泥点。车窗外一片黑。\n\n前头的后视镜偶尔晃一下，像有人在镜子里眨眼。\n\n车不报站。你得自己知道在哪儿下。",
        "sceneTitle": "末班车车厢",
        "sceneId": "late_bus_interior",
        "vibration": [
            20,
            40,
            20
        ],
        "signal": 4,
        "battery": 79,
        "bgImage": "img/night/bg/ch01_bus.webp?v=df7360ee",
        "sceneImage": "img/night/bg/ch01_bus.webp?v=df7360ee",
        "fx": "flicker",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node01",
        "closeText": "缩回座位",
        "sceneHint": "车不报站。看清车厢里的东西，自己判断在哪儿下车。",
        "hotspots": [
            {
                "id": "phone_message",
                "label": "手机冷光",
                "x": 58,
                "y": 84,
                "w": 10,
                "h": 10,
                "once": true,
                "closeup": true,
                "closeupTitle": "母亲的短信",
                "closeupText": "你用指尖挨个点过去。“爷爷走了，今晚务必回村。”\n\n十个。\n\n你把字调大了一档。“务必”两个字还挤在一格里。\n\n下面多了一条未发送的草稿，收件人是你自己：“别坐最后一排。”\n\n你没写过这条。",
                "closeupImage": "img/night/closeup/closeup_phone_message.webp?v=77ec5886"
            },
            {
                "id": "seat_carving",
                "label": "椅背刻字",
                "x": 24,
                "y": 52,
                "w": 18,
                "h": 14,
                "once": true,
                "setFlags": {
                    "seat_carving_seen": true
                },
                "closeup": true,
                "closeupTitle": "指甲刻的字",
                "closeupText": "前排椅背上有两行字，是用指甲刻的。刻得很深，笔画里塞满黑泥。\n\n“见槐即下，过槐不归。”\n\n字迹很老。最后一笔拖得很长，像刻字的人被谁从座位上拽走了。",
                "closeupImage": "img/closeup/seat-warning.webp?v=4f904750"
            },
            {
                "id": "bus_window",
                "label": "车窗反光",
                "x": 1,
                "y": 22,
                "w": 14,
                "h": 38,
                "once": true,
                "setFlags": {
                    "bus_window_seen": true
                },
                "closeup": true,
                "closeupTitle": "车窗外的头发",
                "closeupText": "车外没有路灯。玻璃却把车顶照得很清楚。\n\n一团湿黑的东西趴在车顶边上，长头发一缕一缕垂下来。你眨一下眼，头发离窗边又近了一点。\n\n玻璃里还映着车前方的路。比你从窗口直接看出去的，远得多。",
                "closeupImage": "img/closeup/rain-glass.webp?v=2faf6ccd"
            },
            {
                "id": "rearview_mirror",
                "label": "后视镜",
                "x": 46,
                "y": 24,
                "w": 10,
                "h": 8,
                "once": true,
                "setFlags": {
                    "bus_mirror_seen": true
                },
                "closeup": true,
                "closeupTitle": "后视镜",
                "closeupText": "司机没有回头。\n\n后视镜里，他的脖子歪向一边，歪得很平静，像睡落了枕。\n\n仪表盘上的时间停在 23:59。",
                "closeupImage": "img/night/closeup/closeup_rearview_mirror.webp?v=cb43ab3e"
            },
            {
                "id": "driver_hands",
                "label": "司机的手",
                "x": 41,
                "y": 41,
                "w": 8,
                "h": 10,
                "once": true,
                "visibleWhenFlags": [
                    "bus_mirror_seen"
                ],
                "setFlags": {
                    "heard_driver_knock": true
                },
                "closeup": true,
                "closeupTitle": "司机的手",
                "closeupText": "那双手搭在方向盘上。白，僵，指甲缝里塞满黑泥。\n\n你数了两遍。左手只有四根手指。\n\n方向盘正上方缠着一小截白胶布。修完车试方向，你也爱贴这么一道。回得正不正，一眼就知道。\n\n他屈起食指，在方向盘上敲了两下。\n\n你顺手在窗沿上回了一下。\n\n敲完你才愣住。你怎么知道他在等这一声？",
                "closeupImage": "img/night/closeup/closeup_driver_hands.webp?v=9c4272b8"
            },
            {
                "id": "bus_bell",
                "label": "下车铃",
                "x": 70,
                "y": 24,
                "w": 6,
                "h": 10,
                "visibleWhenFlags": [
                    "bus_window_seen",
                    "seat_carving_seen"
                ],
                "puzzle": "pz_bus_bell",
                "closeup": true,
                "closeupTitle": "下车铃",
                "closeupText": "车门边有一只老式的下车铃，红漆掉得斑斑驳驳。\n\n你的手指搭上去。还不知道该什么时候按。"
            }
        ]
    },

    "node_dead_wild": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "荒野",
        "time": "00:10",
        "text": "槐树从玻璃里滑过去了。\n\n车没有停。路越来越窄，两边的庄稼换成了齐腰的野草。草尖上挂着黄裱纸，一串一串，像晾着的衣裳。\n\n车停在荒地中央。前门开了。\n\n门外站着一排纸人，提着红灯笼。灯笼上贴着“囍”字，一盏挨一盏，亮到看不见的地方。打头的那个没有眼珠，脸冲着车门，弯下腰。\n\n“新郎官，”它说，“下轿了。”\n\n你没动。司机那四根手指在方向盘上攥紧了，攥得发白。\n\n纸人不急。它们一个接一个上了车，把你从最后一排抬起来，抬得很稳，像抬一顶轿子。\n\n车开走的时候，最后一排的坐垫又凹了下去。还是温的。",
        "bgImage": "img/night/bg/ch01_bus.webp?v=df7360ee",
        "deathCG": "img/night/death/death_06_bus.webp?v=a7e21cb6",
        "fx": "flicker",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "纸人迎亲",
        "deathDesc": "见槐即下，过槐不归。椅背上那八个字，是上一个没下车的人留的。"
    },

    "node04": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "村口槐树",
        "time": "00:15",
        "text": "车门在你身后合上。车没有开走，停在那儿亮着灯，像在看你。\n\n村路没有灯。远处几声狗叫，叫到一半就停了。\n\n村口的大槐树下，有个人背对着你蹲着，在烧纸。\n\n他拿半截白粉笔，在鞋尖前画了道杠。画完，粉笔顺手往右耳后一夹。\n\n树杈上横着一根竹竿，竿上挂着两盏灯笼。一盏白，一盏红。\n\n白事门口挂红灯，是给死人娶亲。\n\n火堆里烧的不是纸钱，是剪好的红双喜。一个“囍”字卷起来，烧着烧着裂成两半，两个“喜”字分开，各自飘走了。",
        "vibration": null,
        "signal": 2,
        "battery": 65,
        "bgImage": "img/bg/ch01_village_gate_watch.webp?v=9d516c35",
        "sceneImage": "img/bg/ch01_village_gate_watch.webp?v=9d516c35",
        "hideCharacter": true,
        "choices": [
            {
                "text": "绕开他，低头快步走",
                "next": "node05"
            },
            {
                "text": "停下来问路",
                "next": "node_dead1"
            }
        ]
    },

    "node_dead1": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "村路野草",
        "time": "00:16",
        "text": "转过来的那张脸，没有眉眼，没有鼻子，是一张被水泡平过的白纸。\n\n你的手机在口袋里疯了一样震。\n\n伸过来的不是手。是纸。干的，糙的，像砂纸贴着皮肤往里裹。纸边一道道划开你的脖子和手背，划出细口子，却一滴血都不见。\n\n它们把你往路边的野草里拖，越拖越深。到处是潮湿的纸浆味，混着沤烂的稻草气。\n\n草丛里密密麻麻立着纸人。这一村的纸人什么都不缺，单单缺一个会喘气的。它们一层一层往你身上糊，糊住你的腿，你的胸口，最后糊上你的脸。\n\n天快亮的时候，村口槐树下又多了一个蹲着的纸人。没有五官，白白一张脸冲着公路。\n\n下一班末班车经过时，它会慢慢抬起头，望着车窗里那个刚回村的人。",
        "vibration": [
            200,
            400,
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/bg/ch01_village_gate_watch.webp?v=9d516c35",
        "deathCG": "img/night/death/death_01_lost_paper_people.webp?v=2661224f",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "迷失",
        "deathDesc": "烧纸的晚上，别跟没有脸的东西搭话，也别出声。"
    },

    "node05": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "村口夜路",
        "time": "00:22",
        "text": "你低着头走。脚下一软。\n\n是青蛙。死的，一地都是，肚皮朝天，像被人从井里一捧一捧倒出来的。\n\n风把那堆火的灰吹过来，落在你肩上。\n\n灰是温的。",
        "vibration": [
            40,
            80,
            40
        ],
        "signal": 2,
        "battery": 60,
        "bgImage": "img/night/bg/ch01_village_gate_burning_paper.webp?v=ede26809",
        "sceneImage": "img/night/bg/ch01_dead_frogs.webp?v=928a8bae",
        "hideCharacter": true,
        "choices": [
            {
                "text": "踩着青蛙往老宅走",
                "next": "node05b"
            }
        ]
    },

    "node05b": {
        "chapter": "第一章：末班车与夜路",
        "sceneName": "老宅门口",
        "time": "00:25",
        "text": "老宅的门虚掩着。门槛上摆着一双男式布鞋，黑面白底，鞋尖朝里。\n\n你看了一眼自己的脚。是你的尺码。右边鞋跟里侧，多垫了一小块自行车胎。\n\n二伯的手艺。你小时候走路右脚往里撇，他给你垫鞋，笑你费料，一双得收一双半的钱。等你攒够了钱，他那摊子早收了。",
        "vibration": [
            80,
            150,
            80,
            150,
            80
        ],
        "signal": 2,
        "battery": 58,
        "sceneImage": "img/night/closeup/shoes_inward.webp?v=289c1ca9",
        "hideCharacter": true,
        "choices": [
            {
                "text": "跨过那双布鞋，进门",
                "next": "node06"
            }
        ]
    },

    "node06": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "老宅堂屋",
        "time": "00:45",
        "text": "你把门闩压下去。门外那串脚步声也停了，像有人把耳朵贴在门板上。\n\n堂屋正中停着黑漆棺，棺前长明灯绿得发青。供桌角压着一张黄裱纸，纸边被香灰糊住，只露出\"规矩\"两个字。\n\n你把背包搁在门边。墙上还钉着一只弯了的衣钩，低到只够一个五岁的孩子挂书包。\n\n爹钉的。过了那年，没人再往上挪过。\n\n你伸手把它掰正。松开手，它又歪回去了。",
        "vibration": null,
        "signal": 1,
        "battery": 55,
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "hideCharacter": true,
        "choices": [
            {
                "text": "进堂屋，一样一样看清楚",
                "next": "node06_explore"
            },
            {
                "text": "先看看棺材里是不是爷爷",
                "next": "node_dead3_v2"
            }
        ]
    },

    "node06_explore": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "老宅堂屋",
        "time": "00:46",
        "text": "你没有急着碰棺材。\n\n供桌上的香灰堆成细小的坟包，抽屉缝里露出一角发黑的瓷瓶。长明灯的火苗很小，却把棺材的影子拉得很长，像有个人正贴着地面慢慢站起来。\n\n你压着呼吸，先按规矩把堂屋布好：灯要稳，水要遮，棺要封，名字不能应。",
        "sceneTitle": "老宅堂屋",
        "sceneId": "old_house_hall",
        "vibration": [
            20,
            40,
            20
        ],
        "signal": 1,
        "battery": 54,
        "bgImage": "img/night/bg/ch02_hall_explore_v2.webp?v=cb8d4476",
        "sceneImage": "img/night/bg/ch02_hall_explore_v2.webp?v=cb8d4476",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node06",
        "closeText": "退回堂屋",
        "sceneHint": "先读黄纸，再找能稳灯、遮水、封棺的东西。背包里选中道具，可以直接点场景里的物件。",
        "hotspots": [
            {
                "id": "paper_note",
                "label": "黄裱纸",
                "x": 24,
                "y": 62,
                "w": 18,
                "h": 8,
                "once": true,
                "item": "note",
                "setFlags": {
                    "read_rules": true
                },
                "toast": "你把纸条折好，收进贴身的口袋。",
                "closeup": true,
                "closeupTitle": "黄裱纸条",
                "closeupText": "纸上是母亲的字。\n\n第一条，长明灯不能灭。第二条被香灰盖住半句，只剩“喊你……不能……”。第三条，别往水里看。\n\n背面也是母亲的字，比正面写得急：别回头。\n\n再往下一行是血写的，糊成一片。字是用指头抹的，抹字的手只有四根指头：别信写纸的人。",
                "closeupImage": "img/night/closeup/closeup_blood_note.webp?v=c7236d04"
            },
            {
                "id": "drawer_lamp_oil",
                "label": "抽屉",
                "x": 3,
                "y": 45,
                "w": 17,
                "h": 17,
                "once": true,
                "item": "lamp_oil",
                "closeup": true,
                "closeupTitle": "半盏灯油",
                "closeupText": "抽屉里放着半盏灯油，油面浮着一根黑发。\n\n你晃了一下。黑发慢慢沉下去，像被什么含住了。",
                "closeupImage": "img/night/closeup/drawer_lamp_oil.webp?v=a69a4eb4"
            },
            {
                "id": "spirit_lamp",
                "label": "长明灯",
                "x": 64,
                "y": 36,
                "w": 12,
                "h": 13,
                "once": true,
                "requireItem": "lamp_oil",
                "lockedText": "长明灯的火苗一跳一跳。得先从背包里选中灯油续上。",
                "consumeItem": "lamp_oil",
                "setFlags": {
                    "lamp_relit": true
                },
                "toast": "灯油倒进去，火苗直了。",
                "closeup": true,
                "closeupTitle": "长明灯",
                "closeupText": "灯油倒进去，火苗忽地直了。\n\n供桌后的牌位齐齐响了一声，像有人同时咬紧了牙。",
                "closeupImage": "img/night/closeup/closeup_spirit_lamp_dim.webp?v=68945ffc"
            },
            {
                "id": "altar_ash",
                "label": "香炉",
                "x": 43,
                "y": 36,
                "w": 15,
                "h": 11,
                "once": true,
                "visibleWhenFlags": [
                    "lamp_relit"
                ],
                "item": "red_string",
                "toast": "你从香灰底下拈出一截红绳。",
                "closeup": true,
                "closeupTitle": "香灰里的红绳",
                "closeupText": "香炉里插着三炷旧香，两短一长。\n\n爷爷在世时最忌讳这个，见了就要拔掉重插。他说，两短一长，是给死人点的。\n\n香灰底下压着一截红绳，被灰浸得发黑，绳结上缠着一点黄纸屑。不像装饰，像封口用的。",
                "closeupImage": "img/night/closeup/closeup_altar_ash_red_string.webp?v=a4982448"
            },
            {
                "id": "yellow_paper_stack",
                "label": "供桌底下的黄纸",
                "x": 22,
                "y": 74,
                "w": 20,
                "h": 10,
                "visibleWhenFlags": [
                    "lamp_relit"
                ],
                "item": "yellow_paper",
                "toast": "你抽了一张黄裱纸。",
                "closeup": true,
                "closeupTitle": "一叠黄裱纸",
                "closeupText": "灯亮了，你才看见供桌底下压着一叠黄裱纸，裁得方方正正。\n\n是爷爷裁的。他裁纸从不用尺子。",
                "closeupImage": "img/night/item/yellow_paper.webp?v=6499cf8e"
            },
            {
                "id": "water_bowl_cover",
                "label": "供桌水碗",
                "x": 57,
                "y": 62,
                "w": 18,
                "h": 9,
                "once": true,
                "visibleWhenFlags": [
                    "lamp_relit"
                ],
                "hiddenWhenFlags": [
                    "water_covered"
                ],
                "requireItem": "yellow_paper",
                "lockedText": "水面没有映出你的脸，只映出棺材后面站着的一双脚。得找张黄纸把它盖住。",
                "consumeItem": "yellow_paper",
                "setFlags": {
                    "water_covered": true
                },
                "toast": "你把黄纸压在水碗上。碗底轻轻叩了一声。",
                "closeup": true,
                "closeupTitle": "被遮住的水碗",
                "closeupText": "黄纸盖住水面。纸背慢慢洇出一个湿手印。\n\n手印只有四根手指。它按在碗底，按得很稳，像在替你压住水里的什么。",
                "closeupImage": "img/night/closeup/water_bowl_handprint.webp?v=07e77052"
            },
            {
                "id": "black_coffin_danger",
                "label": "黑漆棺",
                "x": 36,
                "y": 49,
                "w": 34,
                "h": 14,
                "hiddenWhenFlags": [
                    "lamp_relit"
                ],
                "deathNode": "node_dead3_v2"
            },
            {
                "id": "black_coffin_wait",
                "label": "黑漆棺",
                "x": 36,
                "y": 49,
                "w": 34,
                "h": 14,
                "visibleWhenFlags": [
                    "lamp_relit"
                ],
                "hiddenWhenFlags": [
                    "water_covered"
                ],
                "closeup": true,
                "closeupTitle": "还不能封的棺",
                "closeupText": "棺缝里一阵一阵往外吐冷气。你刚靠近，供桌水碗里的倒影先动了一下。\n\n空手去碰，只会让里面的东西记住你的手温。",
                "closeupImage": "img/night/closeup/black_coffin_wait.webp?v=a1770bd3"
            },
            {
                "id": "black_coffin_seal",
                "label": "黑漆棺",
                "x": 36,
                "y": 49,
                "w": 34,
                "h": 14,
                "once": true,
                "visibleWhenFlags": [
                    "lamp_relit",
                    "water_covered"
                ],
                "requireItem": "paper_talisman",
                "lockedText": "棺缝里的冷气还在往外渗。空手不能碰。黄纸、红绳，爷爷封棺用的就是这两样。",
                "consumeItem": "paper_talisman",
                "item": "name_tag",
                "setFlags": {
                    "coffin_sealed": true
                },
                "toast": "镇棺符压住棺缝，棺底滑出一块旧孝牌。",
                "closeup": true,
                "closeupTitle": "被压住的黑棺",
                "closeupText": "镇棺符压下去，红绳自己绷紧了。棺里的抓挠声停了。\n\n棺底滑出一块旧孝牌。背面刻着你的全名，最后一个字刮得很深。",
                "closeupImage": "img/night/closeup/closeup_coffin_sealed_name_tag.webp?v=85bb63fb"
            },
            {
                "id": "ancestral_tablet",
                "label": "祖先牌位",
                "x": 39,
                "y": 18,
                "w": 19,
                "h": 23,
                "once": true,
                "visibleWhenFlags": [
                    "coffin_sealed"
                ],
                "requireItem": "name_tag",
                "lockedText": "牌位底下空着一格，像在等一块小牌子。",
                "setFlags": {
                    "name_known": true
                },
                "toast": "你把孝牌立在牌位底下。门外若喊这个名字，不能答。",
                "closeup": true,
                "closeupTitle": "刻名旧孝牌",
                "closeupText": "你把孝牌立在祖先牌位底下。\n\n牌位一排排都是爷爷刻的，横平竖直。只有你这块，最后一个字那一笔斜出去一点。\n\n像刻的人手抖了。爷爷的手从来不抖。",
                "closeupImage": "img/night/closeup/tablet_crooked.webp?v=910b18f0"
            },
            {
                "id": "locked_door_wait",
                "label": "反锁木门",
                "x": 76,
                "y": 22,
                "w": 21,
                "h": 36,
                "hiddenWhenFlags": [
                    "coffin_sealed"
                ],
                "closeup": true,
                "closeupTitle": "反锁的木门",
                "closeupText": "门闩已经压死了。门缝外没有脚步声，却有一股潮湿的泥土味慢慢钻进来。\n\n棺材还没压住。这时候开门，只会把屋里的东西也放出去。",
                "closeupImage": "img/night/closeup/closeup_locked_door.webp?v=c897130a"
            },
            {
                "id": "hall_ready_exit",
                "label": "坐回蒲团",
                "x": 76,
                "y": 22,
                "w": 21,
                "h": 36,
                "visibleWhenFlags": [
                    "lamp_relit",
                    "water_covered",
                    "coffin_sealed",
                    "name_known"
                ],
                "nextNode": "node08",
                "toast": "灯稳了，水遮了，棺也压住了。你坐回蒲团，等门外的人先开口。"
            }
        ]
    },

    "node_dead3_v2": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "黑漆棺",
        "time": "00:50",
        "text": "棺盖被你掀开一条缝，先涌出来的是冷气，裹着浓得发苦的樟脑，底下还垫着一层潮湿的土腥味。\n\n你借着指缝里那点光往里看。躺着的人是你。一样塌下去的眼袋，一样咬出茧的下唇，连左边眉骨那道小时候磕的疤都在；他肩头还沾着一小片灰。是你上车时蹭在车窗玻璃上的那一处，分毫不差。\n\n你正要松一口气，才发现哪里不对：他身上不是你那件外套，是一件你从没穿过的青灰寿衣，盘扣一直扣到喉结；他的胸口平平的，半天不起伏一下；那双睁着的眼睛干得没有一点反光，像两颗被擦过的玻璃珠。\n\n他冲你笑了。嘴角往上扯的那一刻，你脸上的肌肉也不受控地跟着扯起来，你想咬住，咬不住。你们在做同一个表情。\n\n他伸手攥住你的手腕。那只手比你凉，凉得像从井底捞上来的，指甲缝里塞满黑泥，蹭在你皮肤上，一路往下抹。他攥得很稳，很熟，像已经攥了你一整夜，只等你自己把手递过来。\n\n你被拖进去的时候，后背贴上的褥子还是温的。那是你刚刚腾出来的体温。棺盖从里面落下，暗闩“咔”地合上。\n\n隔着一层木板，盖子外面那个“你”替你吸进了今晚的第一口气，呼出来，长长的，舒服的。这屋子从来不缺活人，缺的，只是一个肯换名字的。",
        "vibration": [
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_double.webp?v=cbeb8066",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "替死",
        "deathDesc": "棺没封，人没到齐。先掀棺的那一个，就是替的那一个。"
    },

    "node08": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "老宅堂屋",
        "time": "01:30",
        "text": "你跪在蒲团上守灵。门外响起三下脚步，重得像拖着一身湿寿衣。脚步停住后，有人用指节轻轻叩门。\n\n你立在牌位底下的那块旧孝牌，正好冲着你。最后一笔，偏出去了。\n\n小时候你蹲在爷爷脚边，看他刻错一个姓，扔掉一整块好木头。你捡起来，说抹点漆就看不出来了。\n\n“你看不出来，人家认得自己的名字。”他说，“歪一笔，接来的就不一定是谁了。”",
        "vibration": [
            80,
            150,
            80,
            150,
            80
        ],
        "signal": 1,
        "battery": 45,
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "hideCharacter": true,
        "choices": [
            {
                "text": "一动不动地听",
                "next": "node09"
            },
            {
                "text": "爬到门缝边看看外面是谁",
                "next": "node08b"
            },
            {
                "text": "掏出手机看有没有信号",
                "next": "node08c"
            }
        ]
    },

    "node08b": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "门缝",
        "time": "01:31",
        "text": "你爬到门缝边，往外看。\n\n外面站着一双红绣花鞋。鞋面湿透了，鞋尖正对着门缝，并得整整齐齐。\n\n像在等人来开门。\n\n你抬头。门缝外，一只血红的眼睛正回望着你。",
        "vibration": [
            200,
            100,
            200
        ],
        "signal": 1,
        "battery": 43,
        "sceneImage": "img/night/closeup/door_red_eye_wide.webp?v=145a2df1",
        "hideCharacter": true,
        "setFlags": {
            "saw_bride_shoes": true
        },
        "choices": [
            {
                "text": "捂住嘴，往后退",
                "next": "node09"
            }
        ]
    },

    "node08c": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "手机屏幕",
        "time": "01:31",
        "text": "你掏出手机。屏幕自己亮了，没等你按，画面就跳了出来。\n\n是一段老监控，糊得厉害。左上角歪歪扭扭写着【第三镜头】。\n\n画面里是这间堂屋。梁还是那根梁。\n\n梁下晃着一双脚。\n\n画面最底下，那只矮衣钩上，挂着你的小黄书包。书包底破了个洞，里面顶着个圆鼓鼓的东西。\n\n时间卡在二〇〇八年九月廿二，夜里十一点四十六分。秒数再也没往前跳过。",
        "vibration": [
            50,
            100,
            50
        ],
        "signal": 1,
        "battery": 44,
        "bgImage": "img/night/bg/ch02_cam_three.webp?v=1ad86cc3",
        "camAlert": true,
        "hideCharacter": true,
        "choices": [
            {
                "text": "把手机扣在膝盖上",
                "next": "node09",
                "setFlags": {
                    "saw_hall_recording": true
                }
            }
        ]
    },

    "node09": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "老宅堂屋",
        "time": "01:33",
        "text": "“开门啊，是我，我是你二伯。”\n\n门外的声音是哑的。说来给爷爷送寿衣。\n\n“鞋我也给你带来了。两只一样厚，你试试。”\n\n你看了一眼门槛。右边鞋跟底下那块黑胶皮，还沾着泥。\n\n然后它喊你的全名。一个字一个字，平得像照着孝牌念。\n\n它念到最后一个字，喉咙里咯了一下，硬生生拐成了另一个音。\n\n供桌底下，那块旧孝牌啪地翻了个面。门外那人咳了两声，没再试第二遍。\n\n第二条规矩终于补全了：喊你全名时，不能答。",
        "vibration": null,
        "signal": 1,
        "battery": 42,
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "hideCharacter": true,
        "choices": [
            {
                "text": "隔着门问：“怎么这么晚才来？”",
                "next": "node_dead2"
            },
            {
                "text": "死死捂住嘴，不出声",
                "next": "node10"
            },
            {
                "text": "假装咳嗽一声",
                "next": "node09b"
            }
        ]
    },

    "node09b": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "门缝",
        "time": "01:34",
        "text": "你咳嗽了一声。\n\n门外静了。\n\n门缝底下慢慢塞进来一张黄纸。朱砂写着一行八字：丙子 丁酉 壬午 庚子。\n\n纸角写着你的名字。可你属羊。头两个字，连年份都对不上。\n\n底下还透着一道浅浅的旧折痕。像有人把用过的纸翻了个面，又填上你。\n\n纸背面画着一个没有脸的纸人，胸口写好了你的名字。最后一个字，写得端端正正。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 1,
        "battery": 40,
        "bgImage": "img/night/bg/ch02_latch.webp?v=a7499d10",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把纸撕碎",
                "next": "node10",
                "setFlags": {
                    "saw_false_date": true
                }
            }
        ]
    },

    "node_dead2": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "门外",
        "text": "你应了。\n\n门外那个声音停了一下。然后笑了。\n\n笑声很轻，贴着门缝进来，像等了很多年的人，终于等到一句回话。\n\n门闩自己滑开。门外伸进来很多只手，白得发青，指甲缝里全是泥。它们不抓你，只是托着你，一点一点，把你托出门槛。\n\n你最后看见的，是供桌上那三炷香。两短一长。",
        "vibration": [
            300,
            200,
            300
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "deathCG": "img/night/death/death_answer.webp?v=24ced079",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "忌讳",
        "deathDesc": "喊你全名时，答的不是话，是命。"
    },

    "node10": {
        "chapter": "第二章：三条死规矩",
        "sceneName": "老宅堂屋",
        "time": "02:15",
        "text": "门外冷笑一声。脚步拖着潮气走远了。\n\n你刚松下一口气，窗缝灌进来一阵风。\n\n长明灯灭了。\n\n黑里，棺材又开始轻轻地响。压住它的红绳一点点绷紧，咯吱，咯吱，像马上就要断。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 35,
        "bgImage": "img/night/bg/ch05_fog_hall.webp?v=9e3cfe0d",
        "hideCharacter": true,
        "choices": [
            {
                "text": "摸黑去厨房找火",
                "next": "node11"
            },
            {
                "text": "躲在棺材边，哪儿也不去",
                "next": "node_dead3"
            }
        ]
    },

    "node11": {
        "chapter": "第三章：熄灭的灯与厨房",
        "sceneName": "后院厨房",
        "time": "02:22",
        "text": "你借着手机那点白光，摸进后院的厨房。\n\n先闻到的是馊。米饭放坏了的酸，底下压着一股焦糊。\n\n灶台上供着一碗倒头饭，白米堆得冒尖，竖插一双竹筷。是给爷爷的。\n\n七岁那年，你在这灶膛口烫了手，哭出了声。爷爷一把捂住你的嘴，四根手指捂得你喘不上气。\n\n“憋回去。”他说，“这屋子，不许人疼。”\n\n那晚你睡得迷迷糊糊，有人坐在床边，举着你的手，往烫起泡的地方吹气。\n\n天一亮，那把小板凳还搁在床头。凳子下面，放着一碟剥好的橘子。每一瓣上的白筋都挑干净了。\n\n你那会儿以为，爹又回来过一趟。\n\n滴答。\n\n水声是从你头顶来的。",
        "vibration": [
            50,
            100,
            50,
            100,
            50
        ],
        "signal": 0,
        "battery": 30,
        "bgImage": "img/night/bg/ch03_kitchen.webp?v=4b6ccf9a",
        "sceneImage": "img/night/bg/ch03_kitchen.webp?v=4b6ccf9a",
        "hideCharacter": true,
        "exploreScene": true,
        "sceneId": "node11",
        "sceneTitle": "后院厨房",
        "returnNode": "node10",
        "closeText": "退出场景",
        "sceneHint": "找到能点着的火，回堂屋点灯。别掀水缸，别一直抬头。",
        "hotspots": [
            {
                "id": "damp_matches",
                "label": "灶台上的火柴",
                "x": 23,
                "y": 66,
                "w": 9,
                "h": 8,
                "once": true,
                "item": "damp_match",
                "closeup": true,
                "closeupTitle": "受潮的火柴",
                "closeupText": "一盒火柴，纸盒被潮气泡软了。底下压着张旧名片，印着你上班那家修车铺。\n\n背面是娘的字。“周二歇。早七点交班。白天别打，睡觉。”\n\n周二那行被划掉了，改成周四。你只跟她提过一回。\n\n名片右上角有个小小的油手印。你想起来了，进铺子第一天，你专门给娘寄了一张。\n\n你刮了一根。火柴头掉下半截，糊在指头上。点不着。",
                "closeupImage": "img/night/closeup/damp_matches.webp?v=eac11a8a"
            },
            {
                "id": "ceiling",
                "label": "天花板",
                "x": 25,
                "y": 0,
                "w": 50,
                "h": 16,
                "closeup": true,
                "closeupTitle": "头顶",
                "closeupText": "你抬头了。\n\n天花板上倒挂着一个人形，穿着爷爷生前最喜欢的那件中山装。脸朝着梁，四肢像蜘蛛一样张开。\n\n水从它嘴角滴下来。一滴，又一滴，都落在同一个地方：灶膛口。\n\n它的脖子咔地响了一声。你低下头，没再看。",
                "closeupImage": "img/night/char/grandpa_ghost.webp?v=6d5ef33c"
            },
            {
                "id": "stove",
                "label": "灶膛",
                "x": 41,
                "y": 81,
                "w": 14,
                "h": 18,
                "once": true,
                "requireItem": "damp_match",
                "lockedText": "灶膛口积着冷灰。拨开一点，底下好像还红着。你手里没有要烘的东西。",
                "consumeItem": "damp_match",
                "puzzle": "pz_damp_match",
                "closeup": true,
                "closeupTitle": "灶膛",
                "closeupText": "灶膛口积着冷灰。\n\n拨开一点，底下好像还红着。",
                "closeupImage": "img/night/closeup/hearth_ember.webp?v=bb22dc15"
            },
            {
                "id": "water_vat",
                "label": "角落的水缸",
                "x": 67,
                "y": 52,
                "w": 26,
                "h": 40,
                "hiddenWhenFlags": [
                    "vat_seen"
                ],
                "nextNode": "node12"
            },
            {
                "id": "kitchen_exit",
                "label": "回堂屋点灯",
                "x": 2,
                "y": 76,
                "w": 20,
                "h": 20,
                "requireItem": "match",
                "lockedText": "手里没有能点着的火。回去也是摸黑。",
                "nextNode": "node13"
            }
        ]
    },

    "node12": {
        "chapter": "第三章：熄灭的灯与厨房",
        "sceneName": "水缸",
        "time": "02:28",
        "text": "你忘了纸条上的第三条规矩。你借着门缝里漏进来的月光，往水缸看了一眼。水面很静，静得像一块没人敢碰的镜子。\n\n倒影里不是你，是一个泡得发胀的女尸，长发在水里散开，慢慢浮上来贴着水面。她抬起一根白得透青的手指，在水面上一笔一画地写字。写的是你的名字。写完，她用手背轻轻一抹，名字散成涟漪；涟漪刚平，她又从头一笔一画地写起来，写了又抹，抹了又写，像非要把这个名字记到水里去不可。\n\n你这才发觉，她的嘴一直在一张一合，可声音并不是从她那儿来的。声音是从你背后、从盖着的缸盖底下漏上来的，又湿又闷，贴着你的后颈往上爬：“……回……来……了……”\n\n那声音的快慢，和她嘴唇开合的快慢，怎么也对不上。",
        "vibration": [
            150,
            300,
            150
        ],
        "signal": 0,
        "battery": 25,
        "bgImage": "img/night/bg/ch03_kitchen.webp?v=4b6ccf9a",
        "hideCharacter": true,
        "setFlags": {
            "vat_seen": true
        },
        "choices": [
            {
                "text": "捂住手机屏幕，狂奔回堂屋",
                "next": "node13",
                "requireItem": "match"
            },
            {
                "text": "捂住手机屏幕，背过身退回灶台边",
                "next": "node11"
            },
            {
                "text": "问她是谁",
                "next": "node_dead5"
            }
        ]
    },

    "node_dead5": {
        "chapter": "第三章：熄灭的灯与厨房",
        "sceneName": "水缸",
        "time": "02:30",
        "text": "“我是谁？”\n\n她停了手。水面上那个写了一半的名字，不抹了。\n\n“我是你的新娘啊。”\n\n她从水里伸出手，扣住你的手腕。手是软的，泡得发胀，力气却大得出奇。\n\n你被拽进缸里。缸比看起来深。你往下沉，一直沉。\n\n缸底躺满了人。都是男人，都穿着喜服。他们睁着眼，朝旁边挪了挪，给你让出一个空位。",
        "vibration": [
            300,
            300,
            300
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/bg/ch08_well.webp?v=1ecead40",
        "deathCG": "img/night/death/death_02_well.webp?v=9dc42276",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "溺亡",
        "deathDesc": "她写了又抹，是在犹豫。你一开口，她就不用犹豫了。"
    },

    "node_dead3": {
        "chapter": "第三章：熄灭的灯与厨房",
        "sceneName": "黑漆棺旁",
        "time": "02:16",
        "text": "黑暗里，棺材盖贴着棺沿缓缓滑开，一股陈年樟脑混着甜腻香灰的味道漫了出来，闻久了，竟让人发困。\n\n一只冰冷的手摸上你的脸。那只手没有一丝温度，动作却轻得过分，顺着你的眉骨、鼻梁一路抚下来，像在哄一个熟睡的婴儿。你本该挣的，可浑身一点力气都提不起来，反倒觉得这片黑暗又软又暖，像被人替你掖好了被角。\n\n那只手把你往棺里安顿，一下一下，替你理平衣襟。然后你听见盖子合上的声音，紧接着是钉子。\n\n第一颗钉下去，你的左手再也抬不起来；第二颗，右脚没了知觉；钉声一下比一下闷，每一颗都钉死你身上的一处。等钉到最后一颗。就钉在你眼睛正上方那寸木头上时，你的眼睛还睁着，睁得好好的，却怎么也闭不上了。",
        "vibration": [
            100,
            300,
            100
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "deathCG": "img/night/death/death_11_coffin.webp?v=773be6fc",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "伴娘",
        "deathDesc": "长明灯灭了，就等于给它们开了门。"
    },

    "node13": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "老宅堂屋",
        "time": "03:00",
        "text": "你连滚带爬跑回堂屋。手抖得厉害，划了三根才划着。\n\n长明灯重新亮起来。\n\n亮起来的那一圈里，多了东西。\n\n墙角那堆纸人全站起来了，围成一个圈，把你围在中间。",
        "vibration": [
            60,
            120,
            60
        ],
        "signal": 0,
        "battery": 20,
        "bgImage": "img/night/bg/ch04_paper_circle.webp?v=001b38c8",
        "hideCharacter": true,
        "consumeItem": "match",
        "choices": [
            {
                "text": "先数清这一圈纸人",
                "next": "node13b"
            },
            {
                "text": "慢慢抬起头",
                "next": "node14"
            }
        ]
    },

    "node13b": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "纸人圈",
        "time": "03:02",
        "text": "你不看棺材，借着灯光一个一个数过去。\n\n一、二、三……十二。\n\n可你记得清清楚楚，墙角原本只堆着十一个。\n\n多出来的那个不是纸。它比别的高出半头，没有脸，浑身是慢慢蠕动的黑烟。胸口的位置浮着两点暗红，正对着你。\n\n它不动。可你知道，它一直在看你。",
        "vibration": [
            40,
            80,
            40,
            80
        ],
        "signal": 0,
        "battery": 18,
        "bgImage": "img/night/char/it_shadow.webp?v=6d99f5ec",
        "speakerName": "它",
        "hideCharacter": true,
        "choices": [
            {
                "text": "移开目光，抬头面对棺材",
                "next": "node14"
            },
            {
                "text": "盯着那团黑烟看",
                "next": "node_dead_shadow"
            }
        ]
    },

    "node14": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "纸人围灵",
        "time": "03:05",
        "text": "火光只够照亮一圈。\n\n十一个纸人围着你。一样高，一样白，脸上一样什么都没有。爷爷扎纸人从不点睛。你小时候问过为什么，他说：点了眼，它就看得见你了。\n\n可棺材两边那两个，眼眶里有墨。\n\n墨是新的，还没干透，顺着纸往下淌，在腮上拖出两道黑。它们的头正往你这边拧，纸颈子一下一下地响，像有人在隔壁慢慢撕一封信。\n\n“纸人缺一双眼睛。”左边那个开口了。嘴没动，声音是从纸里透出来的，“你的，正好。”\n\n你不能看它们的眼睛。也不能闭眼。闭上眼，你就不知道它们走到哪儿了。\n\n你左手攥着一把香灰。从供桌上抓的，还温着。\n\n纸脚擦过地砖。沙。沙。\n\n你数着。第三步，它们就够得着你的脸了。",
        "vibration": [
            80,
            160,
            80,
            160,
            80
        ],
        "signal": 0,
        "battery": 15,
        "bgImage": "img/night/bg/ch04_paper_circle.webp?v=001b38c8",
        "sceneImage": "img/night/bg/ch04_paper_circle.webp?v=001b38c8",
        "hideCharacter": true,
        "item": "incense_ash",
        "exploreScene": true,
        "sceneId": "node14",
        "sceneTitle": "纸人围灵",
        "sceneNoClose": true,
        "sceneHint": "数眼睛，别数纸人。香灰盖得住墨。",
        "hotspots": [
            {
                "id": "altar_ash_handful",
                "label": "供桌香灰",
                "x": 42,
                "y": 84,
                "w": 16,
                "h": 14,
                "item": "incense_ash",
                "toast": "你又抓了一把香灰。还温着。"
            },
            {
                "id": "paper_blank",
                "label": "没有眼睛的纸人",
                "x": 3,
                "y": 14,
                "w": 13,
                "h": 55,
                "closeup": true,
                "closeupTitle": "空白的脸",
                "closeupText": "这一个脸上什么都没有。白的，平的，像一张还没写字的纸。\n\n沙。纸脚又往前擦了一步。",
                "closeupImage": "img/night/closeup/closeup_paper_blank.webp?v=3caf031c",
                "stepPuzzle": "pz_wipe_eyes"
            },
            {
                "id": "paper_eye_3",
                "label": "第三个纸人",
                "x": 21,
                "y": 18,
                "w": 9,
                "h": 50,
                "once": true,
                "requireItem": "incense_ash",
                "lockedNext": "node_dead4",
                "consumeItem": "incense_ash",
                "setFlags": {
                    "eye3_wiped": true
                },
                "toast": "墨化开了，混着灰往下流。"
            },
            {
                "id": "paper_eye_8",
                "label": "第八个纸人",
                "x": 64,
                "y": 18,
                "w": 8,
                "h": 50,
                "once": true,
                "requireItem": "incense_ash",
                "lockedNext": "node_dead4",
                "consumeItem": "incense_ash",
                "setFlags": {
                    "eye8_wiped": true
                },
                "toast": "它的头垂下去了。"
            },
            {
                "id": "shadow",
                "label": "墙角的黑影",
                "x": 92,
                "y": 2,
                "w": 8,
                "h": 34,
                "deathNode": "node_dead_shadow"
            },
            {
                "id": "eyes_done",
                "label": "纸人垂头",
                "x": 40,
                "y": 44,
                "w": 20,
                "h": 14,
                "visibleWhenFlags": [
                    "eye3_wiped",
                    "eye8_wiped"
                ],
                "nextNode": "node15"
            }
        ]
    },

    "node15": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "老宅堂屋",
        "time": "03:12",
        "text": "你把香灰按进它的眼眶。墨化开了，混着灰往下流，像在哭。\n\n它的头慢慢垂下去。另一个也是。\n\n还剩两个小墨点。画眼睛的人，连左眼角那颗痣也给它们一人点了一颗。\n\n方才，一个一直朝门口看，另一个却只管盯着它。脖子拧到快断了也不肯挪眼。\n\n墙角那团黑烟不见了。\n\n地上落着一张黄纸，叠成四方。打开，是一张手绘的图：灶台，水缸，水缸后面一道门，门底下画着一段往下走的台阶。\n\n线条很稳，横平竖直。是爷爷的笔法。\n\n图折起来，刚好能塞进一个纸人的袖筒。露在外头的那一角，被人从里头往外推，推得全是褶子。",
        "vibration": [
            30,
            60,
            30,
            60,
            30,
            60,
            30
        ],
        "signal": 0,
        "battery": 10,
        "bgImage": "img/night/bg/ch04_paper_circle.webp?v=001b38c8",
        "sceneImage": "img/night/closeup/paper_eye_mole.webp?v=e0cda4b3",
        "hideCharacter": true,
        "item": "map",
        "choices": [
            {
                "text": "把图揣进怀里，跪回棺前",
                "next": "node17"
            }
        ]
    },

    "node_dead_shadow": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "纸人圈",
        "time": "03:03",
        "text": "你和它对视了。\n\n那两点红光忽然放大。黑烟像被人猛吸一口气那样朝你涌来，从你的眼睛、鼻子、嘴里钻进身体。\n\n你想喊，喊不出；你想跑，腿已经不是你的了。\n\n最后一个念头是：原来\"它\"要的，从来都不是纸人的身体。",
        "vibration": [
            400,
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_09_possess.webp?v=d665cc7e",
        "bgImage": "img/night/char/it_shadow.webp?v=6d99f5ec",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "附身",
        "deathDesc": "有些东西，看一眼就会被它记住；对视，就是请它进门。"
    },

    "node_dead4": {
        "chapter": "第四章：纸人围灵",
        "sceneName": "纸人圈",
        "time": "03:06",
        "text": "你看了它的眼睛。\n\n墨还没干。那对眼珠在纸上转了一下，对准了你。\n\n纸脸一下子贴到你鼻尖。浆糊味，朱砂味，还有一点胭脂的甜。\n\n两根纸指头按上你的眼皮。很轻，像替你合眼。\n\n然后世界黑了。\n\n黑里，你听见它在你面前慢慢眨了一下眼。它现在有一双好眼睛了。",
        "vibration": [
            500
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_04_sacrifice.webp?v=91eca928",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "纸替",
        "deathDesc": "纸人缺一双眼睛。现在，它有了。"
    },

    "node17": {
        "chapter": "第五章：出棺",
        "sceneName": "老宅堂屋",
        "time": "03:30",
        "text": "手机震了一下。信号满格，又一下掉空。电量只剩一格。\n\n短信一条接一条进来。发信人都是爷爷。\n\n“快跑。棺材里躺着的不是我。”\n\n“娃，往灶屋走。爷爷没能把你爹领出来。”\n\n“别跑。它在门外，棺材里反而安全。”\n\n“不对。它就在你身后。”\n\n小时候爷爷给你写信，十个字里有八个字写得跟刻出来一样。唯独“灶”，他总写成“竈”。他教了你三回，你还是少写两笔。\n\n你又看了一遍。“娃，往灶屋走。”那个“灶”字挤了挤，变成了“竈”。最底下，还缺你当年没学会的两笔。",
        "vibration": [
            100,
            50,
            100,
            50,
            100
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch05_fog_hall.webp?v=9e3cfe0d",
        "hideCharacter": true,
        "choices": [
            {
                "text": "看向棺材",
                "next": "node18"
            },
            {
                "text": "先别动，稳住长明灯，守完这炷香",
                "next": "node5x_wait"
            },
            {
                "text": "慢慢回头",
                "next": "node_dead6"
            }
        ]
    },

    "node5x_wait": {
        "chapter": "第五章：出棺",
        "sceneName": "老宅堂屋",
        "time": "03:32",
        "text": "你没有回头，也没有看棺材。\n\n你盯着供桌。长明灯的火苗只剩绿豆大，一缩一缩。\n\n香炉里最后一炷香快烧到根了，香灰一节一节往下掉。门缝里钻进来一丝穿堂风，正吹着那点火。\n\n守完这炷香，大概还要四分钟。",
        "vibration": [
            40,
            40,
            40
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch05_fog_hall.webp?v=9e3cfe0d",
        "hideCharacter": true,
        "choices": [
            {
                "text": "稳住长明灯，守完这炷香",
                "next": "node5x_vigil"
            },
            {
                "text": "不管了，现在就冲门",
                "next": "node19"
            }
        ]
    },

    "node5x_vigil": {
        "chapter": "第五章：出棺",
        "sceneName": "守灵·添香",
        "time": "03:33",
        "text": "你跪回蒲团，借着那点将灭的光，把供桌一样一样守过去。\n\n灯要续。香要添。水碗别看。门外喊名，别应。",
        "sceneTitle": "守灵·添香",
        "sceneId": "vigil_offering",
        "vibration": [
            20,
            40,
            20
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch02_hall_explore_v2.webp?v=cb8d4476",
        "sceneImage": "img/night/bg/ch02_hall_explore_v2.webp?v=cb8d4476",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node18",
        "closeText": "坐回蒲团等天亮",
        "sceneHint": "摆好供，取到香，给长明灯续上。门外要是喊你全名，别应。",
        "hotspots": [
            {
                "id": "shrine_offering",
                "label": "神龛供桌",
                "x": 40,
                "y": 16,
                "w": 22,
                "h": 24,
                "once": true,
                "item": "incense",
                "setFlags": {
                    "offering_set": true
                },
                "toast": "你重新摆好供，抽出三炷新香。",
                "closeup": true,
                "closeupTitle": "神龛供桌",
                "closeupText": "供桌上插着三炷旧香，两短一长。长的那炷一直没烧。\n\n香脚边的水碗满得快溢出来。你余光扫到碗里映着一张脸，贴着你的肩膀往前探。\n\n你别开眼，抽出三炷新香。",
                "closeupImage": "img/night/closeup/closeup_shrine_offering.webp?v=4351924f"
            },
            {
                "id": "spirit_lamp_feed",
                "label": "长明灯",
                "x": 63,
                "y": 34,
                "w": 13,
                "h": 14,
                "once": true,
                "visibleWhenFlags": [
                    "offering_set"
                ],
                "requireItem": "incense",
                "lockedText": "火苗只剩一点。得先从背包里选中香，引着火给灯续上，别空着手去够它。",
                "consumeItem": "incense",
                "setFlags": {
                    "lamp_steady": true
                },
                "toast": "长明灯直起来了，屋子重新亮了一圈。",
                "closeup": true,
                "closeupTitle": "续稳的长明灯",
                "closeupText": "你拿香小心地引过火，挑了挑灯芯。火苗忽地一直，屋子重新亮了一圈。\n\n供桌后的牌位齐齐响了一声，像有人同时松了口气。",
                "closeupImage": "img/night/closeup/closeup_spirit_lamp_dim.webp?v=68945ffc"
            },
            {
                "id": "censer_grab_flame",
                "label": "香炉边将灭的火",
                "x": 43,
                "y": 40,
                "w": 16,
                "h": 11,
                "hiddenWhenFlags": [
                    "lamp_steady"
                ],
                "deathNode": "node5x_dead_burn"
            },
            {
                "id": "door_name_call",
                "label": "门外的喊声",
                "x": 77,
                "y": 22,
                "w": 20,
                "h": 36,
                "visibleWhenFlags": [
                    "lamp_steady"
                ],
                "hiddenWhenFlags": [
                    "call_resisted"
                ],
                "nextNode": "node5x_call"
            },
            {
                "id": "water_bowl_dont_look",
                "label": "供桌水碗",
                "x": 56,
                "y": 60,
                "w": 18,
                "h": 9,
                "visibleWhenFlags": [
                    "lamp_steady"
                ],
                "closeup": true,
                "closeupTitle": "水碗",
                "closeupText": "你只用余光扫过水碗。碗里的水纹自己晃了一下，像有人从碗底往上呼了口气。\n\n你别开脸。",
                "closeupImage": "img/night/closeup/water_bowl_dont_look.webp?v=18059e3c"
            },
            {
                "id": "vigil_done_exit",
                "label": "坐回蒲团",
                "x": 30,
                "y": 66,
                "w": 24,
                "h": 14,
                "visibleWhenFlags": [
                    "offering_set",
                    "lamp_steady",
                    "call_resisted"
                ],
                "setFlags": {
                    "vigil_kept": true
                },
                "nextNode": "node18",
                "toast": "灯稳了，供摆好了，香守到了根。你坐回蒲团。棺材里，那声轻响还是来了。"
            }
        ]
    },

    "node5x_call": {
        "chapter": "第五章：出棺",
        "sceneName": "门外的喊声",
        "time": "03:34",
        "text": "门外有人在喊你。\n\n一个字一个字，把你的全名喊得又清又慢。声音是你妈的，和短信里一样的口气。\n\n她喊得越来越急，贴着门缝求你：应一声，就一声。\n\n喊到后来，声音哑了。哑了之后，有一句很轻的，不像是喊给门里听的：\n\n“饭在锅里。”\n\n你小时候挑食，不吃葱。锅里给你留饭，娘总要拿一只缺口碗倒扣在上头。你忽然很想跑去厨房，揭开那只碗。\n\n然后又是你的全名。又清，又慢。",
        "vibration": [
            100,
            50,
            100,
            50,
            100
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch02_latch.webp?v=a7499d10",
        "hideCharacter": true,
        "choices": [
            {
                "text": "捂住耳朵，一声都不应",
                "next": "node5x_vigil",
                "setFlags": {
                    "call_resisted": true
                }
            },
            {
                "text": "忍不住应了一声",
                "next": "node_dead2"
            }
        ]
    },

    "node5x_dead_burn": {
        "chapter": "第五章：出棺",
        "sceneName": "供桌",
        "time": "03:37",
        "text": "火苗就要灭了。你顾不上规矩,空着手伸过去想拢住它。\n\n衣袖先擦过香炉,半截没烧尽的香火倒进了袖口。火没有大,却顺着布料一路往上爬,安安静静,像早就认得你。\n\n你拍,你打,火却越拍越旺。最后你撞翻了长明灯,满桌的灯油泼下来。整张供桌轰地烧成一团。\n\n你这才想起第一条规矩:长明灯不能灭。你拿命去够它,它就拿你的命来续。",
        "vibration": [
            500
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_08_burn.webp?v=2bfa0e5b",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "续灯",
        "deathDesc": "长明灯不能灭。可它要的从来不是灯油，是替它烧的人。"
    },

    "node18": {
        "chapter": "第五章：出棺",
        "sceneName": "老宅堂屋",
        "time": "03:40",
        "text": "“砰。”的一声闷响从棺材里顶上来，棺盖被一股巨力掀飞，斜插在供桌脚下。\n\n先漫出来的不是人，是味道：陈年的樟脑，压着一股井水的腥，凉得直往你鼻腔里钻。接着是声音，极细的。嫁衣上的金线绷开了，压襟的铜钱互相磕碰，叮、叮，一下一下。\n\n一只穿红绣鞋的脚搭上棺沿。鞋底没沾一点香灰，却在往下滴水，一滴砸在地砖上，黑得发亮。然后是另一只脚。\n\n她坐起来的样子很慢，可那不是温柔的慢。是关节像泡胀的木头，一节一节往直了绷，每绷开一处就轻轻一响。长明灯的火苗被这股寒气压得几乎贴住灯油，她的影子却先于身体立上了墙，黑黑地罩下来。\n\n你往后退，小腿撞翻了身后的蒲团，膝盖一软跪坐在地。你想喊，喷出来的呼吸在面前结成了一团白雾。这屋里的温度，正一寸一寸往下掉。",
        "vibration": [
            200,
            100,
            200,
            100,
            200
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch05_coffin_open.webp?v=f0d91851",
        "hideCharacter": true,
        "choices": [
            {
                "text": "红绣鞋。门缝外那双就是它。抢在她站直前，贴着墙根溜过去",
                "next": "node21",
                "requireFlag": "saw_bride_shoes"
            },
            {
                "text": "灯是你守稳的。趁她还没站直，摸去厨房找图上那道暗门",
                "next": "node15b",
                "requireItem": "map",
                "requireFlag": "vigil_kept"
            },
            {
                "text": "往门外跑",
                "next": "node19"
            },
            {
                "text": "跪下来求她",
                "next": "node_dead7"
            }
        ]
    },

    "node19": {
        "chapter": "第五章：出棺",
        "sceneName": "堂屋大门",
        "time": "03:42",
        "text": "你扑到门上。门闩拉不动。\n\n背后有水滴的声音，一下，一下，越来越近。\n\n门板上洇出水渍，从门缝里往里渗，慢慢聚成一个字：\n\n“留”\n\n你用肩膀撞门。门没动。按在门板上的手掌软软地塌了一下，你低头看，掌心的纹路正褪成黄纸的折痕。",
        "vibration": [
            50,
            50,
            50,
            50,
            50,
            50,
            50,
            50
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch02_latch.webp?v=a7499d10",
        "hideCharacter": true,
        "choices": [
            {
                "text": "背抵着门，滑坐下去",
                "next": "node20"
            }
        ]
    },

    "node20": {
        "chapter": "第五章：出棺",
        "sceneName": "堂屋大门",
        "time": "03:43",
        "text": "口袋里的手机烫起来。你掏出来，屏幕上弹出一个框，关不掉：\n\n【你跑不掉的，你回头看看我】\n\n长明灯灭了。窗外那点月色也灭了。整间堂屋只剩这一块冷白的光。\n\n手机越来越潮，越来越黏，像攥着一块刚从水里捞出来的东西。你甩不掉它。\n\n关闭按钮变成了一个血红的“好”字。框角浮出一张白脸，等你点。你迟迟不点，它等不及了，在你眼皮底下，自己慢慢眨了一下眼。",
        "vibration": null,
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch02_latch.webp?v=a7499d10",
        "hideCharacter": true,
        "choices": [
            {
                "text": "闭上眼，把屏幕死死按在胸口",
                "next": "node21"
            },
            {
                "text": "点“好”",
                "next": "node_dead8"
            },
            {
                "text": "回头",
                "next": "node_dead6"
            }
        ]
    },

    "node21": {
        "chapter": "第五章：出棺",
        "sceneName": "老宅堂屋",
        "time": "03:44",
        "text": "你隔着衣裳按住手机。屏幕贴着胸口，一下一下地跳，像第二颗心。\n\n过了很久，它不跳了。\n\n你睁开眼。屏幕上只剩一句话，排满了每一个能点的地方：【留下来陪我留下来陪我留下来陪我】\n\n棺材底下“咔”地一声轻响。像有道暗扣，被人从里面推开了。供桌后的墙裂开一道窄缝，一段石阶往下走，吐着冷气。\n\n大门那边，门闩自己落了地。",
        "vibration": [
            30,
            30,
            30,
            30,
            30,
            30,
            30,
            30,
            30,
            30
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch05_coffin_open.webp?v=f0d91851",
        "hideCharacter": true,
        "choices": [
            {
                "text": "顺着石阶下去",
                "next": "node22"
            },
            {
                "text": "撞开大门，往外跑",
                "next": "node_endA"
            }
        ]
    },

    "node_dead6": {
        "chapter": "第五章：出棺",
        "sceneName": "身后",
        "time": "03:36",
        "text": "你回头了。\n\n身后是穿红嫁衣的她。近，近得你能闻到她呼出来的东西。那不是气，是井水的凉，一股脑灌进你的口鼻。她垂着眼，睫毛上挂着的水珠抖了一下，滴在你脸上。\n\n“谢谢你回头。”她说，“这样我就能亲到你了。”\n\n她的嘴唇贴上你的额头。不是肉，是一片潮湿发软的纸。就从那一点开始，你额头的皮肤发硬、发黄，往四周一圈一圈地脆下去，知觉跟着退潮一样一层层抽走。先是额头，再是眼皮，然后你想眨眼，已经眨不动了。\n\n最后退掉的是听觉。你听见自己脑子里响起干纸被揉皱的声音，然后，连这声音也没有了。",
        "vibration": [
            500
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_03_lookback.webp?v=4f571e1b",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "纸婚",
        "deathDesc": "回头，就是签约。"
    },

    "node_dead7": {
        "chapter": "第五章：出棺",
        "sceneName": "老宅堂屋",
        "time": "03:41",
        "text": "你跪了下来。她笑了，伸手抚摸你的头顶，那只手轻飘飘的，没有重量。\n\n“乖，”她说，“做我的纸新郎吧。”\n\n从她掌心贴着的地方起，有股力量开始往外抽你身上的水。你能清清楚楚地感觉到自己在变干：皮肤一寸寸绷紧，绷到极限再皱起来，像晒过头的纸被人攥了一把又松开，那种又紧又涩的撕拉感从头皮一路扯到脚跟。血不流了，汗收回去了，连眼眶里都被烘得发烫发干。\n\n等最后一丝潮气离开身体，你已经轻得能被风掀起来。你直起身，平平地、薄薄地，乖乖站到了她身后，和那些纸人排成一列。",
        "vibration": [
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_12_wedding.webp?v=2869a451",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "臣服",
        "deathDesc": "跪下去，就再也站不起来了。"
    },

    "node_dead8": {
        "chapter": "第五章：出棺",
        "sceneName": "手机屏幕",
        "time": "03:44",
        "text": "你点了“好”。\n\n屏幕一下子红透了。那张脸涨满了整块屏。\n\n“好。”她说，“你答应了。”\n\n摄像头闪了一下。\n\n她把你的灵魂，拍进了照片里。",
        "vibration": [
            300,
            300,
            300,
            300
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_13_photo.webp?v=07ea1623",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "定格",
        "deathDesc": "点“好”的那一下，和应一声是一样的。"
    },

    "node_endA": {
        "chapter": "第五章：出棺",
        "sceneName": "村口",
        "time": "05:40",
        "text": "你一路跑。天快亮时，终于听见了发动机的声音。\n\n村口停着回城的头班车。司机低着头，没说话。\n\n上车前，你还是看了老宅最后一眼。\n\n晨雾很薄。屋脊上倒挂着一个人，穿着爷爷生前最爱的那件中山装，四肢张开，脸朝着天，一动不动地目送你走。\n\n堂屋的窗纸后面，一点喜烛还红着。喜位上坐着一个人，蓝布褂子，头上蒙着红。她没有起来送你。\n\n门槛上那双布鞋还在。鞋尖朝外了。\n\n车门快关上了。你往里挪了一步。\n\n车开动了。车窗外，那个穿红嫁衣的女人跟着跑了几步，停下了。她没有追。她抬起手，轻轻朝你挥了挥。\n\n不急。再过十年，又是七月十五，又会有一个人，收到一条“今晚务必回村”的短信。\n\n到那天，她还在这里。爷爷还挂在屋顶，母亲还坐在喜位。\n\n而你，会是那个收到短信、却假装早就不记得今晚的人。",
        "vibration": [
            40,
            80,
            40
        ],
        "signal": 1,
        "battery": 1,
        "fearScore": 45,
        "endingCG": "img/night/ending/ending_a_escape.webp?v=e7e829e1",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "A",
        "endingName": "残逃",
        "condTexts": [
            {
                "flag": "heard_driver_knock",
                "not": false,
                "at": 6,
                "text": "司机的食指抬起来，在方向盘上敲了两下。\n\n你把手塞进衣袋。他等着，你没敲回去。"
            },
            {
                "flag": "call_resisted",
                "not": false,
                "at": 6,
                "text": "你想起锅里扣着的那碗饭。走的时候太急，你连碗都没揭。"
            }
        ]
    },

    "node15b": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "厨房暗门",
        "time": "03:46",
        "text": "你贴着墙根挪进厨房。水缸还盖着，你没看它。\n\n缸后面的墙上有一道门，和图上画的一样。推开，是一段往下的石阶。\n\n两边的石壁上刻满了名字，一个摞一个，刻痕有新有旧。\n\n你看见了爷爷的名字。你爹的名字。\n\n还有你的。\n\n你爹的名字底下，一行小字挤在两级石阶之间。“我娃还小。”\n\n笔画又粗又平。你蹲下来一比，才发现他用的是车钥匙。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 8,
        "bgImage": "img/night/bg/ch06_stairs.webp?v=9638fb32",
        "hideCharacter": true,
        "choices": [
            {
                "text": "走下去",
                "next": "node22"
            }
        ]
    },

    "node22": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "石阶岔口",
        "time": "03:50",
        "text": "石阶到底，是个岔口。\n\n左手边一股腥，凉的，像井底翻上来的气。\n\n右手边透出一线红，暖的，像谁家办喜事忘了关的灯。\n\n正前方黑着，有风。风里有稻草和夜露的味道，是地面上的味道。",
        "vibration": [
            80,
            160,
            80
        ],
        "signal": 0,
        "battery": 5,
        "bgImage": "img/night/bg/ch06_fork.webp?v=90cd8f54",
        "hideCharacter": true,
        "choices": [
            {
                "text": "往腥气那边走",
                "next": "node_explore_cave"
            },
            {
                "text": "往红光那边走",
                "next": "node23"
            },
            {
                "text": "顺着风往前摸",
                "next": "node24"
            }
        ]
    },

    "node_explore_cave": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "血池洞窟",
        "text": "腥气是从一口岩洞里来的。\n\n洞底积着一池暗红的水。池心浮着一颗拳头大的珠子，一动不动。\n\n岩壁上挂着蛛网。角落里散着几根白骨，指骨蜷着，攥着一样东西，像是谁临死前不肯撒手。",
        "sceneTitle": "血池洞窟",
        "vibration": [
            100,
            50,
            100
        ],
        "signal": 0,
        "battery": 7,
        "sceneImage": "img/night/bg/ch04_basement.webp?v=b98de9d1",
        "bgImage": "img/night/bg/ch04_basement.webp?v=b98de9d1",
        "hideCharacter": true,
        "exploreScene": true,
        "sceneId": "node_explore_cave",
        "returnNode": "node22",
        "closeText": "爬回石阶",
        "sceneHint": "洞里的东西都像在等你伸手。先找齐能找的，再去看那扇门。",
        "hotspots": [
            {
                "id": "bone_amulet",
                "label": "白骨里的东西",
                "x": 10,
                "y": 60,
                "w": 22,
                "h": 18,
                "once": true,
                "item": "bone_amulet",
                "setFlags": {
                    "bone_found": true
                },
                "toast": "你从指骨中间抠出一块骨符。",
                "closeup": true,
                "closeupTitle": "骨符",
                "closeupText": "巴掌大的一块骨符，刻着褪色的符纹。\n\n符纹正中是一个字：替。",
                "closeupImage": "img/night/closeup/closeup_ritual_bone_charm.webp?v=50734a74"
            },
            {
                "id": "blood_pearl",
                "label": "池心的珠子",
                "x": 40,
                "y": 52,
                "w": 20,
                "h": 16,
                "deathNode": "node_dead_cave"
            },
            {
                "id": "spider_web",
                "label": "蛛网",
                "x": 74,
                "y": 8,
                "w": 20,
                "h": 22,
                "once": true,
                "setFlags": {
                    "web_note_seen": true
                },
                "closeup": true,
                "closeupTitle": "蛛网上的纸条",
                "closeupText": "蛛网上挂着一张泛黄的纸条，被潮气泡得发软。\n\n“那一夜，镜头替我记着。”\n\n纸是从一本旧行车记录簿上撕下来的。背面有一行铅笔字。“方向偏左，回场报修。”\n\n铅笔写的，笔画发抖。写字的人另一只手里，像还攥着别的东西。",
                "closeupImage": "img/night/closeup/closeup_spider_web.webp?v=ff39f5fa"
            },
            {
                "id": "phone_replay",
                "label": "口袋里的手机",
                "x": 40,
                "y": 78,
                "w": 22,
                "h": 14,
                "once": true,
                "visibleWhenFlags": [
                    "web_note_seen"
                ],
                "setFlags": {
                    "cam_seen": true
                },
                "closeup": true,
                "closeupTitle": "第三镜头",
                "closeupText": "你掏出手机。屏幕自己亮了。\n\n【第三镜头】。还是堂屋那根梁。梁下那双脚还在晃。\n\n右下角的日子一动不动：二〇〇八年九月廿二。",
                "closeupImage": "img/night/closeup/closeup_phone_replay.webp?v=5807e836"
            },
            {
                "id": "stone_door",
                "label": "洞底的石门",
                "x": 42,
                "y": 14,
                "w": 22,
                "h": 30,
                "visibleWhenFlags": [
                    "bone_found",
                    "web_note_seen",
                    "cam_seen"
                ],
                "nextNode": "node_after_cave"
            }
        ]
    },

    "node_dead_cave": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "血池",
        "text": "你伸手去够那颗珠子。它睁开了。\n\n是一只眼睛。没有眼皮，泡得发白，黑眼仁在当中慢慢转过来，对准你。\n\n池水先是不动。然后从池底一圈一圈往上翻，像下面有什么换了口气。\n\n一只手从水里伸出来，扣住你的脚踝。手是软的，指甲很长，一下就陷进肉里。\n\n你被拖下去。池水是温的。\n\n你在水里睁着眼。池底铺满了眼睛，一颗挨一颗，全都在看你。它们缺了很多年的，就是一双还会眨的。",
        "signal": 0,
        "battery": 6,
        "deathCG": "img/night/death/death_10_blood_curse.webp?v=ec350e45",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "血池吞噬",
        "deathDesc": "洞里的东西都在等你伸手。等的不是你的手。"
    },

    "node_after_cave": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "石门",
        "text": "洞窟最里头，岩壁上嵌着一扇石门。\n\n门心是一圈石格，刻着零到九。要按四下。\n\n石格上落着一层细灰。只有三个格子边上的灰被抹掉了，像有人常来，常按。\n\n蛛网上那张纸条说，那一夜，镜头替我记着。",
        "signal": 0,
        "battery": 6,
        "bgImage": "img/night/bg/ch04_basement.webp?v=b98de9d1",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "saw_hall_recording",
                "not": false,
                "at": 4,
                "text": "你把刚才那段和在堂屋看见的那段来回比了两遍。\n\n同一秒。小黄书包还在晃。这一回，地上多了个橘子。"
            }
        ],
        "choices": [
            {
                "text": "按石格",
                "next": "node_puzzle_door"
            },
            {
                "text": "原路回岔口",
                "next": "node22"
            },
            {
                "text": "把监控往前倒十秒",
                "next": "node6x_driver",
                "hideFlag": "rewound_camera"
            }
        ]
    },

    "node6x_driver": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "第三镜头 · 前十秒",
        "text": "二〇〇八年九月廿二。23:46:08。\n\n画面底下伸进来半截袖子。一个男人蹲在矮衣钩旁，正把个橘子往小黄书包里塞。塞进去，从底下掉出来。再塞，又掉。\n\n你笑了一下。那洞是你剪的。幼儿园发的白煮蛋你不爱吃，往包里一扔，走到家正好没了。\n\n男人也笑了，拿钥匙圈上的别针把洞别住。别针太小，勉强钩上最后一根线。\n\n声音断断续续。你戴上耳机，倒回去，才听清门外那句。“他二十五，还得回来。”\n\n他伸出左手，五根指头张开，又一根根地合上。画面跳了一下。\n\n“等他二十五。”男人说，“他要是说不，你们谁也不许替他点头。”\n\n23:46:18。画面只剩一双脚。那个橘子在镜头底下骨碌碌打了个转，停在墙角。\n\n你又把画面往回拖。这回没去听门外那个人说什么。你只想再看一次他笑。",
        "bgImage": "img/night/bg/ch02_cam_three.webp?v=1ad86cc3",
        "hideCharacter": true,
        "choices": [
            {
                "text": "等他把别针扣好，收起手机",
                "next": "node_after_cave",
                "setFlags": {
                    "rewound_camera": true
                }
            }
        ]
    },

    "node_puzzle_door": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "石门",
        "text": "你把手按上石格。\n\n指尖一碰，“咔”地一响。像门后有人在数。",
        "signal": 0,
        "battery": 5,
        "bgImage": "img/night/bg/ch04_basement.webp?v=b98de9d1",
        "hideCharacter": true,
        "puzzle": "pz_stone_door"
    },

    "node_puzzle_fail": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "石门",
        "text": "石格又“咔”了一声。这一回，门后没人数了。\n\n毒针从门缝里射出来，扎进你的颈侧。\n\n先是凉。凉顺着血往四肢走，走到哪儿，哪儿就不是你的了。\n\n舌根发苦，嘴里泛起铁锈和烂草药的味道。眼前的东西一层一层蚀成红色。\n\n你倒下去的时候，脸贴着石门。门上刻着一行小字，你现在才看清：\n\n“九月廿二。别记错。”",
        "signal": 0,
        "battery": 5,
        "deathCG": "img/night/death/death_05_suffocate.webp?v=58de1cb1",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "机关毒针",
        "deathDesc": "那一夜的日子，手机替你记着。你没去翻。"
    },

    "node_puzzle_success": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "密室",
        "text": "石门往里沉，沉了一寸，又一寸。\n\n里面是一间密室。很小，很干，没有腥气。\n\n供桌上摆着一本族谱，一把生锈的钥匙压在上面，像镇纸。\n\n钥匙柄上拴着一截褪色的布条，写着两个字。灵棚。\n\n你习惯性地迎着光看齿口。铁锈底下，两排齿磨得发亮。布条背面还有一行，针脚细得扎眼。\n\n“扣上，等鸡叫。日头一出，锁自会开。”",
        "signal": 0,
        "battery": 5,
        "bgImage": "img/night/bg/ch06_archive.webp?v=db42fb96",
        "hideCharacter": true,
        "item": "key",
        "choices": [
            {
                "text": "翻开族谱",
                "next": "node_genealogy"
            }
        ]
    },

    "node_genealogy": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "密室",
        "text": "族谱的纸脆得像枯叶。你一页页往后翻，翻到最后一页，手指沾上了暗红的印子。\n\n这一页是后来补进去的。字是血写的，一笔一笔，写得很慢：\n\n“莫氏绣禾。庚辰年七月十四日生，卒于戊戌年三月初三。”\n\n底下一行八字：庚辰 甲申 丁卯 丙午。\n\n再往下，按着一只血手印。四根手指。小指的位置空着。",
        "signal": 0,
        "battery": 4,
        "bgImage": "img/night/bg/ch06_archive.webp?v=db42fb96",
        "hideCharacter": true,
        "setFlags": {
            "knows_bride_name": true
        },
        "item": "genealogy",
        "choices": [
            {
                "text": "把族谱揣进怀里",
                "next": "node_after_genealogy"
            }
        ]
    },

    "node_after_genealogy": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "密室",
        "text": "你默念一遍那串生辰八字，把族谱往怀里收。一方红绸滑了出来。\n\n是块喜帕。并蒂莲只开了一朵，另一朵拆了，密密一圈针眼还在。\n\n你娘也做针线。线要是半道断了，背面得乱成一团。这一处，线头却收得干干净净。\n\n帕子里夹着半封信。你刚辨出开头那声“阿姐”，身后就响起了翻纸声。",
        "signal": 0,
        "battery": 4,
        "bgImage": "img/night/bg/ch06_archive.webp?v=db42fb96",
        "sceneImage": "img/night/closeup/veil_embroidery_wide.webp?v=cda01094",
        "hideCharacter": true,
        "choices": [
            {
                "text": "猛然回头",
                "next": "node_dead_bride"
            },
            {
                "text": "保持不动",
                "next": "node_still"
            }
        ]
    },

    "node_still": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "密室",
        "text": "翻纸声停了。\n\n你一动不动。背后有一阵很轻的凉，贴着你的后颈，停了很久。\n\n然后，凉走了。\n\n你低头看怀里的族谱。最后一页底下，多了一行新写的血字：\n\n“谢谢你记得我。”\n\n怀里那封信，露出了一角。",
        "signal": 0,
        "battery": 4,
        "bgImage": "img/night/bg/ch06_archive.webp?v=db42fb96",
        "hideCharacter": true,
        "choices": [
            {
                "text": "回到岔口",
                "next": "node22"
            },
            {
                "text": "借着灯，把绣禾写给阿姐的信读完",
                "next": "node6x_letter",
                "hideFlag": "read_xiuhe_letter"
            }
        ]
    },

    "node6x_letter": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "喜帕里的信",
        "text": "“阿姐，钱收着了。你上回说镇上那家铺子肯收我的绣活，还作数不？”\n\n“我跟娘说，头一笔工钱给她扯布。你可别跟她说，我先看中了一把小剪子，燕子尾巴的，合起来一点缝都没有。”\n\n信纸上有团墨疙瘩。旁边添了两笔，画成一只倒栽进水里的鸭子，尾巴翘得老高。\n\n“娘叫我在帕子上绣一对并蒂莲。我拆了一朵。你看，空出来这块，够不够它扎个猛子？”\n\n落款很小。“绣禾”。\n\n你把信翻过来，铺在膝头。背面还有一行挤在纸边上的小字。\n\n“剪子我买了。你早点回信，我得赶紧挣钱了。”\n\n信纸左下角有三个小孔。针尖挑出来的，和帕子角上的梅花蕊正好合在一块。",
        "bgImage": "img/night/bg/ch06_archive.webp?v=db42fb96",
        "speakerName": "绣禾",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把信照原来的折痕叠好，带上喜帕",
                "next": "node22",
                "setFlags": {
                    "read_xiuhe_letter": true
                }
            }
        ]
    },

    "node_dead_bride": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "身后",
        "text": "她离你只有一寸。\n\n近得你能数清盖头上的金线。近得你闻见井水，闻见樟脑，闻见七十年没见过太阳的红绸。\n\n盖头底下是一片空白。没有眉，没有眼，没有嘴。\n\n那片空白慢慢贴上来，贴在你脸上。很凉，很软。等它揭开的时候，没有脸的那个人，换成了你。",
        "deathCG": "img/night/death/node_dead_bride.webp?v=41479afd",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "回头杀",
        "deathDesc": "你回得太早了。她还在等，有人把这一家欠下的事一件件做完。",
        "condTexts": [
            {
                "flag": "bride_face_seen",
                "not": true,
                "at": 3,
                "text": "你把族谱上那几个字想了一遍，又一遍。她的眉眼，一笔也想不出来。"
            },
            {
                "flag": "bride_face_seen",
                "not": false,
                "at": 3,
                "text": "你记得她左眼角有颗痣。你伸手去找。指尖碰到的地方，自己的脸也跟着一凉。"
            }
        ]
    },

    "node23": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "婚房",
        "text": "红光是从一间石室里漏出来的。\n\n石室正中摆着一张婚床。大红被褥铺得平平整整，枕头上一对鸳鸯，绣线褪成了粉。\n\n墙上贴满了泛黄的结婚照。新郎各个年代都有：长衫，中山装，的确良衬衫，西装。\n\n新娘都穿着同一件嫁衣，坐着同一个姿势。脸的位置，都被抠掉了。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 3,
        "sceneImage": "img/night/bg/ch06_bridal_room.webp?v=93a746cb",
        "bgImage": "img/night/bg/ch06_bridal_room.webp?v=93a746cb",
        "hideCharacter": true,
        "exploreScene": true,
        "sceneId": "node23",
        "sceneTitle": "婚房",
        "returnNode": "node22",
        "closeText": "退出场景",
        "sceneHint": "一墙新郎，看手，别看脸。",
        "hotspots": [
            {
                "id": "photo_wall",
                "label": "照片墙",
                "x": 5,
                "y": 9,
                "w": 34,
                "h": 42,
                "once": true,
                "setFlags": {
                    "wall_seen": true
                },
                "closeup": true,
                "closeupTitle": "照片背面",
                "closeupText": "你揭下一张。背面写着：“纸新娘招亲，十年一轮。轮到你了。”\n\n再揭一张，还是这句。背面的日子都是同一天：七月十五。\n\n只有最角落那一张，背面头一行写着三月初三。底下还有一行，被一块薄纸贴住了。",
                "closeupImage": "img/night/closeup/photo_wall_grooms.webp?v=89b9ae91"
            },
            {
                "id": "groom_wrong",
                "label": "其余的新郎",
                "x": 16,
                "y": 9,
                "w": 23,
                "h": 42,
                "visibleWhenFlags": [
                    "wall_seen"
                ],
                "closeup": true,
                "closeupTitle": "新郎的手",
                "closeupText": "你挨个看那些新郎的手。都是五根指头，搭在膝盖上，僵得像借来的。\n\n不是这些。",
                "closeupImage": "img/night/closeup/photo_wall_grooms.webp?v=89b9ae91"
            },
            {
                "id": "groom_four",
                "label": "角落那张照片",
                "x": 5,
                "y": 9,
                "w": 10,
                "h": 18,
                "once": true,
                "visibleWhenFlags": [
                    "wall_seen"
                ],
                "puzzle": "pz_groom",
                "closeup": true,
                "closeupTitle": "头一个新郎",
                "closeupText": "照片上的新郎很年轻，二十岁上下，穿着长衫，笑得有点僵。\n\n他的左手搭在膝上。四根手指。小指那儿缠着一圈红布，红得发黑。\n\n背面写着“戊戌年三月初三，绣禾殁”。贴在下面的，是从正面新娘脸上撕下来的半张相纸。\n\n你掀起一个角。底下一行墨浅些。“七月十六，补照。”",
                "closeupImage": "img/night/closeup/photo_wall_fourfinger.webp?v=aac17df8"
            },
            {
                "id": "wedding_bed",
                "label": "婚床",
                "x": 40,
                "y": 62,
                "w": 30,
                "h": 22,
                "hiddenWhenFlags": [
                    "coffin_taken"
                ],
                "nextNode": "node22b"
            }
        ]
    },

    "node22b": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "婚床底下",
        "text": "你弯下腰，看向婚床底下。\n\n床底下整整齐齐码着十几口小棺材。纸糊的，巴掌长，每口都贴着标签，写着名字和日期。\n\n最上面那口，标签上写着你的名字。日期是今晚。\n\n日期那一栏的墨，正一点一点淡下去。像在等下一个“今晚”，重新写上。",
        "vibration": [
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 4,
        "sceneImage": "img/night/bg/under_bed.webp?v=0852cdcb",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把写着你名字的小棺材揣进怀里",
                "next": "node23",
                "setFlags": {
                    "coffin_taken": true
                },
                "item": "mini_coffin"
            },
            {
                "text": "把小棺材推回去，当没看见",
                "next": "node_endC"
            }
        ]
    },

    "node_endC": {
        "chapter": "第六章：地下的喜房",
        "sceneName": "末班车",
        "time": "23:30",
        "text": "你把那口小棺推回床底，转身就走。没敢再看。\n\n身后，最上面那口的标签上，墨迹正一点一点淡下去，空出位置，等着重新写上一个名字。\n\n你醒在末班车最后一排。\n\n右耳后面夹着半截白粉笔。你把它掰断，丢出窗外。再一摸，耳朵后头又有半截。\n\n坐垫是温的。\n\n手机亮了一下。母亲发来短信：“爷爷走了，今晚务必回村。”电量满格，信号满格，时间停在 23:30。和这一切开始的那一刻，分毫不差。\n\n你忽然记起来了。从镇上到村口这条路你走过很多回。每一回，你都在床底把那口小棺推回去，告诉自己这次总算逃掉了。\n\n爷爷还挂在屋顶。母亲还坐在喜位上。棺材里那个人安安静静，数着下一个十年。\n\n你把粉笔取下来。前排椅背上的八个字，正在一点点消失。你想描一遍，粉笔挨上去就碎了。你只好改用指甲。\n\n“见槐即下，过槐不归。”最后一笔没写完，车停了。\n\n你看向车窗。车顶上那团湿黑的影子，也正回头看你。它一点都不急。这班车的终点，永远是同一个村口。",
        "vibration": [
            60,
            120,
            60
        ],
        "signal": 4,
        "battery": 80,
        "fearScore": 66,
        "endingCG": "img/night/ending/ending_c_cycle.webp?v=debfd9cb",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "C",
        "endingName": "轮回"
    },

    "node24": {
        "chapter": "第七章：纸人村",
        "sceneName": "打谷场",
        "time": "04:08",
        "text": "风越来越大。石道往上斜，尽头是一块松动的石板。\n\n你顶开它爬出来。手底下是干稻草。\n\n你站在村口的打谷场上。场上站满了人，全都背对着你，一动不动。\n\n月光底下，你看清了。都是纸人，身上穿着村民的衣裳。\n\n场边搭着一座灵棚。白幡垂着，没有风。",
        "vibration": [
            150,
            300,
            150
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch06_village_street.webp?v=82a74200",
        "hideCharacter": true,
        "choices": [
            {
                "text": "低下头，混进纸人群",
                "next": "node25"
            },
            {
                "text": "走进那座灵棚",
                "next": "node7x_funeral_explore"
            },
            {
                "text": "大声喊",
                "next": "node_dead1"
            }
        ]
    },

    "node7x_funeral_explore": {
        "chapter": "第七章：纸人村",
        "sceneName": "村中灵棚",
        "time": "04:10",
        "text": "灵棚里点着一支白蜡。白幡垂得笔直。\n\n棚里也站着几个纸人，背对着你。这里多了一具棺木，一张遗照，一本摊开的族谱。\n\n棺木那头，有很轻的喘气声。\n\n你点亮手机照脚下。通知栏里还压着老板昨晚发的一句。“新来的学徒跟你一个村。明早你俩一道回来。”\n\n纸人不喘气。",
        "sceneTitle": "村中灵棚",
        "sceneId": "paper_village_funeral",
        "vibration": [
            20,
            40,
            20
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch07_mourning_shed.webp?v=ca036ee5",
        "sceneImage": "img/night/bg/ch07_mourning_shed.webp?v=ca036ee5",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node24",
        "closeText": "退回打谷场",
        "sceneHint": "分清哪个是纸，哪个在喘气。别出声，别应名。",
        "hotspots": [
            {
                "id": "white_banner",
                "label": "白幡",
                "x": 26,
                "y": 12,
                "w": 14,
                "h": 56,
                "closeup": true,
                "closeupTitle": "不动的白幡",
                "closeupText": "白幡笔直垂着。棚外有夜风，幡一丝不动。\n\n幡上一行墨字，写的是你的姓。名字那两格被红笔圈着，空着。",
                "closeupImage": "img/night/closeup/closeup_white_banner.webp?v=c6cec7cb"
            },
            {
                "id": "old_photo",
                "label": "遗照",
                "x": 42,
                "y": 28,
                "w": 16,
                "h": 32,
                "once": true,
                "item": "old_photo",
                "toast": "你把遗照取了下来。",
                "closeup": true,
                "closeupTitle": "多出一个人的遗照",
                "closeupText": "黑白遗照里是爷爷。照片上本该只有他一个人。\n\n现在他身后多站了一个穿红嫁衣的女人。左半张脸被香灰糊住，只露出右半张：淡淡一道眉，薄薄半边嘴唇。\n\n爷爷在笑。你从没见他这样笑过。",
                "closeupImage": "img/night/closeup/portrait_bride_behind.webp?v=d8f0319f"
            },
            {
                "id": "turning_puppet",
                "label": "供桌纸偶",
                "x": 9,
                "y": 30,
                "w": 14,
                "h": 62,
                "once": true,
                "item": "puppet",
                "toast": "你把纸偶塞进背包。隔着布，它还在你掌心里轻轻拧动。",
                "closeup": true,
                "closeupTitle": "会转头的纸偶",
                "closeupText": "巴掌大的纸偶，画着五官，脖子上缠着一圈红线。\n\n你正着看它，它脸朝供桌。你把视线挪开半寸，再回头看，它的脸已经转过来，正对着你。\n\n红线那头，连着族谱。",
                "closeupImage": "img/night/item/item_puppet.webp?v=5c0e6212"
            },
            {
                "id": "clan_book",
                "label": "摊开的族谱",
                "x": 52,
                "y": 62,
                "w": 9,
                "h": 7,
                "closeup": true,
                "closeupTitle": "刮掉的一行",
                "closeupText": "族谱摊在爷爷那一辈。\n\n爷爷名字的下一行，原本写着一个女人。字被刀刮掉了，刮得很干净，纸都薄了。\n\n刮痕旁边还剩一个字没刮到：配。配的是爷爷年轻时的名字。那两个字被人用指头摸过很多遍，墨都摸淡了。",
                "closeupImage": "img/night/closeup/clan_book.webp?v=d6564bc4"
            },
            {
                "id": "funeral_coffin",
                "label": "灵棚棺木",
                "x": 32,
                "y": 76,
                "w": 38,
                "h": 20,
                "hiddenWhenFlags": [
                    "coffin_closed"
                ],
                "nextNode": "node7x_coffin_alive"
            },
            {
                "id": "coffin_lock",
                "label": "盖回的棺木",
                "x": 32,
                "y": 76,
                "w": 38,
                "h": 20,
                "once": true,
                "visibleWhenFlags": [
                    "coffin_closed"
                ],
                "requireItem": "key",
                "lockedText": "棺盖盖回去了，底下还在喘。棺头有一个铜扣，锁眼里全是锈。",
                "consumeItem": "key",
                "setFlags": {
                    "saved_villager": true
                },
                "puzzle": "pz_lock_coffin",
                "closeup": true,
                "closeupTitle": "锁上的棺",
                "closeupText": "你把钥匙插进铜扣。锈得很死，你拧了三下才拧动。咔。\n\n棺里的喘气声慢下来，匀了。像一个人终于敢睡着。\n\n你等了一会儿。铜扣上结的那层霜，正跟着里面的呼吸一化一凝。\n\n棺里响起一条语音。女人操着乡音，“冬生，到铺里记着喊师父。别张口就叫人家哥。”\n\n声音停了。过了一会儿，他自己又按了一遍。\n\n你把手搁在棺盖上，等那位没见过面的婶子说完，才站起来。",
                "closeupImage": "img/night/closeup/coffin_lock.webp?v=b2bdec43"
            },
            {
                "id": "blend_into_paper",
                "label": "混进纸人群",
                "x": 78,
                "y": 30,
                "w": 13,
                "h": 62,
                "nextNode": "node25"
            }
        ]
    },

    "node7x_coffin_alive": {
        "chapter": "第七章：纸人村",
        "sceneName": "灵棚棺木",
        "time": "04:12",
        "text": "你掀开棺盖。\n\n里面是个活人。胸口一起一伏，脸上盖着一张黄纸。指甲缝里全是新泥，像刚从土里被人拖出来。\n\n他身上穿着喜服，扣子扣到喉结。胸口别着一朵纸红花，花芯里写着你的八字。\n\n花背面用了张废纸。你轻轻掰开一瓣，露出半行字。“学徒登记，何冬生。”手机号只看得见末四位，零四一七。\n\n修车铺的表是你打的。你把“紧急联系人”多打了个“人”，这张上头也有。\n\n纸花的梗却收成一个小小的活扣。全村只有爷爷这么扎，拆开来，还能再用。\n\n黄纸鼓了起来。底下的人在喊，喊你的全名，又清楚，又恳切。",
        "vibration": [
            200,
            150,
            200,
            150
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch07_funeral.webp?v=50047e2f",
        "sceneImage": "img/night/closeup/coffin_alive.webp?v=931aed60",
        "hideCharacter": true,
        "choices": [
            {
                "text": "心软，应一声，把他拉出来",
                "next": "node7x_answer_dead"
            },
            {
                "text": "咬住牙，一个字不应，盖回棺盖",
                "next": "node7x_funeral_explore",
                "setFlags": {
                    "coffin_closed": true
                }
            }
        ]
    },

    "node7x_answer_dead": {
        "chapter": "第七章：纸人村",
        "sceneName": "灵棚棺木",
        "time": "04:13",
        "text": "你应了。\n\n那一声刚出口，黄纸下的脸就不喘了。棺里的活人塌成一张人皮，瘪下去，像被抽走了骨头。\n\n而你忽然觉得胸口被抽空。你应的是你的名字，名字一旦递出去，就换不回来了。\n\n灵棚里所有纸人同时转过头，朝你伸出手。它们终于等到一个肯答话的。",
        "vibration": [
            400,
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/bg/ch07_mourning_shed.webp?v=ca036ee5",
        "deathCG": "img/night/death/death_07_paper_replace.webp?v=e31e2661",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "应名",
        "deathDesc": "喊你全名的，从来不是要救你的人。"
    },

    "node25": {
        "chapter": "第七章：纸人村",
        "sceneName": "纸人队伍",
        "time": "04:15",
        "text": "你学着纸人的样子，低着头，一步一步地走。\n\n纸人们开始移动了，朝着老宅的方向走，浆糊和陈年香灰的味道一路跟着你。你不得不夹在他们中间。\n\n一只纸脚从旁边伸过来，替你垫了一下。\n\n“右脚。还是爱往里撇。”\n\n它把你往队里挤了挤。“脚跟抬着，别落地。你一脚踩实，后头那帮就知道谁还喘气了。”\n\n你差点喊了声二伯。\n\n“修了三十年鞋，轮到我，倒得光着脚走。”它低下头，拿纸脚背蹭了蹭小腿。“那年也是回村奔丧。走到这儿，有个小的摔跤，我一急，踩实了。”",
        "vibration": [
            50,
            100,
            50
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch06_village_street.webp?v=82a74200",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "coffin_closed",
                "not": false,
                "at": 7,
                "text": "它从嘴角漏出一句。“冬生那个傻小子，第一天当学徒，怕迟到，鞋都穿着睡。”"
            },
            {
                "flag": "saved_villager",
                "not": false,
                "at": 7,
                "text": "“灵棚那把锁，是你扣上的？”\n\n你没应。它却把脚往回抽了抽，让你看它脚背上那一小块纸。方才还是白的，这会儿多了个新鲜的泥鞋印。\n\n“这娃在棺材里也不老实。好。还能踢人。”"
            }
        ],
        "choices": [
            {
                "text": "把脚抬高",
                "next": "node26"
            },
            {
                "text": "不出声，把右鞋脱下来给他",
                "next": "node7x_sole"
            }
        ]
    },

    "node7x_sole": {
        "chapter": "第七章：纸人村",
        "sceneName": "队尾",
        "time": "04:16",
        "text": "你把脚从鞋里抽出一半，他就把你的手拍开了。\n\n“你还得走路，别糟蹋。借个鞋样就成。”\n\n他从肚子上揭了张纸，往你鞋底一按。你一看，连那条快磨平的横纹都拓下来了。\n\n“今晚上敲门那个，连你右脚要加一层底都不知道。学倒是学得像，连我那点哑嗓子都学去了。”\n\n他把右鞋还给你，忽然问：“听说你也要带徒弟了？”\n\n“我孙子叫何冬生。今早要上你那儿当学徒。他没见过我。家里就一张照片，照相的非叫我别笑，牙掉了，漏风。”\n\n“每年清明，他娘来我坟头说半天。今年说，冬生也去学修车，跟你当年一样。她只当我听不见。”\n\n他把鞋样叠好，摊开剩下半张纸，塞给你一截烧黑的竹篾。队伍快到头了。\n\n“往后在你铺子里，他要是干砸了，别当着人的面说。跟我一样，脸小。”",
        "bgImage": "img/night/bg/ch06_village_street.webp?v=82a74200",
        "speakerName": "二伯",
        "hideCharacter": true,
        "choices": [
            {
                "text": "写给他看，关起门教，谁也不许笑",
                "next": "node26",
                "setFlags": {
                    "kept_cobbler_word": true,
                    "teach_privately": true
                }
            },
            {
                "text": "写给他看，先给他看看我修坏的第一辆车",
                "next": "node26",
                "setFlags": {
                    "kept_cobbler_word": true,
                    "teach_by_example": true
                }
            }
        ]
    },

    "node26": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "村口槐树",
        "time": "04:18",
        "text": "你跑到了村口的老槐树下。树下站着那个烧双喜的人。右耳后还夹着半截粉笔。\n\n你伸手去摸自己的耳朵。铺里人笑过你，八百回找不着粉笔，八百回都夹在这儿。\n\n火光一晃，他有脸了。是你的脸：一样的眉眼，一样磨破的衣领，连你额角那道小时候摔出来的疤都分毫不差。\n\n他没有朝你走，只是抬起手。你抬手，他也抬手；你喘气，他也喘气。你刚想张嘴，他的嘴唇却比你早动了半拍，用你的声音，替你把那句还没出口的话先说了出来：\n\n“从今天开始，你就是我，我就是你。”\n\n你僵在原地才发现，自己的嘴，从头到尾一下都没动过。",
        "vibration": [
            100,
            200,
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/bg/ch08_village_gate_return.webp?v=1789f59b",
        "speakerName": "另一个你",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "teach_privately",
                "not": false,
                "at": 2,
                "text": "背后有人轻声说了句“好”。再低头，那半张写过字的纸，已经垫进你右脚的鞋里。"
            },
            {
                "flag": "teach_by_example",
                "not": false,
                "at": 2,
                "text": "背后嗤地一声。“都当师父了，那辆车还没修好啊？”你咬着嘴唇，差点笑出声。"
            }
        ],
        "choices": [
            {
                "text": "质问他你是谁",
                "next": "node_dead10"
            },
            {
                "text": "顺着唢呐声拐上岔路",
                "next": "node9x_yinyang_road"
            },
            {
                "text": "被一只冰凉的手按住肩，拽向祠堂深处",
                "next": "node8x_hall"
            },
            {
                "text": "掏出那张带血的纸条",
                "next": "node26b",
                "requireItem": "note"
            }
        ]
    },

    "node_dead10": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "村口槐树",
        "time": "04:19",
        "text": "“你是谁？”\n\n他笑了。你脸上的肉也跟着往上扯。\n\n笑着笑着，他额角那道疤先裂开，皮从那儿往下淌，淌成灰白的纸浆。纸浆底下，还是你的脸。再往下淌，还是。\n\n“上一个。”他说，“上上一个。都是这么回村的，都在这棵树底下问过这句。”\n\n他抬起手。指头已经是纸了，又薄又干，贴上你的太阳穴，没有一点力气，却慢慢陷了进去。\n\n你想起母亲那条短信。数到第七个字，怎么也数不下去了。\n\n你想起自己的名字。最后一个字，卡住了。",
        "vibration": [
            400,
            200,
            400
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/bg/ch08_village_gate_return.webp?v=1789f59b",
        "deathCG": "img/night/death/node_dead10.webp?v=e0169cc0",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "夺舍",
        "deathDesc": "问他是谁，等于承认你也不知道自己是谁。"
    },

    "node26b": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "村口槐树",
        "time": "04:19",
        "text": "你掏出那张纸条，翻到背面。\n\n月光底下，两行字都在发亮。母亲的字：别回头。四根指头抹的血字：别信写纸的人。\n\n另一个“你”盯着那两行字，往后退了一步。它的脸开始化，从额角那道疤开始，一点一点淌成纸浆。\n\n“写纸的人……”它的声音黏成一团，“连写纸的人，都在骗你。”\n\n它的嘴还在动。可这一回，没有比你快。\n\n你从它耳后抽出粉笔，在地上画了道杠。它迟了半拍，也跟着画了一道。两道白线，停在不同的地方。\n\n你跨过自己的那道。它还蹲在那儿，等着你替它迈脚。",
        "vibration": [
            150,
            300,
            150
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/bg/ch08_village_gate_return.webp?v=1789f59b",
        "hideCharacter": true,
        "choices": [
            {
                "text": "转身，一路跑回老宅",
                "next": "node28"
            }
        ]
    },

    "node8x_hall": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "祠堂",
        "time": "04:20",
        "text": "你没往回跑成。\n\n一只手从背后按住你的肩，凉得像浸过井水。你被推着往祠堂深处走，脚下的青砖一块块亮起红光，像有人提前铺好了喜路。\n\n祠堂正中摆着两把太师椅。左边那把空着。右边坐着新娘，红嫁衣，红盖头，纹丝不动。\n\n供桌后站着一个人，头上也蒙着一块红。是你母亲的身形，你母亲那件蓝布褂子。\n\n“你回来了。”她朝你招手，“时辰到了。先去后院打盆喜水，再盖盖头。规矩不能乱。”",
        "vibration": [
            80,
            160,
            80
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch05_shrine.webp?v=6f0c3312",
        "speakerName": "娘",
        "hideCharacter": true,
        "choices": [
            {
                "text": "去后院打喜水",
                "next": "node8x_well_explore"
            },
            {
                "text": "不打水了，直接走到喜位前",
                "next": "node8x_veil"
            }
        ]
    },

    "node8x_well_explore": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "后院老井",
        "time": "04:21",
        "text": "后院只有一口老井。\n\n月亮不在天上，泡在井里，被水面晃成一张白脸。\n\n井台边搁着一只空木桶，井绳松松地垂进黑里。\n\n母亲在前头喊：打满一桶就回来，别往井里看。",
        "sceneTitle": "后院老井",
        "sceneId": "ch08_backyard_well",
        "vibration": [
            30,
            60,
            30
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch08_well.webp?v=1ecead40",
        "sceneImage": "img/night/bg/ch08_well.webp?v=1ecead40",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node8x_hall",
        "closeText": "回祠堂",
        "sceneHint": "先理井绳，挂上水桶，再摇辘轳打水。全程别低头。",
        "hotspots": [
            {
                "id": "well_rope",
                "label": "井绳",
                "x": 60,
                "y": 30,
                "w": 14,
                "h": 28,
                "once": true,
                "setFlags": {
                    "well_rope_ready": true
                },
                "toast": "你把缠死的井绳一圈圈理顺。",
                "closeup": true,
                "closeupTitle": "理顺的井绳",
                "closeupText": "井绳被水泡得发胀，每隔一段打着一个死结。\n\n你数到第七个结时，绳子自己抖了一下，像下面有人攥住了它。",
                "closeupImage": "img/night/closeup/well_rope.webp?v=5a23b00d"
            },
            {
                "id": "wood_bucket",
                "label": "木桶",
                "x": 20,
                "y": 55,
                "w": 18,
                "h": 20,
                "once": true,
                "requireFlag": "well_rope_ready",
                "lockedText": "井绳还乱成一团，先把绳子理顺再挂桶。",
                "setFlags": {
                    "bucket_hung": true
                },
                "closeup": true,
                "closeupTitle": "挂好的木桶",
                "closeupText": "木桶内壁结着一圈干掉的暗红，像很多年前装过别的东西。\n\n你把它挂上井绳。桶在井口轻轻打转，响得像新娘腕上的镯子。",
                "closeupImage": "img/night/closeup/wood_bucket.webp?v=159a3783"
            },
            {
                "id": "windlass_draw",
                "label": "辘轳",
                "x": 42,
                "y": 40,
                "w": 18,
                "h": 22,
                "once": true,
                "visibleWhenFlags": [
                    "bucket_hung"
                ],
                "item": "veil",
                "setFlags": {
                    "water_drawn": true
                },
                "toast": "桶升上来，水里泡着一块叠好的红绸。",
                "closeup": true,
                "closeupTitle": "打上来的喜水",
                "closeupText": "你死盯着自己的鞋尖摇辘轳，没敢抬眼。桶沉甸甸地升上来。\n\n水面上浮着一块叠得整整齐齐的红绸。是一方红盖头，边角还在滴水。\n\n针脚是母亲的。她给你缝过的每一颗扣子，都是这么收的线。",
                "closeupImage": "img/night/closeup/windlass_draw.webp?v=db3fe36b"
            },
            {
                "id": "well_bottom_danger",
                "label": "井口",
                "x": 38,
                "y": 62,
                "w": 26,
                "h": 16,
                "deathNode": "node8x_dead_well",
                "closeup": true,
                "closeupTitle": "井底",
                "closeupText": "你忍不住探头往井里望了一眼。\n\n水面下不是石壁，是一张脸。肿胀发白，泡得没了五官，却分明在朝你笑。它穿着红嫁衣，正慢慢往上浮。",
                "closeupImage": "img/night/closeup/closeup_well_bottom.webp?v=53a7aa1e"
            },
            {
                "id": "well_exit",
                "label": "回祠堂",
                "x": 78,
                "y": 22,
                "w": 18,
                "h": 30,
                "visibleWhenFlags": [
                    "water_drawn"
                ],
                "nextNode": "node8x_veil",
                "toast": "你拎着喜水和红盖头回祠堂。井里的水，又平了。"
            }
        ]
    },

    "node8x_dead_well": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "后院老井",
        "time": "04:22",
        "text": "你到底还是往井里看了。\n\n水底那张泡白的脸越浮越快，红嫁衣在黑水里散开，像血。她伸出手，从井里抓住了你探下来的脸。\n\n手很轻，却把你整个人往下拽。井口很小，你却一寸寸滑了进去，骨头咔咔地折叠。\n\n最后入水的，是你睁着的眼睛。井面合上，又泡着一轮惨白的月亮。",
        "vibration": [
            300,
            200,
            300,
            200
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/node8x_dead_well.webp?v=c2e31120",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "沉井",
        "deathDesc": "别往水里看。井底有人等了很久，等你低头。"
    },

    "node8x_veil": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "喜位",
        "time": "04:23",
        "text": "母亲把你按进左边那把太师椅。\n\n右边新娘的影子，正一寸一寸朝你这边歪过来。\n\n供桌上不知什么时候立着一面老镜子。镜面裂成蛛网，正对着你的椅子。\n\n母亲在你背后说：“盖头呢？没盖头，这拜不成。”\n\n她的声音有一点抖。像在拖。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 1,
        "sceneImage": "img/night/bg/ch05_shrine.webp?v=6f0c3312",
        "bgImage": "img/night/bg/ch05_shrine.webp?v=6f0c3312",
        "hideCharacter": true,
        "exploreScene": true,
        "sceneId": "node8x_veil",
        "sceneTitle": "喜位",
        "returnNode": "node8x_hall",
        "closeText": "退出场景",
        "sceneHint": "别看那面镜子。能遮新娘脸的东西，也遮得住它。",
        "hotspots": [
            {
                "id": "broken_mirror",
                "label": "供桌上的破镜",
                "x": 26,
                "y": 44,
                "w": 11,
                "h": 20,
                "once": true,
                "requireItem": "veil",
                "lockedNext": "node8x_mirror",
                "consumeItem": "veil",
                "setFlags": {
                    "mirror_veiled": true
                },
                "puzzle": "pz_veil_mirror",
                "nextNode": "node8x_mother",
                "closeup": true,
                "closeupTitle": "蒙住的镜子",
                "closeupText": "你抖开那块湿盖头，蒙在镜面上。\n\n盖头底下，镜子轻轻磕了一下供桌，像里面有谁眨了一下眼，然后闭上了。\n\n背后，母亲长长出了一口气。",
                "closeupImage": "img/night/closeup/mirror_veiled.webp?v=ff7352e3"
            },
            {
                "id": "mother_behind",
                "label": "背后的母亲",
                "x": 76,
                "y": 25,
                "w": 14,
                "h": 45,
                "hiddenWhenFlags": [
                    "water_drawn"
                ],
                "nextNode": "node8x_well_explore",
                "toast": "她推着你往后院去：“先打喜水，再盖盖头。规矩不能乱。”"
            },
            {
                "id": "submit",
                "label": "闭上眼，等她来盖",
                "x": 44,
                "y": 58,
                "w": 13,
                "h": 22,
                "nextNode": "node_endB"
            }
        ]
    },

    "node8x_mirror": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "破镜",
        "time": "04:24",
        "text": "你的眼角瞟向那面裂镜。\n\n每一块碎片里都映着不同的东西。\n\n正中那块映出你自己。可你背后，紧贴着一个本不该在那儿的人。红嫁衣，红盖头，下巴抵在你肩窝里，盖头底下没有脸，只有湿漉漉的黑。\n\n她的手从背后绕过来，替你理喜服的领口。一下，又一下，理得很仔细。是新媳妇的手势。\n\n你没有回头。镜子里，她还在。",
        "vibration": [
            150,
            300,
            150,
            300
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/char/mirror_player.webp?v=68f46387",
        "hideCharacter": true,
        "choices": [
            {
                "text": "低下头，盯着自己的鞋尖",
                "next": "node8x_veil"
            },
            {
                "text": "抓起破镜，砸向新娘",
                "next": "node8x_dead_mirror"
            }
        ]
    },

    "node8x_dead_mirror": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "破镜",
        "time": "04:24",
        "text": "你抓起镜子，砸向新娘。\n\n镜子在半空碎成一阵冷光。每一片碎镜里都有一个红嫁衣的她。一百个她同时转头，看向一个砸镜子的你。\n\n镜子照过的东西，就被请了出来。\n\n她们从碎片里一齐迈出，红袖把你裹住。你最后看见的，是无数片碎镜里，自己已经蒙上了红盖头，正朝镜外的你温温地笑。",
        "vibration": [
            400,
            200,
            400
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/death_mirror_shards.webp?v=acaa6878",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "碎镜",
        "deathDesc": "镜面也算水。照出来的，砸不碎，只会被放出来。"
    },

    "node8x_mother": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "喜位",
        "time": "04:25",
        "text": "“娘。”\n\n她的手停在半空。过了很久，她自己掀开了头上那块红。\n\n底下没有脸。是一层湿透的纸浆，一道一道全是指甲抠出的沟。抠得最深的，是眼睛那两处。\n\n“想看看你，”她说，“抠了三年，没抠开。”\n\n“纸条是娘早就写好，托你爷爷压在供桌上的。昨儿他一走，娘赶紧给你发了短信。按下去那会儿，手就不听使唤了。”\n\n她低下头。像你小时候考砸了，她不知道该先骂你，还是先给你盛饭。\n\n“你爹走那年才三十出头。就在这堂屋，梁上。头天夜里，他还坐末班车回来，跟娘说饿。”\n\n“后来轮到你了。娘听人说，成了家的男人，她就不要了。”\n\n“那我爹就没成家？”\n\n她拿指头把衣摆上的一道旧折子捋平了。松手，又折回去。\n\n“你爹走的时候，你都五岁了。”她说，“可那阵子，谁肯再教娘个法子，娘都信。”\n\n你记起三年前那个周四。你刚下夜班，卷帘门一拉开，门口站着个姑娘，旁边是她爹妈。三个人手里各提着一袋水果。\n\n你满手黑油。姑娘一看你的脸色，先跟你赔了个不是。她问你城里的眼科医院怎么走。你一直没弄明白，她问这个干什么。\n\n“我连人家叫什么都不知道。”你说。\n\n娘低着头。“是娘跟人家说，你点了头的。”\n\n供桌上的破镜磕了一下。她伸手按住，纸做的指头折了一截。\n\n“后来你不接电话，娘就自己来了。想替你把这笔账接过来。可她要的是新郎。”\n\n唢呐又响了一声。她的手忽然抬高，把一张纸人硬塞过来。纸人胸口两格。上一格是你的名字，下一格空着。\n\n她另一只手紧紧扣住那只手的手腕。\n\n“快选。她快醒了。”",
        "vibration": [
            200,
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/char/mother.webp?v=21015029",
        "sceneImage": "img/night/closeup/mother_paperface.webp?v=50b0668b",
        "speakerName": "娘",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "rewound_camera",
                "not": false,
                "at": 15,
                "text": "“爹说过，谁都不许替我点头。”\n\n她猛地抬起头。“那十秒钟，你看着了？”"
            }
        ],
        "choices": [
            {
                "text": "替她躺进喜位",
                "next": "node_endB"
            },
            {
                "text": "接过纸人，写下一个收短信的人",
                "next": "node_endG"
            },
            {
                "text": "握住她的手，这回不挣开",
                "next": "node8x_mother_free",
                "requireFlag": "mirror_veiled"
            }
        ]
    },

    "node8x_mother_free": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "喜位",
        "time": "04:26",
        "text": "她的手是纸，很轻。你握着，没有松。\n\n纸边割进掌心，有一点疼。你还是没有松。\n\n她低头看你们俩的手，看了很久。“傻娃，”她说，“疼娘做什么。”\n\n她没有抽回去。那根薄薄的食指，在你掌心慢慢写了一个“别”字。\n\n“今晚别回村。”她说，“娘打的是这几个字。”\n\n“那天吵架，”她忽然问，“你给娘打电话，原本想说什么？”\n\n原来她还记得。那天是你先拨过去的。她一接起来，就问你见没见着人。你们吵到最后，你把她拉黑了。\n\n唢呐停了。供桌上那面破镜，在盖头底下再没动过。",
        "bgImage": "img/night/char/mother.webp?v=21015029",
        "sceneImage": "img/night/closeup/hold_mother_hand.webp?v=6d046d4f",
        "speakerName": "娘",
        "hideCharacter": true,
        "setFlags": {
            "mother_freed": true
        },
        "condTexts": [
            {
                "flag": "read_rules",
                "not": false,
                "at": 5,
                "text": "她抽出那张纸条，翻到背面。“娃，看着。娘现在想把这三个字划掉。”\n\n指头抖得厉害。落下去，却把“别回头”描得更深了一遍。\n\n血写的那句“别信写纸的人”底下，慢慢洇出一道指纹。"
            },
            {
                "flag": "read_rules",
                "not": true,
                "at": 5,
                "text": "她在你袖子上划了三道。“娘叫你走的时候，信娘。娘叫你拿别人去换的时候，你把娘这只手摁住。”"
            },
            {
                "flag": "call_resisted",
                "not": false,
                "at": 5,
                "text": "“娘，那会儿你在门外喊我，我没敢应。”\n\n“喊你的那个，娘也听见了。”\n\n“那锅里的饭呢？”\n\n她把你的手握紧了点。“那句是娘说的。缺口碗底下那份没放葱。”"
            }
        ],
        "choices": [
            {
                "text": "牵着她，回老宅",
                "next": "node28"
            },
            {
                "text": "把三年前那通电话说完",
                "next": "node8x_phone"
            }
        ]
    },

    "node8x_phone": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "没说完的电话",
        "time": "04:27",
        "text": "“铺子里肯留我了。管住，一个月三千六。”\n\n娘没出声。你又说了一遍，才发觉她在掰着指头算。\n\n“那会儿你一个月房钱得花八百。”\n\n“嗯。想告诉你，往后不用再给我寄钱了。”\n\n她点点头。隔了好一会儿，才说了声“好”。\n\n你原先以为，这话搁了三年，早就不值当说了。\n\n“那个姑娘，娘后来去她家赔过不是了。她也让家里骗了，说是去城里给她爹看眼睛。”\n\n她在你袖口上摸到一截线头，像从前一样想咬断。低下头，才想起自己没有嘴。\n\n你替她把线头掐了。\n\n“还差你。”她说，“娘不该替你答应。”",
        "bgImage": "img/night/closeup/hold_mother_hand.webp?v=6d046d4f",
        "speakerName": "娘",
        "hideCharacter": true,
        "choices": [
            {
                "text": "告诉她，那天我真的很生气",
                "next": "node28",
                "setFlags": {
                    "told_mother_hurt": true
                }
            },
            {
                "text": "问她，后来还有没有给我寄钱",
                "next": "node28",
                "setFlags": {
                    "asked_mother_money": true
                }
            }
        ]
    },

    "node9x_yinyang_road": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "阴阳路",
        "time": "04:20",
        "text": "你没往老宅跑，顺着那段唢呐声拐上了岔路。\n\n路两旁的野草齐到腰高，草尖上挂着一串串黄裱纸。天上那轮月亮是红的，像泡在水里太久的蛋黄，把整条路照成了暗红色。\n\n远处来了一支送亲的队伍。打头的两个纸扎童男童女，抬着一顶红轿，后面跟着一长串低着头的人。\n\n唢呐越吹越近。你数了数抬轿的人。八个，可只有七双脚沾着地。",
        "vibration": [
            60,
            120,
            60
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch08_yinyang_road.webp?v=989d9ab3",
        "hideCharacter": true,
        "choices": [
            {
                "text": "别回头，贴着草丛让队伍先过去",
                "next": "node9x_grave_explore"
            },
            {
                "text": "低头混进送亲的队伍里",
                "next": "node9x_join_procession"
            }
        ]
    },

    "node9x_join_procession": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "送亲队伍",
        "time": "04:21",
        "text": "你学着旁人的样子低下头，混进了送亲的队伍。\n\n没人抬头看你。可你越走越觉得不对。前后的人都没有影子，脚步声却整齐得像一个人在走。\n\n红轿的帘子被风掀开一条缝。轿里没有新娘，只有一件空荡荡的红嫁衣，正缓缓抬起袖子，朝你招手。\n\n抬轿的纸人忽然停下，齐声开口：\"新郎到了。换班吧。\"它们把轿杠往你肩上压。",
        "vibration": [
            120,
            200,
            120
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch08_yinyang_road.webp?v=989d9ab3",
        "hideCharacter": true,
        "choices": [
            {
                "text": "接过轿杠，替这支队伍抬下去",
                "next": "node_endB"
            },
            {
                "text": "甩开轿杠，往乱葬岗的灯光跑",
                "next": "node9x_bus_trap"
            }
        ]
    },

    "node9x_grave_explore": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "乱葬岗·新坟",
        "time": "04:21",
        "text": "送亲队伍从你面前淌过去，谁也没看你。\n\n队伍走远后，你发现自己站在一片乱葬岗里。最近的一座是新坟，土还是湿的，坟头插着白幡，烧了一半的纸钱在红月底下泛着暗红。\n\n坟前立着一块小小的名牌。你不想看，可你的脚自己往那边挪。",
        "sceneTitle": "乱葬岗·新坟",
        "sceneId": "yinyang_graveyard",
        "vibration": [
            40,
            80,
            40
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch09_graveyard.webp?v=576f2b8c",
        "sceneImage": "img/night/bg/ch09_graveyard.webp?v=576f2b8c",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node9x_yinyang_road",
        "closeText": "退回岔路",
        "sceneHint": "坟头有名牌，有纸扎童子。远处有一团灯光，坟后有三条岔路。",
        "hotspots": [
            {
                "id": "grave_name_tag",
                "label": "坟头名牌",
                "x": 40,
                "y": 55,
                "w": 22,
                "h": 18,
                "once": true,
                "closeup": true,
                "closeupTitle": "坟头的名牌",
                "closeupText": "名牌上是你的全名。最后一个字刮得很深，和那块旧孝牌一模一样。\n\n墨还没干。\n\n纸钱堆里压着半碗供水，水面映着你背后那顶红轿。你别开了眼。",
                "closeupImage": "img/night/closeup/closeup_new_grave.webp?v=4ebb52b6"
            },
            {
                "id": "paper_children",
                "label": "纸扎童子",
                "x": 8,
                "y": 48,
                "w": 18,
                "h": 26,
                "setFlags": {
                    "heard_children": true
                },
                "closeup": true,
                "closeupTitle": "纸扎童男童女",
                "closeupText": "两个纸扎童子守在坟边。金童的牌子写着“引魂”，玉女的牌子写着“送嫁”。\n\n你一靠近，它们画着笑的脸齐齐转过来，嘴里漏出一句。“新人快上轿。”\n\n你走出几步，才听见后头一句极轻的争嘴。\n\n“你怎么又喊错了。阿姐让咱俩接的是个姑娘。”",
                "closeupImage": "img/night/closeup/paper_children.webp?v=a5b4deaf"
            },
            {
                "id": "far_bus_light",
                "label": "远处的灯光",
                "x": 74,
                "y": 20,
                "w": 18,
                "h": 16,
                "nextNode": "node9x_bus_trap",
                "closeup": true,
                "closeupTitle": "岔路尽头的灯",
                "closeupText": "乱葬岗另一头停着一辆亮着灯的大巴。车门开着，司机低着头，一动不动。\n\n车牌和你来时坐的那班一模一样。它不该还在这里。",
                "closeupImage": "img/night/closeup/far_bus_light.webp?v=fa53222d"
            },
            {
                "id": "crossroads",
                "label": "坟后的三岔路",
                "x": 62,
                "y": 46,
                "w": 30,
                "h": 18,
                "requireItem": "puppet",
                "lockedText": "三条路一样宽，一样的黄土，一样挂着黄纸。你没有东西能替你认路。",
                "nextNode": "node9x_crossroads"
            }
        ]
    },

    "node9x_crossroads": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "三岔口",
        "time": "04:23",
        "text": "乱葬岗后头，路分成了三岔。\n\n三条路一样宽，一样的黄土，草尖上挂着一样的黄裱纸。\n\n背包里，纸偶又在拧动。\n\n红线贴着手腕，一下一下往岔口拽。",
        "bgImage": "img/night/bg/ch09_crossroads.webp?v=812b9890",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "heard_children",
                "not": false,
                "at": 4,
                "text": "你把纸偶转过来。两只纸耳朵里各塞了一点棉花。你一取下来，纸童的声音就从里头钻了出来。\n\n“哥，往哪儿走？”\n\n“跟着它。阿姐说过，她认得回家的路。”"
            }
        ],
        "puzzle": "pz_puppet_road"
    },

    "node9x_bus_trap": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "末班车",
        "time": "04:25",
        "text": "你跌跌撞撞冲向那辆亮着灯的末班车。\n\n车门是开的。台阶上落了一层湿纸钱。司机低着头，帽檐压得很低，看不见脸。\n\n你刚踏上一只脚，司机仍低着头，喉咙里却爬出一个女人的声音。又软又慢，一个字一个字，念出了你的全名。\n\n\"……到站了。上车吧。\"\n\n它在等你应一声。",
        "vibration": [
            150,
            300,
            150
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch09_bus_trap.webp?v=aaaffbd5",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "heard_driver_knock",
                "not": false,
                "at": 5,
                "text": "你在门框上敲了一下。\n\n司机也敲了一下。一下都不多。它只会跟着你学。"
            }
        ],
        "choices": [
            {
                "text": "答应一声“我在”，上车回城",
                "next": "node9x_dead_bus"
            },
            {
                "text": "咬住舌头不出声，转身硬闯进黑夜",
                "next": "node_endA"
            }
        ]
    },

    "node9x_dead_bus": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "末班车",
        "time": "04:26",
        "text": "车门在你身后合上。\n\n司机终于抬起头。帽檐底下是一张没有五官的白纸脸。\n\n车开了。乱葬岗飞快地往后退，红月亮缩成一盏长明灯，挂在车窗外头。\n\n你想下车。每一站的站牌上，写的都是你的名字。\n\n天亮后，村里人说末班车上少了一个乘客。最后一排的座位上只留着一双布鞋，还带着体温。",
        "vibration": [
            200,
            400,
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "bgImage": "img/night/bg/ch09_graveyard.webp?v=576f2b8c",
        "deathCG": "img/night/death/node9x_dead_bus.webp?v=85823936",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "失踪",
        "deathDesc": "阴阳路上，应一声，走错一步，都一样。这趟车再也不到站。"
    },

    "node_endB": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "祠堂",
        "time": "04:30",
        "text": "有人把红盖头盖在你头上。\n\n唢呐从很远的地方吹过来，又像是从你胸腔里响起来的。\n\n盖头掀开的时候，你坐在祠堂正中。身上是一套簇新的喜服，手腕上缠着红绳。红绳那头，系着右边那把太师椅。\n\n椅子上的人没有动。\n\n门外来了新的脚步声。那个人和你一样，以为自己只是回村奔丧。\n\n你想喊他别进来。可你张不开嘴。\n\n坐在喜位上的新郎，是不说话的。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 1,
        "fearScore": 78,
        "endingCG": "img/night/ending/ending_b_replace.webp?v=3c455762",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "B",
        "endingName": "替身",
        "condTexts": [
            {
                "flag": "mother_freed",
                "not": false,
                "at": 7,
                "text": "门槛外，娘一遍遍说“不算，他没点头”。她说到嗓子哑了，还伸出手来，想替你把头抬起来。"
            },
            {
                "flag": "kept_cobbler_word",
                "not": false,
                "at": 7,
                "text": "一双纸脚停在你跟前。二伯拿鞋样比了比，又拿开了。\n\n“这双怎么也不合脚了。”"
            }
        ]
    },

    "node_endG": {
        "chapter": "第八章：冥婚大典",
        "sceneName": "回城的车",
        "time": "05:40",
        "text": "你接过纸人。\n\n纸人的脸是空的。你用手指捂住自己那一格。底下空着的那一格，比手指宽一点。\n\n你不知道该写谁。口袋里的手机亮了一下。\n\n是一条正在发送的短信。收件人只有个号码，末四位，零四一七。\n\n“爷爷走了，今晚别回村。”\n\n光标退了三格。那个“别”字被一点点挤开，挤进来两个字。“务必”。\n\n你没有拦。\n\n你把那个号码，一笔一笔，写进纸人的胸口。\n\n纸人烧起来。火是红的。一个“囍”字卷起来，裂成两半，各自飘走了。\n\n你活下来了。\n\n天亮以后，你坐上回城的头班车。车上只有你一个人。你在最后一排坐下，坐垫被你捂得温温的。\n\n屏幕上跳出一行小字，“十年后送达”。你把手机扣在膝上。\n\n爷爷当年，大概也是这么坐着，看着窗外，一路没回头。",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 1,
        "fearScore": 85,
        "endingCG": "img/night/ending/ending_g_hidden.webp?v=a5f08a8f",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "G",
        "endingName": "替罪羔羊",
        "condTexts": [
            {
                "flag": "coffin_closed",
                "not": false,
                "at": 4,
                "text": "你想起纸花梗上的那个活扣，印错的那张学徒登记表。手指碰上“取消”，停了很久。"
            },
            {
                "flag": "kept_cobbler_word",
                "not": false,
                "at": 12,
                "text": "你答应过二伯的事，你一直记得。只有那个手机号码，你再也没敢看第二遍。"
            },
            {
                "flag": "saved_villager",
                "not": false,
                "at": 12,
                "text": "十年以后，你在修车铺带出来的头一个徒弟来辞行。他说村里走了个老人，非要他今晚回去。\n\n他把手机递给你看。你盯着屏幕，手指还记得那把钥匙拧了几下。"
            }
        ]
    },

    "node28": {
        "chapter": "第九章：真相",
        "sceneName": "老宅堂屋",
        "time": "04:30",
        "text": "老宅的门敞着。\n\n堂屋里，长明灯又亮着。棺盖斜插在供桌脚下，没人扶起来。\n\n她坐在棺材边梳头。木梳一下一下从盖头底下穿过去，梳不到头发，只梳出水。\n\n“你跑了一圈，又回到这里。”她没有回头，“这屋子里头，路是不是多得很？”\n\n她把梳子搁在棺沿上。“要么，你替我躺进去。要么，你找到那个真正该躺在这里的人。”",
        "vibration": [
            100,
            200,
            100
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/char/bride_paper.webp?v=c04acf6a",
        "speakerName": "纸新娘",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "told_mother_hurt",
                "not": false,
                "at": 0,
                "text": "“娘知道。你骂两句也成。”\n\n“我骂了。挂了电话才骂的。”\n\n她的肩膀抖了两下。走到老宅门口，你才听出来，她在笑。"
            },
            {
                "flag": "asked_mother_money",
                "not": false,
                "at": 0,
                "text": "“寄过一回。退回来了。”\n\n“我搬到铺子里住了。”\n\n“怪不得。”她说，“那八百块钱，娘来来回回数了好几遍。怕是少装了一张，人家不肯收。”"
            },
            {
                "flag": "heard_children",
                "not": false,
                "at": 4,
                "text": "你衣袋里的纸偶忽然一沉。她回手捧住，替它把脖子上的红线松了一扣。\n\n“阿姐年年给我扎一双小的。一个爱抢话，一个总喊错人，十回倒有九回接了个新郎回来。”"
            },
            {
                "flag": "vat_seen",
                "not": false,
                "at": 4,
                "text": "“灶屋那口缸里，怎么写一遍，又抹一遍？”\n\n“我也想出去。”梳齿磕在棺沿上。“写完最后一笔，你就得留下。我有好几回，只差那么一下。”"
            },
            {
                "flag": "mother_freed",
                "not": false,
                "at": 5,
                "text": "母亲的纸手还在你手里。她站在门槛外头，没有进来。\n\n她替你把衣领翻好。“娘陪你到天亮。”\n\n你把另一只手伸给她。她退了一步，隔着门槛，冲你摇摇头。"
            }
        ],
        "choices": [
            {
                "text": "问她，谁才是真正该躺在这里的人",
                "next": "node29"
            },
            {
                "text": "问她，为什么给两个纸人点眼睛",
                "next": "node9x_eyes"
            },
            {
                "text": "说你愿意替她",
                "next": "node_endB"
            },
            {
                "text": "冲向棺材",
                "next": "node_dead11"
            }
        ]
    },

    "node9x_eyes": {
        "chapter": "第九章：真相",
        "sceneName": "左眼角",
        "time": "04:31",
        "text": "“第三个和第八个。”你说，“眼角那颗痣，你给它们都点了。”\n\n“点歪了一个。”她说，“坐在这儿，手只伸得到那么远。”\n\n“它们要挖我的眼睛。”\n\n她把梳子握紧了。良久，才开口。\n\n“头几年，我还指望有人替我。头一个纸人睁开眼，我就让它守着门。谁进来，谁留下。”\n\n“后来呢？”\n\n“后来有一天，它看见一个老婆婆，拄着拐，走两步歇一步。还在门口说，别让阿禾知道我老成这个样子。”\n\n“我认出来了。那是我阿姐。”\n\n“我连夜又点了一个，专盯着头一个。你爷爷画了张图，叫我塞进它袖筒里。谁要是能摸到图，就还有路走。”\n\n她把手背按在左眼角上，蹭了好几下。\n\n“你擦掉它俩那会儿，我闭上眼，怎么也想不起阿姐年轻时候的脸了。”",
        "bgImage": "img/night/char/bride_paper.webp?v=c04acf6a",
        "speakerName": "纸新娘",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把梳子递还给她，问那口棺材原本该谁躺",
                "next": "node29",
                "setFlags": {
                    "heard_sisters": true
                }
            }
        ]
    },

    "node_dead11": {
        "chapter": "第九章：真相",
        "sceneName": "黑漆棺",
        "time": "04:31",
        "text": "你扑向棺材。她没有拦你，只侧过身，像主人家让客。\n\n你一脚踩空，跌了进去。\n\n棺里出奇地软。褥子是暖的，浮着新棉花晒过太阳的味道，底下压着一丝化不开的甜腐。\n\n盖子合上了。\n\n你听见她站起来。嫁衣上的金线一根一根绷紧，压襟的铜钱叮、叮地磕。她跨过门槛，鞋底滴着水，一步，一步，走远了。\n\n她没有回头。\n\n门外有人在用你的声音，喊一个女人的名字。喊得很亲。",
        "vibration": [
            200,
            400,
            200
        ],
        "signal": 0,
        "battery": 0,
        "deathCG": "img/night/death/node_dead11.webp?v=4b99864e",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "替嫁",
        "deathDesc": "有人进去，才能有人出来。她等这一下，等了七十年。"
    },

    "node29": {
        "chapter": "第九章：真相",
        "sceneName": "老宅堂屋",
        "time": "04:32",
        "text": "“你爷爷。”\n\n她把木梳翻过来，拿梳背在膝上敲了一下。\n\n“那年七月十五，他被按在我旁边。比我大四岁，吓得牙直打架。倒是我劝了他半宿。”\n\n“他说他还想活。想看儿子娶亲，看孙子出世。问我，能不能让他先出去。”\n\n“我说，出去吧。替我给阿姐捎句话。”\n\n你等她说下去。她朝门外偏了偏头。\n\n“我阿姐嫁得也不远。过座桥就到了。”\n\n屋里只剩木梳磕在膝上的声音。\n\n“他活到了九十二。没过那座桥。倒把这口棺材留给了你爹。你爹走的那夜，棺底就刻上了你的名字。”\n\n“轮到你了。你还想让谁替？”",
        "vibration": [
            200,
            100,
            200,
            100,
            200
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/char/bride_paper.webp?v=c04acf6a",
        "speakerName": "纸新娘",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "heard_sisters",
                "not": false,
                "at": 9,
                "text": "“她后来又来过好几趟。最后一回，递进来一方帕子。上头的花还是我绣的，旧得拿不住了。”"
            },
            {
                "flag": "saved_villager",
                "not": false,
                "at": 10,
                "text": "“灵棚里头那个呢？”你问。\n\n她拿梳背在地上划了一道。“你把锁一扣，那边就没他的名字了。听。”\n\n很远的地方，有人睡熟了，打了个小小的呼噜。她也低下头听了一会儿。"
            },
            {
                "flag": "saw_false_date",
                "not": false,
                "at": 10,
                "text": "“那张丙子年生的八字是谁的？”\n\n“我不知道。”她说，“那张纸上盖过好多回名字。到你们家，连纸都舍不得换一张。”"
            }
        ],
        "choices": [
            {
                "text": "拿出那方少了一朵莲花的喜帕",
                "next": "node9x_stitch",
                "hideFlag": "returned_silk",
                "requireFlag": "read_xiuhe_letter"
            },
            {
                "text": "闭上眼，想起爷爷临终前攥着你的手",
                "next": "node29b",
                "hideFlag": "heard_bridge"
            },
            {
                "text": "先别急着开口，在堂屋布一座回魂法坛",
                "next": "node10x_ritual_prep"
            },
            {
                "text": "法坛已经布好了，回到坛前跪定",
                "next": "node10x_altar",
                "requireFlag": "altar_ready"
            }
        ]
    },

    "node9x_stitch": {
        "chapter": "第九章：真相",
        "sceneName": "那朵拆掉的莲花",
        "time": "04:33",
        "text": "你把喜帕摊在膝上，指了指空出来的那块。“我觉着够了。”\n\n木梳停了。“什么够了？”\n\n“够它扎个猛子。”\n\n她一下笑出了声。梳子滑到地上，她也没去捡。\n\n“你也看成鸭子了？”\n\n“那是只鸳鸯。画丑了。阿姐说，单看尾巴，倒像她家灶上的鸡毛掸子。”\n\n“信都寄出去了，怎么还在这儿？”\n\n“阿姐不识字，得请桥头的先生念。听完了，下回赶集，她还把信带回来，叫我再念一遍。”\n\n“她说我念得好笑些。”\n\n“那三个小孔呢？”\n\n“她扎的。当铺子伙计的面，伸三根指头，说我一朵花得收三分钱。少一分，她就拽着我往外走。”\n\n绣禾把三根手指头举给你看。“其实就她一个人敢要三分。我一出门就腿软。”\n\n她用指甲顺着那一圈针眼慢慢刮过去。\n\n“你让爷爷捎的什么话？”\n\n“那把小剪子，在我枕头套里。叫她拆的时候当心手。”",
        "bgImage": "img/night/char/bride_paper.webp?v=c04acf6a",
        "speakerName": "绣禾",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把帕子还给她，去布回魂坛",
                "next": "node10x_ritual_prep",
                "setFlags": {
                    "returned_silk": true
                }
            },
            {
                "text": "把帕子还给她，想起爷爷临终那晚",
                "next": "node29b",
                "hideFlag": "heard_bridge",
                "setFlags": {
                    "returned_silk": true
                }
            }
        ]
    },

    "node29b": {
        "chapter": "第九章：真相",
        "sceneName": "回忆",
        "time": "04:33",
        "text": "你闭上眼。\n\n爷爷临终那晚，攥着你的手，翻来覆去问一句话。\n\n“桥还在不在？”\n\n你当他烧糊涂了，说在，去年还修过。\n\n“我走到过桥中间。”他忽然说。\n\n“她姐姐在对岸洗床单，问我，莫家的喜事办得热闹不。我一张嘴，牙就打架。怕她再问一句，她妹妹夜里跟我说了什么。”\n\n“我掉头跑了。后来去镇上，宁肯多走六里地。”\n\n你问他：“爹那天回来的时候，你也跑了？”\n\n他松了手。你在床边坐了很久，以为他睡着了。\n\n“我还给他盛了碗饭，筷子都给他摆好了。”\n\n他翻过手来，指甲缝里还嵌着一小片黄纸。\n\n“这三年，你娘的手，时好时坏。她说，万一哪天连她自己也分不清了呢？”\n\n“我说我给娃留个记号。拿四根指头往纸背上抹了几个字。抹到最后一个，纸也开始往我手上长。”\n\n爷爷缩了缩手。“我老说等你大了就让你自己挑。你都长到二十五了，我还觉着你小。”\n\n那只手摸过来，落在你小时候烫伤的地方。四根指头，轻轻拢住。\n\n“那天晚上，”你问，“是你坐在床边给我吹手吧？”\n\n他没应。你手背上有一小块地方慢慢凉了。",
        "vibration": [
            120,
            200,
            120
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/char/grandpa_normal.webp?v=3d89198b",
        "speakerName": "爷爷",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "rewound_camera",
                "not": false,
                "at": 13,
                "text": "你想起监控里爹说的那句话。那天爷爷在病床上，明明也提过二十年。你当时没听懂。\n\n“你爹拿他自己换你二十年。还要我作保，二十年后，让你自个儿选。”"
            },
            {
                "flag": "coffin_closed",
                "not": false,
                "at": 13,
                "text": "你忽然认出花梗上那个活扣。爷爷最后一次扎它，手是怎么抖的，你亲眼见过。\n\n那天他扎完了才肯交代。“二伯家那孩子，岁数正好。”\n\n“我还特意挑了个爹妈都在的。想着，好歹有人替他收拾。”"
            }
        ],
        "choices": [
            {
                "text": "睁开眼，回到她面前",
                "next": "node29",
                "setFlags": {
                    "heard_bridge": true
                }
            },
            {
                "text": "睁开眼，去布回魂坛",
                "next": "node10x_ritual_prep",
                "setFlags": {
                    "heard_bridge": true
                }
            }
        ]
    },

    "node10x_ritual_prep": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:35",
        "text": "你没有急着开口。\n\n念名字之前，得先把回魂的坛布好。爷爷做了一辈子白事，这一套你从小看到大。\n\n小棺摆在坛心。香点三炷。族谱对准她。\n\n长明灯的光只照到坛中央一小圈。圈外，红嫁衣在黑里轻轻晃。你低着头，一样一样摆，谁也没看谁。",
        "sceneTitle": "回魂法坛",
        "sceneId": "soul_return_altar",
        "vibration": [
            40,
            80,
            40
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "sceneImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "hideCharacter": true,
        "exploreScene": true,
        "returnNode": "node29",
        "closeText": "退回女鬼面前",
        "sceneHint": "小棺摆坛心，骨符压小棺，三炷香要齐，族谱对准她。背包里选中道具后直接点场景。",
        "hotspots": [
            {
                "id": "altar_center",
                "label": "坛心",
                "x": 40,
                "y": 72,
                "w": 13,
                "h": 8,
                "once": true,
                "requireItem": "mini_coffin",
                "lockedText": "坛心空着一块，大小正好放下一口巴掌长的小棺。你手里没有。",
                "consumeItem": "mini_coffin",
                "setFlags": {
                    "coffin_placed": true
                },
                "closeup": true,
                "closeupTitle": "坛心的小棺",
                "closeupText": "你把写着你名字的小棺摆上坛心。\n\n棺里轻轻撞了一下，像在认地方。",
                "closeupImage": "img/night/item/mini_coffin.webp?v=b707f3a7"
            },
            {
                "id": "place_bone_charm",
                "label": "骨符与小棺",
                "x": 40,
                "y": 72,
                "w": 13,
                "h": 8,
                "once": true,
                "visibleWhenFlags": [
                    "coffin_placed"
                ],
                "requireItem": "bone_amulet",
                "lockedText": "小棺在坛心轻轻撞。空手按下去，只会被它含住。",
                "consumeItem": "bone_amulet",
                "setFlags": {
                    "charm_placed": true
                },
                "toast": "骨符压上小棺，撞动慢慢停了。",
                "closeup": true,
                "closeupTitle": "骨符压棺",
                "closeupText": "骨符压在写着你名字的小棺上。那个“替”字一点点吃进暗红。\n\n纸棺里的撞动慢下来，像被哄睡了。你听见极轻的一声：有人在棺里，跟着你的呼吸数数。",
                "closeupImage": "img/night/closeup/place_bone_charm.webp?v=d2dcdf89"
            },
            {
                "id": "incense_three",
                "label": "三炷香",
                "x": 46,
                "y": 52,
                "w": 8,
                "h": 19,
                "hiddenWhenFlags": [
                    "incense_set"
                ],
                "puzzle": "pz_incense",
                "closeup": true,
                "closeupTitle": "三炷香",
                "closeupText": "坛前插着三炷新香，长短不齐。\n\n你伸手去扶。香在你指缝里轻轻一沉，像有人从另一头往下按。",
                "closeupImage": "img/night/closeup/incense_three.webp?v=3119afde"
            },
            {
                "id": "genealogy_page",
                "label": "族谱缺页",
                "x": 29,
                "y": 72,
                "w": 10,
                "h": 8,
                "hiddenWhenFlags": [
                    "name_matched"
                ],
                "requireItem": "genealogy",
                "requireFlag": "knows_bride_name",
                "lockedText": "坛上空着一个对名字的位置。你手里没有她的那一页，连该对谁都不知道。",
                "puzzle": "pz_bazi",
                "closeup": true,
                "closeupTitle": "四张八字",
                "closeupText": "你把族谱摊在坛上，翻到血写的那一页。\n\n坛边压着四张红纸条，各写一行八字。墨都是新的。",
                "closeupImage": "img/night/closeup/closeup_genealogy_missing_page.webp?v=9428329d"
            },
            {
                "id": "pick_blood_jade",
                "label": "坛角血玉",
                "x": 62,
                "y": 72,
                "w": 9,
                "h": 8,
                "once": true,
                "item": "blood_jade",
                "toast": "你拾起坛角那块血玉。它在你掌心里忽明忽暗。",
                "closeup": true,
                "closeupTitle": "忽明忽暗的血玉",
                "closeupText": "血玉冰凉，里面的红一下一下地涨，像有人在玉里呼吸。\n\n它亮，就是她近了。它暗，就是她退了。",
                "closeupImage": "img/night/item/item_blood_jade.webp?v=c9a75625"
            },
            {
                "id": "pick_bell",
                "label": "供桌铜铃",
                "x": 30,
                "y": 62,
                "w": 9,
                "h": 9,
                "once": true,
                "item": "bell",
                "toast": "你拿起供桌边那只旧铜铃。它没动，自己响了一声。",
                "closeup": true,
                "closeupTitle": "自己响的铜铃",
                "closeupText": "铜铃旧得发黑，铃舌上缠着一圈头发。你没摇，它自己轻轻响了一声。\n\n铃声落下的地方，黑里很多张纸脸同时转过来，像在等一个新的、握铃的人。",
                "closeupImage": "img/night/item/item_bell.webp?v=7cf211b0"
            },
            {
                "id": "altar_water_bowl",
                "label": "坛前水碗",
                "x": 1,
                "y": 78,
                "w": 11,
                "h": 14,
                "closeup": true,
                "closeupTitle": "坛前那碗水",
                "closeupText": "坛前供着一碗清水。照理该映出你低头的脸。\n\n水面只映出红嫁衣的下摆，和一双没有脚的鞋。你移开了眼。",
                "closeupImage": "img/night/closeup/altar_water_bowl.webp?v=d7d003d3"
            },
            {
                "id": "kneel",
                "label": "在坛前跪定",
                "x": 38,
                "y": 86,
                "w": 24,
                "h": 12,
                "visibleWhenFlags": [
                    "incense_set"
                ],
                "setFlags": {
                    "altar_ready": true
                },
                "nextNode": "node10x_altar",
                "toast": "香齐了。你在坛前跪定。"
            }
        ]
    },

    "node10x_altar": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:40",
        "text": "你在坛前跪好。三炷香一样高，烟笔直往上，到你头顶，齐齐朝身后斜过去。\n\n坛对面那把椅子空着。她不在前头。\n\n烟斜向哪儿，她就在哪儿。\n\n长明灯一下一下地跳，像在替谁数着时辰。",
        "vibration": [
            60,
            120,
            60
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "preparedImage": "img/night/bg/ch10_altar_ready.webp?v=d4eba968",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "saw_hall_recording",
                "not": false,
                "at": 4,
                "text": "你跪的地方，正好能看见那只衣钩。原来从这里往上看，爹最后看见的，也就是这么大一间屋。"
            }
        ],
        "choices": [
            {
                "text": "念出她的名字",
                "next": "node10x_recite",
                "requireFlag": "name_matched"
            },
            {
                "text": "拿起骨符，在黄纸上写下自己的名字",
                "next": "node_endD",
                "requireFlag": "charm_placed"
            },
            {
                "text": "握紧那只铜铃",
                "next": "node10x_bell",
                "requireItem": "bell"
            },
            {
                "text": "先退开，回到她面前",
                "next": "node29"
            }
        ]
    },

    "node10x_recite": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:42",
        "text": "你张开嘴。\n\n第一个音出来，红烛矮了一截。香烟不再往你背后斜，齐齐转了个向，朝你嘴边聚过来，像急着把这个名字接过去。\n\n背后传来一声很轻的抽气。\n\n长明灯缩成一粒豆。再念下去，就收不回了。",
        "vibration": [
            50,
            100,
            50
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "preparedImage": "img/night/bg/ch10_altar_ready.webp?v=d4eba968",
        "hideCharacter": true,
        "choices": [
            {
                "text": "一个音都不漏，念下去",
                "next": "node10x_turn"
            },
            {
                "text": "低头看掌心的血玉",
                "next": "node10x_jade",
                "requireItem": "blood_jade"
            },
            {
                "text": "名字卡在喉咙里，先咽回去",
                "next": "node10x_altar"
            }
        ]
    },

    "node10x_jade": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:43",
        "text": "你低头看血玉。\n\n玉里的红涨到最满，亮得像一颗心。\n\n玉面光滑，映出你低着的脸。你脸后面还有一张，正慢慢凑近。盖头底下一片空白，离你的后颈只剩一寸。\n\n它越亮，她越近。现在，它亮到头了。",
        "vibration": [
            120,
            200,
            120
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "preparedImage": "img/night/bg/ch10_altar_ready.webp?v=d4eba968",
        "hideCharacter": true,
        "choices": [
            {
                "text": "移开眼，接着念",
                "next": "node10x_turn"
            },
            {
                "text": "盯着玉里那张脸",
                "next": "node_dead_bride"
            }
        ]
    },

    "node10x_bell": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:42",
        "text": "铜铃在你手里发凉。铃舌上缠着的头发，蹭着你的指缝。\n\n爷爷守灵的时候，手边也总搁着这么一只。你小时候问过，他说：铃响，门就归摇铃的人守。\n\n那时你只当是白事的规矩。\n\n黑里那些纸脸都转了过来，安安静静地等。等一个新的、握铃的人。\n\n背后也静了，像在让你自己选。",
        "vibration": [
            80,
            160,
            80
        ],
        "signal": 0,
        "battery": 1,
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "preparedImage": "img/night/bg/ch10_altar_ready.webp?v=d4eba968",
        "hideCharacter": true,
        "choices": [
            {
                "text": "摇响铜铃，接过这扇门",
                "next": "node_endG2",
                "requireItem": "bell"
            },
            {
                "text": "把铜铃轻轻放回供桌",
                "next": "node10x_altar"
            }
        ]
    },

    "node10x_turn": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:44",
        "text": "名字只剩最后一个音。\n\n你停住了。坛上三炷香烧得一样快，香灰积得一样长，谁也不肯先断。\n\n你想起爷爷捂住你嘴的那只手，想起你挣开的那只手，想起这屋里所有不肯回头的人。\n\n念完这个音，你得选。",
        "bgImage": "img/night/bg/ch10_ritual.webp?v=2e81ab55",
        "preparedImage": "img/night/bg/ch10_altar_ready.webp?v=d4eba968",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "rewound_camera",
                "not": false,
                "at": 3,
                "text": "“他要是说不，你们谁也不许替他点头。”\n\n二十五岁这年，你头一回听见爹把话说完。"
            },
            {
                "flag": "bride_face_seen",
                "not": true,
                "at": 3,
                "text": "你试着想她的样子。偏偏左边半张脸，怎么想都只剩一层香灰。"
            },
            {
                "flag": "mother_freed",
                "not": true,
                "at": 3,
                "text": "你下意识往旁边一握。掌心里空空的，连一片纸边都没留下。"
            },
            {
                "flag": "charm_placed",
                "not": true,
                "at": 3,
                "text": "坛心传来指甲刮木头的声音。那块刻着“替”字的骨头，还没压上去。"
            }
        ],
        "choices": [
            {
                "text": "念完，回头",
                "next": "node_endH",
                "requireFlags": [
                    "knows_bride_name",
                    "bride_face_seen",
                    "mother_freed",
                    "charm_placed"
                ],
                "elseNext": "node_dead_bride"
            },
            {
                "text": "念完，守着规矩，不回头",
                "next": "node_endE"
            }
        ]
    },

    "node_endD": {
        "chapter": "第十章：回魂",
        "sceneName": "回魂法坛",
        "time": "04:50",
        "text": "你把骨符从小棺上拿起来。小棺在坛心轻轻撞了一下，像在问你。\n\n你抽出一张黄裱纸，咬破指头，写自己的名字。一笔，一笔。最后一个字，你没有写歪。\n\n你把骨符压在名字上，连纸带符，按回小棺。\n\n火是从棺缝里自己起来的。不烫。\n\n地下的风停了。打谷场上，纸人们齐齐跪下。\n\n你觉得身上轻了。先是脚，再是手。皮肤一寸一寸绷紧，干了，薄了，变成纸的颜色。你没有挣。\n\n背后，她站了很久。\n\n“你替了。”她说，“和他们一样。”\n\n停了停，她又说：“只是这一回，替的是你自己。”\n\n天亮的时候，堂屋里多了一个纸新郎，眉眼齐全，没有点睛。他站在棺材边，替这家人守着。\n\n老宅头一回安静下来。安静得像爷爷糊的那些纸人，排成一排，在等谁来。",
        "vibration": [
            120,
            180,
            120
        ],
        "signal": 0,
        "battery": 1,
        "fearScore": 72,
        "endingCG": "img/night/ending/ending_d_sacrifice.webp?v=b834dce5",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "D",
        "endingName": "祭名",
        "condTexts": [
            {
                "flag": "saved_villager",
                "not": false,
                "at": 10,
                "text": "灵棚的锁落了。冬生揉着眼睛坐起来，给铺子里拨电话。\n\n纸新郎裤兜里震起来。那只糊得齐齐整整的手，抬了半寸，没能够着。"
            },
            {
                "flag": "told_mother_hurt",
                "not": false,
                "at": 10,
                "text": "娘坐在门槛外头，轻声说：“你再骂娘两句。娘这回不挂。”"
            }
        ]
    },

    "node_endE": {
        "chapter": "第十章：回魂",
        "sceneName": "老宅堂屋",
        "time": "05:30",
        "text": "最后一个音落下去。你没有回头。\n\n背后的人怔住了。很久，你听见她极轻地，把那几个字又念了一遍。\n\n“这是我的名字。”她的声音抖了，“好久……没人这么叫过我了。”\n\n红烛一盏一盏熄灭。地下那面墙上的结婚照，大概也在一张一张褪色。\n\n她清了清嗓子，朝门外喊了一声。“莫绣禾！”\n\n迟了半拍，你听见她自己答了一声。“哎。”\n\n有一阵很轻的风，从你背后绕到身前，停了一下。像道谢，又像道别。然后散了。\n\n你走出堂屋。屋脊上，爷爷还倒挂在那儿，脸朝着天。喜位上那盏烛，还亮着。\n\n她走了。可这屋里，你只送走了一个人。",
        "vibration": [
            30,
            60,
            30
        ],
        "signal": 1,
        "battery": 1,
        "fearScore": 58,
        "endingCG": "img/night/ending/ending_e_truth.webp?v=254d0846",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "E",
        "endingName": "真名",
        "condTexts": [
            {
                "flag": "bride_face_seen",
                "not": true,
                "at": 7,
                "text": "天亮了。你一直没回头，所以你始终不知道，她长什么样。"
            },
            {
                "flag": "bride_face_seen",
                "not": false,
                "at": 7,
                "text": "天亮了。照片上，她左眼角那颗痣还在。你把照片收好。\n\n你终究没看见，听到自己名字的时候，她笑了没有。"
            },
            {
                "flag": "returned_silk",
                "not": false,
                "at": 7,
                "text": "风过了。空着的喜位上，多了一小截剪断的红线。线头收得干干净净。"
            },
            {
                "flag": "heard_sisters",
                "not": false,
                "at": 8,
                "text": "村口有个老婆婆，走两步，歇一步。身边一双空绣花鞋，也走两步，歇一步。\n\n走到桥头，鞋尖一齐转了个向。"
            }
        ]
    },

    "node_endG2": {
        "chapter": "第十章：回魂",
        "sceneName": "老宅堂屋",
        "time": "05:20",
        "text": "你摇了铃。\n\n叮。\n\n所有纸脸同时低了下去，像一屋子人终于等到了主事的。\n\n背后那阵凉退开了。她回到棺里，自己合上了盖。她不急。门有人守了。\n\n天亮以后，你没走。\n\n你学会了扎纸。竹篾劈得匀，浆糊熬得稠。纸人和真人一般高，眉眼齐全，只是从不点眼珠。\n\n每到第十年的七月十五，你在堂屋坐一夜，等末班车进村。\n\n第六年，铺子里来了个十六岁的孩子。袖口短了一截，两只手没地方搁。\n\n“师父，学这个，得交多少钱？”\n\n你给他盛了碗饭。你原想说，不收钱，吃完就回家吧。\n\n嘴里说出来的却是另一句。\n\n“叫你娘把你的生辰写给我。”",
        "endingCG": "img/night/ending/ending_g_keeper.webp?v=3be3c5be",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "G",
        "endingName": "守门人"
    },

    "node_endH": {
        "chapter": "第十章：回魂",
        "sceneName": "村口",
        "time": "05:31",
        "text": "最后一个音落下，三炷香的灰同时断了。\n\n背后很静。你知道她在。\n\n你回头了。\n\n她有脸。眉毛淡，嘴唇薄，左眼角一颗小痣。盖头底下藏了七十年的，就是这样一张十八岁姑娘的脸。\n\n“莫绣禾。”你又叫了一遍。\n\n族谱缺页上，爷爷那只四指血手印还缺着一根。你咬破左手小指，按在空着的那个位置上。\n\n疼。\n\n你没把那声疼咽回去。\n\n门外有人应了一声。“知道了，娃。”\n\n手背上拂过一点凉气。等你再看，爷爷那只手印摊开了。指头不再死死扣着下一页。\n\n天亮了。屋脊上空了。族谱上，爷爷名字旁边那行“原配”洇成一团。再翻一页，干干净净的纸上，单独写着三个字。莫绣禾。你那块孝牌上，名字不见了，只剩木纹。\n\n村口停着头班车。司机回过头，脖子是直的。他左手只有四根指头，搭在方向盘上，看了你很久。\n\n“坐前头来。”他说。\n\n车开出去。你把母亲从黑名单里拉了出来。那条短信还在。\n\n挤在一格里的两个字慢慢洇开，底下露出一个“别”。\n\n“爷爷走了，今晚别回村。”\n\n九个字。这回数对了。\n\n你按住语音键。上一次给她留语音，还是三年前。\n\n“娘，我上车了。”\n\n这回手机响得很快。只有两秒。先是一声瓷碗搁上灶台的轻响，然后是她的声音。\n\n“坐前头，后头颠。”\n\n十年以后的七月十五，没有人再收到那条短信。老宅的门开着，堂屋里供着一块新牌位，上面的名字写得端端正正。\n\n那只矮衣钩还在。你带了把锤子回去，想把它钉高些。\n\n比了比，还是在上头又钉了一只。",
        "vibration": [
            30,
            60,
            30
        ],
        "signal": 0,
        "battery": 1,
        "fearScore": 96,
        "endingCG": "img/night/ending/ending_h_perfect.webp?v=40dd1e55",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "H",
        "endingName": "回魂",
        "condTexts": [
            {
                "flag": "read_rules",
                "not": false,
                "at": 2,
                "text": "你把那张纸条摊在膝上。娘的指甲反复描过的地方，纸快破了。\n\n“娘，这回听我的。”你把纸沿着那行血字折了起来。"
            },
            {
                "flag": "returned_silk",
                "not": false,
                "at": 5,
                "text": "她把帕子翻了个面，给你看背面那排极细的针脚。水面上翘着一截小尾巴。\n\n“这回像了吧？”\n\n你认真看了半天。“还是像鸭子。”\n\n她拿帕子打了你一下。"
            },
            {
                "flag": "returned_silk",
                "not": true,
                "at": 5,
                "text": "她看着你，忽然说：“我阿姐也这么叫我。连名带姓。只有她这么叫，我才知道她没生气。”"
            },
            {
                "flag": "rewound_camera",
                "not": false,
                "at": 12,
                "text": "他从驾驶座边摸出个橘子。皮上一个歪歪扭扭的笑脸。\n\n“这回搁兜里。”他说，“你那书包，别针也别不住。”"
            },
            {
                "flag": "heard_driver_knock",
                "not": false,
                "at": 12,
                "text": "他在方向盘上敲了两下。你在车门上回了一下。\n\n这回你想起来了。五岁那年，爹上夜班，回来不敢敲门吵醒娘，就这么敲你床头那扇窗。\n\n“爹。”\n\n他应了一声。你从没听过他这么快地应一声。"
            },
            {
                "flag": "told_mother_hurt",
                "not": false,
                "at": 21,
                "text": "第二条长了些。“下回生气，别挂了再骂。娘得听见才知道。”"
            },
            {
                "flag": "asked_mother_money",
                "not": false,
                "at": 21,
                "text": "她给你拍了张照片。那八张一百的还压在玻璃板底下，旁边搁着你当年寄给她的修车铺名片。"
            },
            {
                "flag": "call_resisted",
                "not": false,
                "at": 21,
                "text": "你问起锅里的饭。她发来一条十二秒的语音。锅底咕嘟咕嘟，一句人声都没有。\n\n你听了两遍。"
            },
            {
                "flag": "saved_villager",
                "not": false,
                "at": 21,
                "text": "车刚起步，路边冲出来个小伙子。一只鞋趿拉着，冲你挥手。\n\n“师父！何冬生，今天来报到的。没迟吧？”\n\n你往门边让了让。“没迟。鞋穿好，车等你。”"
            },
            {
                "flag": "saved_villager",
                "not": true,
                "at": 21,
                "text": "车拐出村口的时候，打谷场上的纸人都散了。有人从空棚下坐起身，揉着眼睛给家里打电话。\n\n“妈，我没赶上头班。帮我跟师父请半天假。”"
            },
            {
                "flag": "heard_bridge",
                "not": false,
                "at": 21,
                "text": "路过桥头，你认出了爷爷临终那晚说的地方。过了这座桥就是镇子，绕道得多走六里。"
            },
            {
                "flag": "returned_silk",
                "not": false,
                "at": 21,
                "text": "你请司机停一下。天刚亮，你走过桥，桥那头已经没有人家了。晾衣绳还在，绳上两只旧木夹叫风吹得碰了一下。\n\n“阿姐。”你朝水边喊了一声。\n\n“绣禾说，枕套里有把小剪子。她叫你拆的时候，当心手。”\n\n过了好一会儿，你又加了一句。\n\n“燕子尾巴的。合起来一点缝都没有。”"
            },
            {
                "flag": "returned_silk",
                "not": false,
                "at": 21,
                "text": "水面上仿佛传来一句“又乱花钱”。第二声就听不清了。有人在笑。"
            },
            {
                "flag": "saved_villager",
                "not": false,
                "at": 21,
                "text": "到了铺子里，冬生头一回把车门装歪，后头一排人伸着脖子等着看。你把卷帘门放了下来。\n\n“我当年装反过一扇。”你把白粉笔掰了一半给他。“来，咱俩再比一回。”"
            },
            {
                "flag": "teach_by_example",
                "not": false,
                "at": 21,
                "text": "你领冬生去看铺子角落里那辆旧自行车。后轮让你修成了八字，转一圈，车铃就跟着响一下。\n\n冬生蹲下去，拨了拨轮子。叮。一笑，露出两颗豁了口的门牙。\n\n恍惚间你又听见了二伯的笑声。很近，就在你旁边。"
            },
            {
                "flag": "teach_privately",
                "not": false,
                "at": 21,
                "text": "又过了几年，铺里又招了个孩子。有一天，你路过门口，看见冬生拉下了卷帘门。\n\n里头静了一会儿。接着，响起两个人的笑声。"
            }
        ]
    },

    "ng_01": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "纸扎铺",
        "time": "18:40",
        "text": "一九五八年，七月十五。天还没黑透，铺子里已经点了灯。\n\n你二十二岁，跟师父学扎纸人第六年。竹篾劈得匀，浆糊熬得稠，一张脸画下来，村里人说比活人还像活人。\n\n进铺头一天，师父退了你娘的两斗米，只收了写着你生辰的那张红纸。你娘把时辰写错了，拿熟饭粒粘了块小纸补在上头。\n\n师父教你画眼皮，画睫毛，笔走到眼珠那儿，他的手就压上来了。“这一下，谁叫你点都不许点。”\n\n今天的活是莫家的。莫家闺女绣禾，十八岁，今年三月初三没的。她爹托人来说，要配一门亲，纸的就行。\n\n师父给你盛了碗白饭，卧了两个荷包蛋。平日里，你俩一人半个。\n\n你把碗往他那头推，他端回来，搁在你右手边。“吃了再走。”\n\n师父把一沓白纸拍在你面前。“脸要活人的。”他说，“这家规矩，不认画出来的。”\n\n墙上挂着一面小镜子。镜子里那张脸，二十二岁，黑头发，眼睛有点凹。\n\n你拿起笔。",
        "bgImage": "img/night/bg/ng_workshop.webp?v=f7ad74d2",
        "sceneImage": "img/night/bg/ng_workshop.webp?v=f7ad74d2",
        "hideCharacter": true,
        "choices": [
            {
                "text": "照着镜子，画自己的脸",
                "next": "ng_02",
                "setFlags": {
                    "ng_own_face": true
                }
            },
            {
                "text": "画师父的脸",
                "next": "ng_01b",
                "setFlags": {
                    "ng_drew_master": true
                }
            },
            {
                "text": "画完了，顺手给它点上眼睛",
                "next": "ng_dead2"
            }
        ]
    },

    "ng_01b": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "纸扎铺",
        "time": "18:50",
        "text": "你画了师父的脸。\n\n师父看了一眼，没说话。他走过来，一巴掌把那张脸撕了下来，纸屑落在你手背上，像一片一片指甲。\n\n“你当我没想过。”他把镜子摘下来，塞进你怀里，“这屋子只认年轻的。老的躺进去，它嫌。”\n\n他的左手扶着门框。往常缠得严严实实的布条松了，底下只有四根手指。\n\n六年来你替他绞过几百回布条。他说小指头受了寒，见不得风。\n\n你重新铺纸。镜子里那张脸，这回你看得很仔细。",
        "bgImage": "img/night/bg/ng_workshop.webp?v=f7ad74d2",
        "hideCharacter": true,
        "choices": [
            {
                "text": "照着镜子，画自己的脸",
                "next": "ng_02",
                "setFlags": {
                    "ng_own_face": true
                }
            }
        ]
    },

    "ng_dead2": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "纸扎铺",
        "time": "18:55",
        "text": "你蘸了墨，在它眼眶里各点了一下。\n\n很小的两个点。点完你就后悔了。\n\n纸新郎的头慢慢抬起来。它的脸是你的脸，眼睛是你刚给的眼睛。它看了你一会儿，像在对镜子。\n\n然后它笑了。你没有笑。\n\n师父在门口站着，没有进来。他说：“我说过不点睛。”声音很轻，像在跟一个已经不在的人说话。\n\n纸新郎走出去了，走得很稳。它替你去了莫家，坐了喜位，掀了盖头。\n\n天亮以后，村里人见到你，都叫你那个名字。你照镜子。镜子里是一张白纸，眼眶里两个小点，不眨。",
        "bgImage": "img/night/bg/ng_workshop.webp?v=f7ad74d2",
        "deathCG": "img/night/death/ng_dead2.webp?v=f6c76073",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "点睛",
        "deathDesc": "纸人不点眼，是怕它认路。你给它点了，它第一个认的，是你。"
    },

    "ng_02": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "老宅堂屋",
        "time": "19:30",
        "text": "你抱着纸新郎进了莫家堂屋。\n\n黑漆棺材停在当中，棺盖没合严，露一道缝。供桌上三炷香，一盏长明灯，灯火是绿的。\n\n她坐在棺材边，穿红嫁衣，盖头盖到肩膀。她不动。屋里的老人也不动。他们排在墙根，一个挨一个，看着你怀里的纸人。\n\n莫家老爷子走过来，伸手摸了摸纸新郎的脸。摸得很慢，从眉毛摸到下巴。\n\n“像。”他说。\n\n他袖口别着一根穿着线的针。你以为他要挑开红绸，他却弯下腰，替闺女把裙脚散了的线收好。针扎进肉里，他嘬了半天手指。\n\n他没有看纸人。他在看你。",
        "bgImage": "img/night/bg/ng_hall.webp?v=f8c22681",
        "sceneImage": "img/night/bg/ng_hall.webp?v=f8c22681",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_own_face",
                "not": false,
                "at": 7,
                "text": "纸新郎的脸贴着你的脸。你画它的时候觉得像，现在抱着它，觉得它比你更像你。"
            }
        ],
        "choices": [
            {
                "text": "把纸新郎立到喜位上",
                "next": "ng_03"
            },
            {
                "text": "先把这屋子看清楚",
                "next": "ng_02_explore"
            }
        ]
    },

    "ng_02_explore": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "老宅堂屋",
        "time": "19:35",
        "text": "你把纸新郎靠在门边，自己往屋里走了两步。\n\n没人拦你。那些老人的眼睛跟着你转，像一排挂在墙上的旧照片。",
        "bgImage": "img/night/bg/ng_hall.webp?v=f8c22681",
        "sceneImage": "img/night/bg/ng_hall.webp?v=f8c22681",
        "hideCharacter": true,
        "exploreScene": true,
        "sceneId": "ng_02_explore",
        "sceneTitle": "老宅堂屋",
        "returnNode": "ng_02",
        "closeText": "退出场景",
        "sceneHint": "点屋里的东西看一看。老人们不会拦你，他们只是看。",
        "hotspots": [
            {
                "id": "ng_water_bowl",
                "label": "供桌水碗",
                "x": 57,
                "y": 62,
                "w": 18,
                "h": 9,
                "closeup": true,
                "closeupTitle": "水碗",
                "closeupText": "供桌上一碗清水，照理该映出你低头的脸。\n\n水里有一张脸，是你的，眼睛却是闭着的。你眨了眨眼，它没眨。",
                "closeupImage": "img/night/closeup/ng_water_bowl.webp?v=b843f266"
            },
            {
                "id": "ng_genealogy",
                "label": "桌上的族谱",
                "x": 22,
                "y": 58,
                "w": 16,
                "h": 10,
                "once": true,
                "setFlags": {
                    "ng_saw_name": true
                },
                "closeup": true,
                "closeupTitle": "莫家的族谱",
                "closeupText": "族谱摊在桌上，翻到最新的一页。\n\n“莫氏绣禾”四个字，被人拿墨涂了。墨还没干透，底下的字透出来，一笔一笔，像还在挣。\n\n旁边空着一格，笔搁在格子边上。等一个名字。",
                "closeupImage": "img/night/closeup/ng_genealogy.webp?v=a7dcd172"
            },
            {
                "id": "ng_lamp",
                "label": "长明灯",
                "x": 57,
                "y": 30,
                "w": 9,
                "h": 11,
                "closeup": true,
                "closeupTitle": "绿火的长明灯",
                "closeupText": "灯火是绿的。灯油浮着一根黑头发，很长。\n\n火苗冲你这边斜过来，像有人在灯后头吹气。你退了一步，它跟了一步。",
                "closeupImage": "img/night/closeup/ng_lamp.webp?v=d58b7b46"
            },
            {
                "id": "ng_tablet",
                "label": "祖宗牌位",
                "x": 39,
                "y": 18,
                "w": 19,
                "h": 23,
                "setFlags": {
                    "ng_saw_receipt": true
                },
                "closeup": true,
                "closeupTitle": "歪着的牌位",
                "closeupText": "牌位歪着。最前头那一块是新的，木头还白，没刻字。\n\n底下拿一张纸垫平。你抽出来，是一张收条。“荷花手帕，十二方。每方三分。莫绣禾收讫。”\n\n一个“收”字，落了两回笔。旁边拿针尖扎了三个小孔，排成一朵梅花的花心。\n\n你伸手想扶正。木头是温的，像刚从谁手里接过来。",
                "closeupImage": "img/night/closeup/ng_tablet.webp?v=055c2d40"
            },
            {
                "id": "ng_coffin",
                "label": "黑漆棺",
                "x": 34,
                "y": 46,
                "w": 30,
                "h": 12,
                "closeup": true,
                "closeupTitle": "没合严的棺盖",
                "closeupText": "棺盖留着一道缝。缝里黑。\n\n你凑近看。里面铺着褥子，枕头是新的。有人在里面轻轻翻了个身。\n\n她在棺材外头坐着。那里面躺的，是谁。",
                "closeupImage": "img/night/closeup/ng_coffin.webp?v=325e4431"
            },
            {
                "id": "ng_paper_groom",
                "label": "门边的纸新郎",
                "x": 76,
                "y": 22,
                "w": 21,
                "h": 36,
                "closeup": true,
                "closeupTitle": "门边的纸新郎",
                "closeupText": "它靠在门边，脸冲着你。\n\n你画的眉毛，你画的嘴。你没点眼睛，可它的眼眶看起来一点也不空。\n\n它比刚才又像你了一点。",
                "closeupImage": "img/night/closeup/ng_paper_groom.webp?v=d4be7656"
            }
        ]
    },

    "ng_03": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "喜位",
        "time": "20:30",
        "text": "唢呐响了。不知道从哪儿吹的，村里没人会这个调子。\n\n你把纸新郎往喜位上立。莫家老爷子按住你的手。\n\n“纸的替不了。”他说，“得活的坐一夜。”\n\n“你托人来，明明说纸的就行。”\n\n老头把那根针在衣襟上别了三回。别好了，才肯看你。“说要活的，谁肯来呢？”\n\n墙根那排老人一起站起来。他们的手很凉，很多，从你肩膀、胳膊、后腰一齐摁下去。师父就站在门口，低着头，没有看你。\n\n他们把你按进喜位。红绸从你头顶罩下来。\n\n纸新郎被立在你旁边，和你并排。它的脸贴着你的脸。",
        "bgImage": "img/night/bg/ng_shrine.webp?v=f4dfef8e",
        "sceneImage": "img/night/bg/ng_shrine.webp?v=f4dfef8e",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_saw_receipt",
                "not": false,
                "at": 5,
                "text": "“帕子是她自己绣的？”你问。\n\n他按住左边胸口。“头一回卖了三毛六。她说给她娘扯布。后来她娘没了，这钱我就一直搁这儿。”\n\n“那你问过她要不要嫁人吗？”\n\n他使劲把你的手往下压。"
            }
        ],
        "choices": [
            {
                "text": "挣开",
                "next": "ng_dead1"
            },
            {
                "text": "坐下。坐一夜而已",
                "next": "ng_04"
            }
        ]
    },

    "ng_dead1": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "喜位",
        "time": "20:31",
        "text": "你挣。\n\n那些手没有用力，只是不松。你挣一下，它们就多一只。\n\n红绸裹到你脸上。里面是浆糊的味道，是你铺子里的浆糊。\n\n你还在挣，忽然觉得胳膊轻了。再挣，腿也轻了。你低头，看见自己的袖子瘪下去，像里头没有东西。\n\n唢呐停了。有人把你从喜位上抱起来，很轻，一只手就够。\n\n他们把你立到纸新郎原来的位置。纸新郎坐进了你的喜位。它的眼眶里，不知什么时候有了眼睛。",
        "bgImage": "img/night/bg/ng_shrine.webp?v=f4dfef8e",
        "deathCG": "img/night/death/ng_dead1.webp?v=4f9bc081",
        "hideCharacter": true,
        "isDeath": true,
        "deathName": "喜服",
        "deathDesc": "这家人请你，是客气。按你，是规矩。你挣，就不算人了。"
    },

    "ng_04": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "喜位",
        "time": "23:00",
        "text": "唢呐早停了。老人们一个一个退出去，门从外头带上。\n\n屋里剩你，剩她，剩那盏绿火。\n\n盖头底下，她说话了。声音很轻，像隔着一层纸。\n\n“你是扎纸人的。”\n\n“你画了我的新郎。”\n\n“你手里还攥着笔呢。替我在帕子上描个花样，成不成？”\n\n红绸底下伸出来两根手指，捏着一方只绣了一朵莲花的帕子。\n\n“你看我一眼。我比给你看。”",
        "bgImage": "img/night/bg/ng_shrine.webp?v=f4dfef8e",
        "speakerName": "纸新娘",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_saw_name",
                "not": false,
                "at": 8,
                "text": "你想起族谱上那四个被涂掉的字。她没有名字了。她只剩这一张盖头底下的脸。"
            }
        ],
        "choices": [
            {
                "text": "掀开盖头",
                "next": "ng_05",
                "setFlags": {
                    "ng_saw_face": true
                }
            },
            {
                "text": "守规矩，不掀",
                "next": "ng_04b"
            }
        ]
    },

    "ng_04b": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "喜位",
        "time": "23:10",
        "text": "你没有动。\n\n她等了很久。久到绿火矮下去一截。\n\n“也成。”她把喜帕一点一点收了回去。“那你出去以后，替我捎句话。给我阿姐。”\n\n盖头底下传来一点声音，像在笑，又像在收拾什么。\n\n你忽然很困。困得像有人从后面按住你的眼皮。",
        "bgImage": "img/night/bg/ng_shrine.webp?v=f4dfef8e",
        "speakerName": "纸新娘",
        "hideCharacter": true,
        "choices": [
            {
                "text": "撑不住了",
                "next": "ng_06"
            }
        ]
    },

    "ng_05": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "喜位",
        "time": "23:10",
        "text": "你掀开了盖头。\n\n她有脸。眉毛淡，嘴唇薄，左眼角一颗小痣。十八岁的姑娘，脸上没有一点死相，只是很白。\n\n她看着你。眼睛里有点亮，像很久没人叫过她，忽然被叫了一声。\n\n她把手腕一弯，五指并拢，往下猛一扎。你没忍住，扑哧一声。\n\n“鸭子？”\n\n“鸳鸯。”她纠正你。过了一会儿，她也笑起来。\n\n你刚给她描完那截翘起来的尾巴，门外的木闩就落了。\n\n她伸手，把你的盖头放下来。“手别抖。你要是能出去，替我给阿姐捎句话。”\n\n你忽然很困。困得像有人从后面按住你的眼皮。",
        "bgImage": "img/night/closeup/ng_05.webp?v=818e9fba",
        "sceneImage": "img/night/closeup/ng_05.webp?v=818e9fba",
        "speakerName": "绣禾",
        "hideCharacter": true,
        "choices": [
            {
                "text": "撑不住了",
                "next": "ng_06"
            }
        ]
    },

    "ng_06": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "黑漆棺",
        "time": "00:00",
        "text": "你醒了。\n\n背后是褥子，头底下是新枕头。你伸手，手碰到木头。四面都是木头。\n\n棺盖合着。\n\n外面有人说话，是师父。他贴着棺盖，一个字一个字地说：\n\n“这家的规矩，新郎得躺一夜。躺到天亮，就是她的了。”\n\n“要么你躺着。要么，你找一个人替。”\n\n他的手指在棺盖上敲了四下。只有四下。",
        "bgImage": "img/night/bg/ng_coffin_inside.webp?v=17bb0eaf",
        "sceneImage": "img/night/bg/ng_coffin_inside.webp?v=17bb0eaf",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_saw_face",
                "not": false,
                "at": 7,
                "text": "黑里，你还看得见她那张脸。眼角一颗痣。她说她阿姐住在桥那头，门口晾着张蓝花床单。"
            }
        ],
        "choices": [
            {
                "text": "拍棺盖，喊师父",
                "next": "ng_07"
            },
            {
                "text": "躺着。躺到天亮",
                "next": "ng_endY"
            }
        ]
    },

    "ng_07": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "老宅堂屋",
        "time": "00:30",
        "text": "棺盖掀开了。师父把你拽出来，拽得很急，像怕里面的东西改主意。\n\n他从怀里摸出一块骨头，巴掌长，磨得发白，上头刻着一个“替”字。\n\n“替死术。”他说，“不是不死。是把死往后推。”\n\n“推出去的活，接下的死。推一回，赔一根手指。推到没手指，就得自己躺。”\n\n他摊开左手。四根。\n\n“我推过一回。”他说，“推给我徒弟。”\n\n骨头上裹着一张油亮的旧红纸。你用指肚搓下来一粒硬东西。半粒干透的米饭。\n\n“当年，您等我娘走了多远，才拿这张纸把我押给他们的？”\n\n他低头把纸折好。折到那个补过的角，指甲沿着边轻轻压了两遍。\n\n“她还没出门。”\n\n“头一回推，能管五十年。先押下儿子。五十年，娃，你还能想不出个法子？”\n\n五十年。你活到现在，才过了二十二年。\n\n砧板上搁着一把切纸的刀。",
        "bgImage": "img/night/bg/ch02_living_room.webp?v=0911bbe7",
        "sceneImage": "img/night/closeup/closeup_ritual_bone_charm.webp?v=50734a74",
        "hideCharacter": true,
        "item": "bone_amulet",
        "condTexts": [
            {
                "flag": "ng_drew_master",
                "not": false,
                "at": 10,
                "text": "你这才知道，他撕掉纸上那张老脸的时候，为什么连眉毛也刮得干干净净。"
            }
        ],
        "choices": [
            {
                "text": "砍下一根手指，接过骨符",
                "next": "ng_08",
                "setFlags": {
                    "ng_pushed": true
                }
            },
            {
                "text": "把刀推回去",
                "next": "ng_endY",
                "setFlags": {
                    "ng_returned_bone": true
                }
            },
            {
                "text": "问他，为什么偏偏收我当徒弟",
                "next": "ng_apprentice"
            }
        ]
    },

    "ng_apprentice": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "出师饭",
        "time": "00:32",
        "text": "“那年下大雪。街上十二家铺子，您怎么偏偏叫住我娘？”\n\n“你鞋底破了。”\n\n你记得。右脚大拇趾冻紫了。他把你按在火盆边，解了自己的棉绑腿给你裹上。\n\n“我想着，这孩子家里这么穷，给口饭吃，准肯留下。”\n\n墙角还搁着那碗饭，蛋黄已经凉透了。\n\n“那年我出水痘，您守了我七个晚上。也是怕我死了，没人替您？”\n\n“头两夜是。”\n\n他伸出手，把粘在你袖子上的小小一粒纸屑掸了。掸完还要来拍，你往后让了一步。\n\n他的手就停在那儿。",
        "bgImage": "img/night/bg/ng_workshop.webp?v=f7ad74d2",
        "speakerName": "师父",
        "hideCharacter": true,
        "choices": [
            {
                "text": "接下骨符。五十年，总能想出个法子",
                "next": "ng_08",
                "setFlags": {
                    "ng_pushed": true,
                    "ng_heard_master": true
                }
            },
            {
                "text": "把饭推回给他，自己回到棺材里",
                "next": "ng_endY",
                "setFlags": {
                    "ng_returned_bone": true,
                    "ng_heard_master": true
                }
            }
        ]
    },

    "ng_08": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "回忆",
        "time": "23:12",
        "text": "七月十六，天才蒙蒙亮。师父拉你去补了张喜照。你把左手藏进袖里，照相的偏让你搁在膝上。\n\n你说手疼，他站在黑布底下催。“笑一下。等你儿子长大了，给他看看。”\n\n二〇〇八年，九月廿二。\n\n你七十二岁。左手四根手指，扎了一辈子纸人，一个都没点过睛。\n\n儿子三十出头，在城里开车。昨晚他坐末班车回来，今天又来老宅看你，一进门就说饿。他脖子有点歪，小时候摔的。\n\n你给他盛了饭。饭里竖着筷子，你没拔。\n\n儿子看了你一眼，把筷子平搁在碗边。从兜里摸出一只橘子，搁在窗台上。\n\n“留给谁的？”\n\n“你孙子。昨儿夜里我回来，敲了两下窗，他睡迷糊了还知道回一下。早起非说我没回来过。”\n\n他拿指甲在橘子皮上掐了个笑脸。\n\n“爸，明儿您带他进城。别让他坐最后一排，他晕车。拿瓣橘子皮给他闻闻就好。”\n\n五十年了。那块骨头在你怀里一直是温的，今晚忽然凉了。你知道，债到期了。\n\n儿子吃完饭，在堂屋梁下站着，看长明灯。\n\n你不敢提今天是什么日子。他掏出本行车记录簿，拿铅笔写了个“左”字，嫌写歪了，擦掉重写。\n\n“爸，我下趟跑白班了。”他说，“往后不用敲窗了。小的放学，我去接。”\n\n你摸着怀里的骨符。",
        "bgImage": "img/night/bg/ng_son.webp?v=4306d4e2",
        "sceneImage": "img/night/bg/ng_son.webp?v=4306d4e2",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_pushed",
                "not": false,
                "at": 16,
                "text": "你左手四根手指。那年疼了三个月。眼下，空了五十年的那一小截忽然又开始疼。"
            },
            {
                "flag": "ng_saw_face",
                "not": false,
                "at": 16,
                "text": "你想起她那张脸。五十年，隔壁铺子的招牌都换过三回了。阿姐家那座桥，你至今只走到过桥心。"
            }
        ],
        "choices": [
            {
                "text": "把骨符塞进儿子手里",
                "next": "ng_last_shift",
                "setFlags": {
                    "ng_handed_bone": true
                }
            },
            {
                "text": "自己躺进去，替他",
                "next": "ng_08b",
                "setFlags": {
                    "ng_tried_to_stay": true
                }
            }
        ]
    },

    "ng_last_shift": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "末班",
        "time": "23:46",
        "text": "儿子摊开手，看见那个“替”字。没问你是什么。\n\n“我五岁那年，您喝多了，抱着我说对不起。第二天一早，又说是我做梦。”\n\n他把骨符翻过来。背面已经写好了你孙子的名字。\n\n你说：“往后推。哪怕只推二十年。”\n\n儿子把饭碗往旁边挪了挪，腾出地方。“您说的五十年，到今天了。那二十年，到谁手里算完？”\n\n你答不上来。\n\n门外的人又催。“他二十五，还得回来。”\n\n他蹲下来，往矮衣钩上的小黄书包里塞了个橘子。掉了。捡起来，拿别针别了一回。\n\n“等他二十五。”他把钥匙往你掌心一按。“他要是说不，你们谁也不许替他点头。”\n\n血从他的袖口往下滴。骨符背后，你孙子名字旁边多了个缺了小指的手印。\n\n“明早五点半那一趟，爸，你找个人替我开。”\n\n你攥着那串钥匙，答应了一声。等听明白他求你替的是哪件事，梁下那双脚已经离了地。",
        "bgImage": "img/night/bg/ng_son.webp?v=4306d4e2",
        "speakerName": "爹",
        "hideCharacter": true,
        "choices": [
            {
                "text": "在行车记录簿上写下他的末班时间",
                "next": "ng_09",
                "setFlags": {
                    "ng_pushed_son": true
                }
            }
        ]
    },

    "ng_08b": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "老宅堂屋",
        "time": "00:10",
        "text": "你把骨符放回供桌，自己掀开棺盖，躺了进去。\n\n褥子是旧的，还是五十年前那一床。\n\n棺盖外，儿子先是求你出去。后来，他蹲了下来，隔着一层木板，像小时候说悄悄话一样，把嘴贴上来。\n\n“您答应我一件事。我拿小指换了二十年。等他二十五，别替他点头。”\n\n外头有人催。他走到门边，又把那句话对着门外的人说了一遍。\n\n你把指头伸进棺盖缝里，拼了命往外推。到天亮，缝才开。\n\n堂屋梁上，儿子吊在那儿，脚离地一尺。中山装上沁着黑水，往下滴。\n\n这屋子不要老的。它嫌。\n\n骨符还在供桌上。底下压着半页行车记录。末班时间，昨夜十一点四十六。左手四个血印，按在你孙子的生辰上。",
        "bgImage": "img/night/bg/ch09_beam.webp?v=0aa79b10",
        "hideCharacter": true,
        "choices": [
            {
                "text": "把骨符收回怀里",
                "next": "ng_09",
                "setFlags": {
                    "ng_pushed_son": true
                }
            }
        ]
    },

    "ng_09": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "回忆",
        "time": "05:00",
        "text": "二〇二八年。你九十二了。\n\n床边坐着孙子，二十五岁，黑头发，眼睛有点凹。他攥着你的手。你的手只剩四根手指，凉得像浸过井水。\n\n你有很多话想说。\n\n想说那年你也是被按进喜位的新郎。想说你太怕那口棺材了。想说你以为往后推五十年，总来得及想个法子。\n\n想说不是不疼。是这屋子，从来不许人疼。\n\n可话到嘴边，都成了胡话。",
        "bgImage": "img/night/bg/ng_goodbye.webp?v=946142ee",
        "speakerName": "爷爷",
        "hideCharacter": true,
        "condTexts": [
            {
                "flag": "ng_pushed_son",
                "not": false,
                "at": 6,
                "text": "他爹走的第二天，孙子跑进来，举着只橘子给你看。\n\n“爷爷你看，我就说他回来过。”\n\n你没敢告诉他，那只橘子是你从衣钩底下捡起来，重新塞回他书包里的。\n\n后来你翻开儿子的行车记录簿。“方向偏左，回场报修。”他的字就停在了那儿。\n\n你撕下半页纸，想把当晚的事写给孙子。写到最后，纸背面只剩一句。“那一夜，镜头替我记着。”"
            },
            {
                "flag": "ng_handed_bone",
                "not": false,
                "at": 6,
                "text": "你给车队打电话，问能不能替儿子找个人跑头班。对方问请几天假。你攥着话筒，怎么也算不出来。"
            },
            {
                "flag": "ng_heard_master",
                "not": false,
                "at": 6,
                "text": "孙子七岁那年烫了手，你在床头给他吹了一夜。快天亮时，你忽然明白了师父那句“头两夜”。"
            },
            {
                "flag": "ng_tried_to_stay",
                "not": false,
                "at": 6,
                "text": "你想跟这孩子说，你替他爹躺过一夜。话到嘴边又咽回去。那时他才五岁，两只手忙着剥一只橘子。"
            },
            {
                "flag": "ng_saw_face",
                "not": false,
                "at": 6,
                "text": "你想起她教你画的那只鸳鸯。画了一辈子纸人，你竟还记得，尾巴尖上该补几笔。"
            }
        ],
        "choices": [
            {
                "text": "把话说清楚",
                "next": "ng_endZ",
                "setFlags": {
                    "ng_left_words": true
                }
            },
            {
                "text": "说不清了。攥紧他的手",
                "next": "ng_endZ",
                "setFlags": {
                    "ng_left_stroke": true
                }
            }
        ]
    },

    "ng_endZ": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "末班车",
        "time": "23:59",
        "text": "你的手松了。\n\n孙子在床边坐了很久。然后他起身，去赶车。回老宅守灵，是规矩。\n\n末班车十一点五十九分驶上了进村的路。车上就他一个人。司机脖子歪着，左手搭在方向盘上，四根手指。\n\n他低头看手机。车窗外，一盏绿火跟着车跑。\n\n你在很远的地方看着这一切，像看一张你自己画的纸人。眉眼齐全，没有点睛。\n\n司机把车停稳，翻出一部断了天线的旧手机，拇指挨着键盘，一个字一个字往上找。\n\n“进门后，堂屋桌上有张纸条。记住上面的规矩，千万别回头。”\n\n收件人的名字，他存的是“小的”。\n\n你想喊他，让他看她一眼。就一眼。\n\n你想告诉他，何家那个学徒，也有个爷爷。那老头给你补了几十年鞋，分文没取。\n\n可你已经是纸的了。纸的，喊不出声。\n\n车停了。他下了车。",
        "endingCG": "img/night/ending/ending_z_paper.webp?v=8a16bf79",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "Z",
        "endingName": "第一个新郎",
        "condTexts": [
            {
                "flag": "ng_left_words",
                "not": false,
                "at": 0,
                "text": "你拼了最后一口气，总算有一句话没说错。\n\n“别坐最后一排。”\n\n那是你儿子教你转告孩子的。车尾颠，娃又晕车。你憋了二十年，只把这句最没用的传到了。\n\n孙子俯下身来，问你说什么。他口袋里的手机亮了一下。草稿箱里，多了六个字。"
            },
            {
                "flag": "ng_left_stroke",
                "not": false,
                "at": 0,
                "text": "你攥住他的手，在他掌心里写他的名字。写到最后一笔，故意往旁边划歪了一点。\n\n那块给他做的孝牌，你也是这样刻的。只盼门外的东西，照着念错一个音。\n\n小时候，他每回都嫌痒，笑着把手抽走。这一次，他等你写完了。"
            },
            {
                "flag": "ng_saw_face",
                "not": false,
                "at": 12,
                "text": "她站在村口槐树底下，盖头盖到肩膀。七十年了，她还在等一个肯看的人。\n\n这一回，她等到的是你孙子。你画过他的脸。"
            }
        ]
    },

    "ng_endY": {
        "chapter": "二周目：第一个新郎",
        "sceneName": "黑漆棺",
        "time": "05:30",
        "text": "棺盖外头，师父敲了很久。后来不敲了。再后来，天亮了。\n\n你没有儿子。没有孙子。没有二零零八年的梁，没有二零二八年的末班车。\n\n她坐在棺材边，梳了一夜的头。天亮的时候，她把梳子搁下，把盖头掀开一角，看了你一眼。\n\n“谢谢。”她说。\n\n这屋子安静了七十年。\n\n七十年后的七月十五，十一点五十九分，末班车还是拐上了那条村路。车上坐着一个年轻人，低着头看手机，眼睛有点凹。\n\n你不认识他。\n\n这屋子，总能找到新郎。",
        "endingCG": "img/night/ending/ending_y_dawn.webp?v=748f3bf1",
        "hideCharacter": true,
        "isEnding": true,
        "endingCode": "Y",
        "endingName": "不推",
        "condTexts": [
            {
                "flag": "ng_returned_bone",
                "not": true,
                "at": 0,
                "text": "你把手从棺盖上收回来，躺着，没叫师父。"
            },
            {
                "flag": "ng_returned_bone",
                "not": false,
                "at": 0,
                "text": "你把骨符留给了他，转身回到棺材里。\n\n他追上来，拿那张缀过半粒米的红纸垫在棺盖缝里。怕夹了你的手。"
            },
            {
                "flag": "ng_heard_master",
                "not": false,
                "at": 4,
                "text": "门外有一股淡淡的饭香。师父把那碗饭又热了一回。两个蛋都在，筷子平搁在碗边。"
            },
            {
                "flag": "ng_saw_receipt",
                "not": false,
                "at": 4,
                "text": "她问你，三毛六够扯多少布。你俩隔着棺盖算了半天。最后商量定了，给她爹做条蓝围腰。"
            }
        ]
    }
};

// 道具定义
const ITEMS = {
    "note": {
        "name": "带血的纸条",
        "desc": "母亲写的守灵规矩。正面三条，背面“别回头”，最底下一行四根指头抹的血字：别信写纸的人。",
        "image": "img/night/item/item_note.webp?v=43fbcd35",
        "inspectImage": "img/night/closeup/closeup_blood_note.webp?v=c7236d04"
    },
    "lamp_oil": {
        "name": "半盏灯油",
        "desc": "抽屉里找到的旧灯油，油面曾浮着一根黑发。",
        "image": "img/night/item/lamp_oil.webp?v=f796c05e",
        "inspectImage": "img/night/closeup/drawer_lamp_oil.webp?v=a69a4eb4"
    },
    "red_string": {
        "name": "红绳",
        "desc": "从香灰里拈出的红绳，绳结处粘着黄纸屑。",
        "image": "img/night/item/item_red_string.webp?v=bf680601",
        "inspectImage": "img/night/closeup/closeup_altar_ash_red_string.webp?v=a4982448"
    },
    "yellow_paper": {
        "name": "黄裱纸",
        "desc": "供桌底下那叠，爷爷不用尺子裁的。可以盖水碗，也可以缠上红绳做符。供桌底下还能再抽。",
        "image": "img/night/item/yellow_paper.webp?v=6499cf8e",
        "combine": {
            "with": [
                "red_string"
            ],
            "result": "paper_talisman",
            "message": "你用红绳把黄纸一圈圈缠紧，缠成一道镇棺符。"
        }
    },
    "paper_talisman": {
        "name": "镇棺符",
        "desc": "黄裱纸缠红绳做成的符，能压住棺缝。",
        "image": "img/night/item/item_peach_talisman.webp?v=92b5185c"
    },
    "name_tag": {
        "name": "旧孝牌",
        "desc": "棺底滑出的旧孝牌，背面刻着你的全名，最后一个字刮得很深。",
        "image": "img/night/item/name_tag.webp?v=8e5fae86",
        "inspectImage": "img/night/closeup/closeup_coffin_sealed_name_tag.webp?v=85bb63fb"
    },
    "damp_match": {
        "name": "受潮的火柴",
        "desc": "纸盒泡软了，刮一下掉半根火柴头。点不着。",
        "image": "img/night/item/damp_match.webp?v=ef425925"
    },
    "match": {
        "name": "洋火",
        "desc": "在灶膛余火上烘干的火柴。还能用。",
        "image": "img/night/item/item_match.webp?v=8efda679"
    },
    "incense_ash": {
        "name": "一把香灰",
        "desc": "从供桌上抓的，还温着。香灰盖得住墨。",
        "image": "img/night/item/incense_ash.webp?v=306bd181"
    },
    "map": {
        "name": "爷爷画的图",
        "desc": "黄纸上手绘的灶台、水缸和水缸后面的暗门，横平竖直，是爷爷的笔法。",
        "image": "img/night/item/map.webp?v=899156e7"
    },
    "incense": {
        "name": "香",
        "desc": "神龛香筒里抽出的三炷新香，可以引火给长明灯续上。",
        "image": "img/night/item/item_incense.webp?v=4a1de873"
    },
    "bone_amulet": {
        "name": "骨符",
        "desc": "血池白骨攥着的护符。符纹正中一个字：替。",
        "image": "img/night/item/bone_charm.webp?v=5741780e",
        "inspectImage": "img/night/closeup/closeup_ritual_bone_charm.webp?v=50734a74"
    },
    "key": {
        "name": "生锈钥匙",
        "desc": "密室族谱上压着的钥匙，柄上布条写着“灵棚”。",
        "image": "img/night/item/item_key.webp?v=98c26f6e"
    },
    "genealogy": {
        "name": "族谱",
        "desc": "密室里那本。最后一页是血写的：莫氏绣禾，庚辰 甲申 丁卯 丙午。底下一只四指血手印，小指的位置空着。",
        "image": "img/night/item/item_genealogy.webp?v=465c9340",
        "inspectImage": "img/night/closeup/closeup_genealogy_missing_page.webp?v=9428329d"
    },
    "mini_coffin": {
        "name": "纸棺材",
        "desc": "婚床底下那口巴掌长的小棺，标签上是你的名字，日期是今晚。里面有东西在轻轻动。",
        "image": "img/night/item/mini_coffin.webp?v=b707f3a7"
    },
    "photo": {
        "name": "结婚照碎片",
        "desc": "从戊戌年那张结婚照背面揭下来的，是新娘的左半张脸，眼角一颗小痣。另外半张不知去了哪儿。",
        "image": "img/night/item/item_photo.webp?v=3cc42e5b",
        "combine": {
            "with": [
                "old_photo"
            ],
            "result": "old_photo",
            "setFlags": {
                "bride_face_seen": true
            },
            "message": "你把碎片按到遗照上。香灰糊住的左半张，正好被碎片补上。眉毛淡，嘴唇薄，左眼角一颗小痣。是个十八岁的姑娘。"
        }
    },
    "old_photo": {
        "name": "爷爷的遗照",
        "desc": "灵棚里取下的黑白遗照。爷爷在笑，身后多了个穿红嫁衣的女人，左半张脸被香灰糊住。拼上碎片后，能看清她整张脸。",
        "image": "img/night/item/item_old_photo.webp?v=d648cd6f",
        "inspectImage": "img/night/closeup/portrait_bride_behind.webp?v=d8f0319f",
        "restoredImage": "img/night/closeup/portrait_bride_whole.webp?v=62e0611a"
    },
    "puppet": {
        "name": "会转头的纸偶",
        "desc": "巴掌大的纸偶，脖子缠着红线。你盯着它它不动，一移开眼它就转过头来。红线那头连着族谱。",
        "image": "img/night/item/item_puppet.webp?v=5c0e6212",
        "inspectImage": "img/night/item/item_puppet.webp?v=5c0e6212"
    },
    "veil": {
        "name": "红盖头",
        "desc": "从喜水里捞起的红盖头，针脚是母亲的，边角还在滴水。",
        "image": "img/night/item/item_veil.webp?v=a8f2ffdd"
    },
    "blood_jade": {
        "name": "血玉",
        "desc": "坛角拾到的血玉，越亮她越近。玉面能照人。",
        "image": "img/night/item/item_blood_jade.webp?v=c9a75625"
    },
    "bell": {
        "name": "铜铃",
        "desc": "供桌上的旧铜铃，铃舌缠着头发。守门人握的就是它，摇响便是接班。",
        "image": "img/night/item/item_bell.webp?v=7cf211b0"
    }
};

// 谜题玩法(数据驱动: 引擎按 kind 选面板)
const PUZZLES = {
    "pz_bus_bell": {
        "kind": "timing",
        "title": "下车铃",
        "windowMs": 3000,
        "leadMinMs": 3500,
        "leadMaxMs": 6500,
        "idleText": "玻璃里映着车前方的路。黑的，看不到头。",
        "treeText": "反光里，路边立起一棵老槐树，枝杈伸到路中间。",
        "earlyText": "铃不响。司机的四根手指在方向盘上敲了一下。你还可以再等。",
        "pressText": "按下车铃",
        "node": "node01_explore",
        "hotspot": "bus_bell",
        "answerText": "盯着车窗反光，槐树出现在反光里的那一刻按下车铃",
        "successNext": "node04",
        "successText": "铃响了一声。车没有刹，前门先开了一条细缝。冷风灌进来，带着槐花烂在泥里的甜味。你跳了下去。",
        "failNext": "node_dead_wild"
    },
    "pz_damp_match": {
        "kind": "item",
        "node": "node11",
        "hotspot": "stove",
        "answerText": "背包选中受潮火柴，点灶膛",
        "successItem": "match",
        "successText": "你把火柴盒贴着那点红，烘了好一会儿。纸盒慢慢硬回来。是烧倒头饭剩下的余火，捂了一整夜，没灭。你刮了一根。嚓。着了。"
    },
    "pz_wipe_eyes": {
        "kind": "steps",
        "counter": "paper_blank",
        "limit": 3,
        "failNext": "node_dead4",
        "stepText": [
            "沙。纸脚往前擦了一步。（第一步）",
            "沙。纸脚又往前擦了一步。它们离你只剩一步了。（第二步）"
        ],
        "node": "node14",
        "answerText": "第三个、第八个纸人（棺材两边那两个）；手里先攥着香灰",
        "successFlags": [
            "eye3_wiped",
            "eye8_wiped"
        ]
    },
    "pz_stone_door": {
        "kind": "code",
        "title": "石门",
        "length": 4,
        "maxFails": 2,
        "firstFailText": "毒针从门缝里射出，擦着颈侧钉进岩壁，只留一道血口。石格咔咔地退回原位——还能再按一次。",
        "node": "node_puzzle_door",
        "answerText": "0922",
        "successNext": "node_puzzle_success",
        "failNext": "node_puzzle_fail",
        "answer": "0922"
    },
    "pz_groom": {
        "kind": "item",
        "node": "node23",
        "hotspot": "groom_four",
        "answerText": "角落那张背面写着三月初三的照片，左手四指；取下背面的结婚照碎片，之后在背包里把碎片拼到爷爷的遗照上",
        "successItem": "photo",
        "successText": "你把那一小块揭下来。是新娘的左半张脸：一道细眉，一只眼睛，眼角一颗小小的痣。另外半张，不知去了哪儿。"
    },
    "pz_lock_coffin": {
        "kind": "item",
        "node": "node7x_funeral_explore",
        "hotspot": "coffin_lock",
        "answerText": "不应声，盖回棺盖；背包选中生锈钥匙，点棺头铜扣",
        "successFlags": [
            "saved_villager"
        ]
    },
    "pz_veil_mirror": {
        "kind": "item",
        "node": "node8x_veil",
        "hotspot": "broken_mirror",
        "answerText": "背包选中红盖头，点供桌上的破镜",
        "successFlags": [
            "mirror_veiled"
        ],
        "successNext": "node8x_mother",
        "failNext": "node8x_mirror"
    },
    "pz_puppet_road": {
        "kind": "road",
        "title": "三岔口",
        "maxFails": 3,
        "stareText": "你盯着纸偶。它一动不动，脸朝着你。",
        "lookText": "你把视线挪开半寸，再回头——纸偶的脸已经转向了「{dir}」边。",
        "failTexts": [
            "你走了很久，脚下又是这个岔口。红月沉到了树梢。",
            "又绕回来了。红月沉到了坟头，路上的黄纸一动不动。"
        ],
        "passTexts": [
            "第一个岔口过去了。前头又分成了三条。",
            "第二个岔口过去了。唢呐声远了一点。"
        ],
        "node": "node9x_crossroads",
        "answerText": "左、中、右",
        "successNext": "node28",
        "successText": "第三个岔口过去，唢呐声没了。路尽头是老宅的后墙，墙根下一道小门虚掩着。纸偶不动了，脸朝着门里。",
        "failNext": "node9x_dead_bus",
        "answer": [
            "左",
            "中",
            "右"
        ]
    },
    "pz_incense": {
        "kind": "drag",
        "title": "摆香",
        "sticks": 3,
        "levels": 10,
        "initial": [
            4,
            4,
            8
        ],
        "badText": "两短一长。三炷香的灰同时断落，香自己熄了。你得重摆。",
        "unevenText": "三炷香还长短不齐。",
        "node": "node10x_ritual_prep",
        "hotspot": "incense_three",
        "answerText": "三炷齐平",
        "successFlags": [
            "incense_set"
        ],
        "successText": "三炷香一样高了。烟笔直地升，到你头顶，齐齐朝你身后斜过去。"
    },
    "pz_bazi": {
        "kind": "choice",
        "title": "对八字",
        "maxFails": 2,
        "firstFailText": "墨洇开一团，又退了回去。背后那阵凉，近了一寸。",
        "specialFail": {
            "option": "丙子 丁酉 壬午 庚子",
            "text": "这张也写着你的名字。翻到背面，底下还压着好几个姓。"
        },
        "node": "node10x_ritual_prep",
        "hotspot": "genealogy_page",
        "answerText": "庚辰 甲申 丁卯 丙午",
        "successFlags": [
            "name_matched"
        ],
        "successText": "红纸条贴上缺页。血字一笔一笔自己接上来，接到“莫氏绣禾”四个字，停了，等你念第一个音。",
        "failNext": "node_dead_bride",
        "options": [
            "庚辰 甲申 丁卯 丙午",
            "戊辰 甲申 丁卯 丙午",
            "丙子 丁酉 壬午 庚子",
            "庚辰 甲申 丁酉 丙午"
        ],
        "answer": "庚辰 甲申 丁卯 丙午"
    }
};

// 烧黄纸问: 每个谜题三级提示
const HINTS = {
    "pz_bus_bell": [
        "手机草稿箱多出一条：“见槐即下，过槐不归。”",
        "手机草稿箱又多出一条：“车窗看得比你远。盯着玻璃，别盯司机。”",
        "一只四指血指印按在车窗上：车窗反光里出现槐树的那一刻，按下车铃。"
    ],
    "pz_damp_match": [
        "“倒头饭是谁烧的，火就还在谁那儿。”",
        "纸条上浮出一行字：“火柴受了潮，先烘。灶膛灰底下还红着。”",
        "四指血手印按在灶膛口：把受潮火柴拖到灶膛上，烘成洋火，回堂屋点灯。别掀水缸，别抬头。"
    ],
    "pz_wipe_eyes": [
        "“爷爷扎纸人从不点睛。多出来的眼，不是他画的。”",
        "纸条上浮出一行字：“数眼睛，别数纸人。香灰盖得住墨。”",
        "四指血手印按在两个纸人额头上：在供桌取香灰，抹第三个和第八个纸人的眼睛。别点那团黑影。"
    ],
    "pz_stone_door": [
        "“那一夜，镜头替我记着。”",
        "纸条上浮出一行字：“翻手机，第三镜头卡在哪一天？”",
        "四指血手印依次按在 0、9、2、2 四个石格上：九月廿二，按 0922。"
    ],
    "pz_groom": [
        "“十年一轮，轮了七回。头一个新郎，是这家的人。”",
        "纸条上浮出一行字：“看手，别看脸。”",
        "四指血手印按在角落那张照片上：点左手只有四根手指的那张，翻到背面拿碎片；到灵棚取到遗照后，两样合起来。"
    ],
    "pz_lock_coffin": [
        "“棺里喘气的那个，是替你预备的。”",
        "纸条上浮出一行字：“喊你名字的别应。可光盖回去不够，得锁上。锁上了，他就不用替你。”",
        "四指血手印按在棺头铜扣上：不应声，盖回棺盖，选中生锈钥匙点棺头铜扣。"
    ],
    "pz_veil_mirror": [
        "“喜堂里那面镜子，是她的眼睛。”",
        "纸条上浮出一行字：“新娘的盖头能遮新娘的脸，也遮得住她的眼。”",
        "四指血手印按在镜面上：在背包选红盖头，点供桌上的破镜。"
    ],
    "pz_puppet_road": [
        "“红线那头是族谱。它找的是她的名字。”",
        "纸条上浮出一行字：“别盯着它。挪开眼，再看它脸朝哪边。”",
        "四指血手印按在三条路口：每个岔口先点纸偶，移开视线再看，依次左、中、右。"
    ],
    "pz_incense": [
        "“两短一长是死人香。”",
        "纸条上浮出一行字：“三炷要齐，八字要对：她生在庚辰。”",
        "四指血手印按在三炷香上：把三炷香拖成一样高。"
    ],
    "pz_bazi": [
        "“名字写错一个字，就不是这个人了。”",
        "纸条上浮出一行字：“三炷要齐，八字要对：她生在庚辰。”",
        "四指血手印按在第一张红纸条上：选“庚辰 甲申 丁卯 丙午”。"
    ]
};

const HINT_SYSTEM = {
    "name": "烧黄纸问",
    "papersPerChapter": 3,
    "phoneChapter": "第一章：末班车与夜路",
    "noHintAchievement": "不问鬼神",
    "labels": [
        "烧第一张",
        "烧第二张",
        "烧第三张"
    ],
    "phoneLabels": [
        "草稿一",
        "草稿二",
        "草稿三"
    ]
};

// 节点BPM映射（心跳）
const BPM_MAP = {
    "node01": 60,
    "node01_explore": 78,
    "node04": 75,
    "node05": 80,
    "node05b": 90,
    "node06": 70,
    "node06_explore": 90,
    "node08": 85,
    "node08b": 98,
    "node08c": 100,
    "node09": 90,
    "node09b": 112,
    "node10": 95,
    "node11": 85,
    "node12": 90,
    "node13": 100,
    "node13b": 145,
    "node14": 110,
    "node15": 120,
    "node_dead_shadow": 230,
    "node17": 140,
    "node5x_wait": 150,
    "node5x_vigil": 110,
    "node5x_call": 165,
    "node5x_dead_burn": 235,
    "node18": 150,
    "node19": 160,
    "node20": 180,
    "node21": 200,
    "node15b": 140,
    "node22": 210,
    "node_explore_cave": 120,
    "node_dead_cave": 210,
    "node_after_cave": 130,
    "node6x_driver": 150,
    "node_puzzle_door": 200,
    "node_puzzle_fail": 235,
    "node_puzzle_success": 190,
    "node_genealogy": 110,
    "node_after_genealogy": 200,
    "node_still": 195,
    "node6x_letter": 150,
    "node23": 220,
    "node22b": 212,
    "node24": 230,
    "node7x_funeral_explore": 140,
    "node7x_coffin_alive": 165,
    "node7x_answer_dead": 230,
    "node25": 240,
    "node7x_sole": 150,
    "node26": 250,
    "node26b": 160,
    "node8x_hall": 150,
    "node8x_well_explore": 120,
    "node8x_dead_well": 230,
    "node8x_veil": 200,
    "node8x_mirror": 175,
    "node8x_mother": 160,
    "node8x_mother_free": 150,
    "node8x_phone": 150,
    "node9x_yinyang_road": 150,
    "node9x_join_procession": 230,
    "node9x_grave_explore": 115,
    "node9x_crossroads": 190,
    "node9x_bus_trap": 200,
    "node9x_dead_bus": 230,
    "node28": 270,
    "node9x_eyes": 150,
    "node29": 280,
    "node9x_stitch": 150,
    "node29b": 175,
    "node10x_ritual_prep": 110,
    "node10x_altar": 160,
    "node10x_recite": 160,
    "node10x_jade": 180,
    "node10x_bell": 160,
    "node10x_turn": 150,
    "ng_01": 150,
    "ng_01b": 150,
    "ng_02": 150,
    "ng_02_explore": 115,
    "ng_03": 150,
    "ng_04": 150,
    "ng_04b": 150,
    "ng_05": 150,
    "ng_06": 150,
    "ng_07": 150,
    "ng_apprentice": 150,
    "ng_08": 150,
    "ng_last_shift": 150,
    "ng_08b": 150,
    "ng_09": 150
};

// 节点音效映射
const SFX_MAP = {
    "node08": "knock",
    "node09": "knock",
    "node13b": "whisper",
    "node5x_call": "whisper",
    "node18": "knock",
    "node21": "tinnitus",
    "node7x_coffin_alive": "whisper",
    "node26": "whisper",
    "node8x_hall": "knock",
    "node8x_mirror": "tinnitus",
    "node9x_bus_trap": "whisper",
    "node29b": "whisper",
    "node10x_recite": "tinnitus"
};

// 短信映射(只保留附录 @sms 列表)
const MESSAGES = {
    "node06": {
        "from_sender": "未知号码",
        "content": "进门后，堂屋桌上有张纸条。记住上面的规矩，千万别回头。"
    },
    "node09": {
        "from_sender": "妈妈",
        "content": "别答应门外的任何人。包括我。"
    },
    "node22": {
        "from_sender": "妈妈",
        "content": "你在哪里？我怎么找不到你了？"
    },
    "node25": {
        "from_sender": "无服务",
        "content": "你已经是这里的人了。别挣扎了。"
    },
    "node28": {
        "from_sender": "无服务",
        "content": "她不会放过你的。除非，你替她。"
    }
};

// ===== 开发期引用完整性自检 (纯函数, 不改 NODES/ITEMS 结构) =====
function validateNodes(nodes, items, puzzles) {
    const problems = [];
    const pz = puzzles || {};
    const jumpFields = ['returnNode'];
    const itemExists = (key) => !!items[key];
    Object.keys(nodes).forEach(id => {
        const node = nodes[id];
        (node.choices || []).forEach((c, i) => {
            ['next', 'elseNext'].forEach(f => { if (c && c[f] && !nodes[c[f]]) problems.push(`节点 ${id}: choices[${i}].${f} -> '${c[f]}' 不存在`); });
            ['requireItem', 'item'].forEach(f => { if (c && c[f] && !itemExists(c[f])) problems.push(`节点 ${id}: choices[${i}].${f} -> '${c[f]}' 不在 ITEMS`); });
        });
        jumpFields.forEach(f => { if (node[f] && !nodes[node[f]]) problems.push(`节点 ${id}: ${f} -> '${node[f]}' 不存在`); });
        (node.hotspots || []).forEach((h, i) => {
            ['deathNode', 'nextNode', 'lockedNext'].forEach(f => { if (h[f] && !nodes[h[f]]) problems.push(`节点 ${id}: hotspots[${i}].${f} -> '${h[f]}' 不存在`); });
            ['item', 'requireItem', 'consumeItem'].forEach(f => { if (h[f] && !itemExists(h[f])) problems.push(`节点 ${id}: hotspots[${i}].${f} -> '${h[f]}' 不在 ITEMS`); });
            if (h.puzzle && !pz[h.puzzle]) problems.push(`节点 ${id}: hotspots[${i}].puzzle -> '${h.puzzle}' 不在 PUZZLES`);
        });
        ['item', 'consumeItem'].forEach(f => { if (node[f] && !itemExists(node[f])) problems.push(`节点 ${id}: ${f} -> '${node[f]}' 不在 ITEMS`); });
        if (node.puzzle && !pz[node.puzzle]) problems.push(`节点 ${id}: puzzle -> '${node.puzzle}' 不在 PUZZLES`);
        if (node.isDeath && (!node.deathName || !node.deathDesc)) problems.push(`死亡节点 ${id}: 缺 deathName 或 deathDesc`);
        if (node.isEnding && (!node.endingCode || !node.endingName)) problems.push(`结局节点 ${id}: 缺 endingCode 或 endingName`);
    });
    Object.keys(pz).forEach(k => {
        ['successNext', 'failNext'].forEach(f => { if (pz[k][f] && !nodes[pz[k][f]]) problems.push(`谜题 ${k}: ${f} -> '${pz[k][f]}' 不存在`); });
        if (pz[k].successItem && !itemExists(pz[k].successItem)) problems.push(`谜题 ${k}: successItem 不在 ITEMS`);
    });
    Object.keys(items).forEach(k => {
        const c = items[k].combine;
        if (c && (!itemExists(c.result) || (c.with || []).some(w => !itemExists(w)))) problems.push(`道具 ${k}: 组合引用了不存在的道具`);
    });
    return problems;
}

export { NODES, ITEMS, PUZZLES, HINTS, HINT_SYSTEM, BPM_MAP, SFX_MAP, MESSAGES, EPITAPHS, validateNodes };

// 仅本地开发时自动跑一次自检, 生产环境不执行
if (typeof window !== 'undefined' &&
    (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    const __issues = validateNodes(NODES, ITEMS, PUZZLES);
    if (__issues.length) console.warn('[nodes.js] 引用完整性发现 ' + __issues.length + ' 个问题:\n' + __issues.join('\n'));
    else console.log('[nodes.js] 引用完整性自检通过 (' + Object.keys(NODES).length + ' 个节点)');
}
