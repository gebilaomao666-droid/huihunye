function paintRain(ctx, width, height) {
    // 玻璃上的小水珠反射车灯，大水珠向下拖出一道细痕。
    for (let i = 0; i < 1600; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = .45 + Math.random() ** 5 * 3;
        if (r > 3 && Math.random() < .4) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.bezierCurveTo(x - 6, y - 30, x + 2, y - 30, x - 10, y - Math.random() * 100);
            ctx.strokeStyle = '#cbddd12e';
            ctx.lineWidth = .9;
            ctx.stroke();
        }
        ctx.fillStyle = '#03080988';
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 1.27, -.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#e0ecda96';
        ctx.lineWidth = r * .57;
        ctx.beginPath();
        ctx.arc(x, y, r * .85, .44, 2.25);
        ctx.stroke();
    }
}

export const busPane = {
    mounted(canvas) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        paintRain(ctx, canvas.width, canvas.height);
    }
};
