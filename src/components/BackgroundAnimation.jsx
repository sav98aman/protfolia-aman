import { useEffect, useRef } from "react";

const BackgroundAnimation = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const COLORS = ["#3b82f6", "#06b6d4"];
        const count = Math.min(75, Math.max(45, Math.floor((canvas.width * canvas.height) / 22000)));
        const maxDist = 160;

        const dots = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            r: Math.random() * 2 + 1.2,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw links with gradient between the two dot colors
            for (let i = 0; i < dots.length; i++) {
                for (let j = i + 1; j < dots.length; j++) {
                    const dx = dots[i].x - dots[j].x;
                    const dy = dots[i].y - dots[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < maxDist) {
                        const alpha = 0.4 * (1 - dist / maxDist);
                        const grad = ctx.createLinearGradient(
                            dots[i].x, dots[i].y, dots[j].x, dots[j].y
                        );
                        grad.addColorStop(0, dots[i].color + Math.round(alpha * 255).toString(16).padStart(2, '0'));
                        grad.addColorStop(1, dots[j].color + Math.round(alpha * 255).toString(16).padStart(2, '0'));
                        ctx.beginPath();
                        ctx.strokeStyle = grad;
                        ctx.lineWidth = 1;
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw dots
            dots.forEach(d => {
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = d.color + "99";
                ctx.fill();

                d.x += d.vx;
                d.y += d.vy;
                if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
                if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
            });

            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
        />
    );
};

export default BackgroundAnimation;
