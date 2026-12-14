// 标记中心以原画为准。旧稿中矩形过大、相互覆盖的物件只在这里校正显示位置。
const anchors = {
    bus_window: [13,33], rearview_mirror: [49.5,25], phone_message: [64,85],
    driver_hands: [44,43], bus_bell: [79.5,26.5], seat_carving: [32,58],
    paper_note: [31,64], drawer_lamp_oil: [13,51], spirit_lamp: [63,32], spirit_lamp_feed: [63,32],
    altar_ash: [46,35], censer_grab_flame: [46,35], ancestral_tablet: [48,24], shrine_offering: [48,24],
    water_bowl_cover: [67,61], water_bowl_dont_look: [67,61], black_coffin_danger: [54,50],
    black_coffin_wait: [54,50], black_coffin_seal: [54,50], hall_ready_exit: [50,88], vigil_done_exit: [50,88],
    locked_door_wait: [88,39], door_name_call: [88,39], yellow_paper_stack: [31,77],
    ng_genealogy: [34,64], ng_water_bowl: [67,62], ng_lamp: [64,33], ng_tablet: [49,24], ng_coffin: [50,51], ng_paper_groom: [85,38],
    damp_matches: [48,61], ceiling: [42,11], stove: [36,83], water_vat: [74,55], kitchen_exit: [91,42],
    paper_blank: [8,31], paper_eye_3: [23.5,36], paper_eye_8: [70,37], altar_ash_handful: [50,91], shadow: [91,15],
    bone_amulet: [22,79], blood_pearl: [52,60], spider_web: [82,24], phone_replay: [50,89], stone_door: [50,34],
    photo_wall: [20,48], groom_wrong: [39,35], groom_four: [7,21], wedding_bed: [69,67],
    white_banner: [29,28], old_photo: [52,38], turning_puppet: [46,59], clan_book: [60,61],
    funeral_coffin: [53,85], coffin_lock: [53,85], blend_into_paper: [87,55],
    well_rope: [61,46], wood_bucket: [24,69], windlass_draw: [48,32], well_bottom_danger: [50,62], well_exit: [87,34],
    broken_mirror: [20,51], mother_behind: [77,45], submit: [37,72],
    grave_name_tag: [48,61], paper_children: [16,52], far_bus_light: [84,34], crossroads: [82,56],
    altar_center: [50,77], place_bone_charm: [50,77], incense_three: [50,49], genealogy_page: [26,81],
    pick_blood_jade: [71,73], pick_bell: [28,63], altar_water_bowl: [10,72], kneel: [51,94],
};

export const explorationArt = {
    data() {
        return { panoramaRatio: 16 / 9, panoramaWidth: 1, panoramaRange: 0, panoramaLeft: 0 };
    },
    watch: {
        sceneExploreVisible(visible) {
            this._panoramaObserver?.disconnect();
            if (!visible) this.panoramaRange = 0;
        },
    },
    beforeUnmount() {
        this._panoramaObserver?.disconnect();
    },
    methods: {
        locateHotspot(hs) {
            const [x, y] = anchors[hs.id] || [hs.x + hs.w / 2, hs.y + hs.h / 2];
            const above = y > 80 || ['ancestral_tablet', 'ng_tablet', 'shrine_offering', 'old_photo', 'stone_door'].includes(hs.id);
            const fromLeft = x / 100 * this.panoramaWidth - this.panoramaLeft;
            const fromRight = this.panoramaWidth - this.panoramaRange - fromLeft;
            return {
                left: x + '%', top: y + '%',
                width: Math.min(18, hs.w) + '%', height: Math.min(18, hs.h) + '%',
                '--label-shift': `clamp(${3 - fromLeft}px, -50%, ${fromRight - 3}px - 100%)`,
                '--label-visibility': Math.min(fromLeft, fromRight) < 0 ? 'hidden' : 'visible',
                '--label-top': above ? 'auto' : 'calc(50% + 13px)',
                '--label-bottom': above ? 'calc(50% + 13px)' : 'auto',
            };
        },
        async framePanorama(event) {
            const image = event.target;
            this.panoramaRatio = image.naturalWidth / image.naturalHeight;
            await this.$nextTick();
            const view = this.$refs.panorama;
            if (!view || !view.contains(image)) return;
            view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
            this.measurePanorama();
            this._panoramaObserver?.disconnect();
            this._panoramaObserver = new ResizeObserver(() => {
                const previous = this.panoramaRange;
                this.measurePanorama();
                if (previous <= 1 && this.panoramaRange > 1) view.scrollLeft = this.panoramaRange / 2;
            });
            this._panoramaObserver.observe(view);
            this._panoramaObserver.observe(image);
        },
        measurePanorama() {
            const view = this.$refs.panorama;
            if (!view) return;
            this.panoramaWidth = view.scrollWidth || 1;
            this.panoramaRange = view.scrollWidth - view.clientWidth;
            this.panoramaLeft = Math.max(0, Math.min(view.scrollLeft, this.panoramaRange));
        },
        panScene(direction) {
            const view = this.$refs.panorama;
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            // 画面依次停在左侧、正中、右侧，不把下一处线索停在框边。
            const middle = this.panoramaRange / 2;
            const towardCenter = direction > 0 ? view.scrollLeft < middle - 1 : view.scrollLeft > middle + 1;
            const left = towardCenter ? middle : (direction > 0 ? this.panoramaRange : 0);
            view.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' });
        },
    },
};
