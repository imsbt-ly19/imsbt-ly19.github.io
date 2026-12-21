(function () {
    const canvas = document.createElement('canvas');
    canvas.style.cssText =
        'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w, h, flakes = [];

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const count = 120;
    for (let i = 0; i < count; i++) {
        flakes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2.5 + 0.5,
            speed: Math.random() * 0.6 + 0.2,
            drift: Math.random() * 0.8 - 0.4,
            opacity: Math.random() * 0.5 + 0.3,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const f of flakes) {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(160,160,160,${f.opacity})`;   // 浅灰，白底可见
            ctx.fill();

            f.y += f.speed;
            f.x += f.drift + Math.sin(f.y * 0.01) * 0.3;

            if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
            if (f.x > w + 10) f.x = -10;
            if (f.x < -10) f.x = w + 10;
        }
        requestAnimationFrame(draw);
    }
    draw();
})();
