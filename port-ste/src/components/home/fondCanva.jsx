import "./fondCanva.css"
import { useRef, useEffect } from "react";

export function FondCanvas() {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const shootingRef = useRef([]);
  const shootingActive = useRef(false);

  function drawStar(ctx, x, y, branches, outerRadius, innerRadius, opacity) {
    let angle = (Math.PI / 2) * 3;
    let step = Math.PI / branches;

    ctx.beginPath();
    ctx.moveTo(x, y - outerRadius);

    for (let i = 0; i < branches; i++) {
      let xOuter = x + Math.cos(angle) * outerRadius;
      let yOuter = y + Math.sin(angle) * outerRadius;
      ctx.lineTo(xOuter, yOuter);
      angle += step;

      let xInner = x + Math.cos(angle) * innerRadius;
      let yInner = y + Math.sin(angle) * innerRadius;
      ctx.lineTo(xInner, yInner);
      angle += step;
    }

    ctx.closePath();
    ctx.fillStyle = `rgba(255,255,255,${opacity})`;
    ctx.fill();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    for (let i = 0; i < 300; i++) {
      const size = Math.random();
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        outerRadius: size * 1.2 + 0.2,
        innerRadius: size * 0.6 + 0.1,
        opacity: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
        branches: 5,
      });
    }
    starsRef.current = stars;

    const handleResize = () => {
      const oldWidth = canvas.width || window.innerWidth;
      const oldHeight = canvas.height || window.innerHeight;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      starsRef.current.forEach((star) => {
        star.x = (star.x / oldWidth) * canvas.width;
        star.y = (star.y / oldHeight) * canvas.height;

        if (star.x < 0 || star.x > canvas.width) star.x = Math.random() * canvas.width;
        if (star.y < 0 || star.y > canvas.height) star.y = Math.random() * canvas.height;
      });
    };

    window.addEventListener("resize", handleResize);

    function createShootingStar() {
      const fromLeft = Math.random() < 0.8;
      const startX = fromLeft ? -100 : Math.random() * canvas.width * 0.3;
      const startY = fromLeft ? Math.random() * canvas.height * 0.6 : -50;
      const angle = Math.PI / 12 + Math.random() * (Math.PI / 18);
      const speed = 12 + Math.random() * 4;

      shootingRef.current.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed * 0.25,
        length: 40 + Math.random() * 30,
        life: 0,
        maxLife: 200,
      });

      shootingActive.current = true;
    }

    let animationFrameId;

    function draw(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star) => {
        const opacity = star.opacity + Math.sin(time * star.speed + star.phase) * 0.3;
        drawStar(
          ctx,
          star.x,
          star.y,
          star.branches,
          star.outerRadius,
          star.innerRadius,
          Math.max(0, Math.min(1, opacity))
        );
      });

      shootingRef.current.forEach((s, index) => {
        s.x += s.dx;
        s.y += s.dy;
        s.life++;

        const gradient = ctx.createLinearGradient(
          s.x,
          s.y,
          s.x - s.dx * s.length,
          s.y - s.dy * s.length
        );
        gradient.addColorStop(0, "rgba(255, 255, 200, 1)");
        gradient.addColorStop(0.3, "rgba(255, 220, 120, 0.6)");
        gradient.addColorStop(1, "rgba(255, 140, 0, 0)");

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.dx * s.length, s.y - s.dy * s.length);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        if (s.x > canvas.width + 100 || s.y > canvas.height + 100) {
          shootingRef.current.splice(index, 1);
          shootingActive.current = false;
        }
      });

      if (!shootingActive.current && Math.random() < 0.002) {
        createShootingStar();
      }

      animationFrameId = requestAnimationFrame(draw);
    }

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas className="starsCanva" ref={canvasRef} />;
}
 