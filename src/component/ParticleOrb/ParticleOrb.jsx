import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./ParticleOrb.css";

const ParticleOrb = () => {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !wrapper || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = null;
    let rotation = 0;
    let pulseTime = 0;
    let burst = 0;
    let visible = true;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;

    let particles = [];

    const mobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const particleCount = mobile ? 1200 : 2200;
    const streamCount = mobile ? 220 : 450;
    const outerCount = mobile ? 110 : 220;

    const random = (min, max) => Math.random() * (max - min) + min;

    const createParticles = () => {
      particles = [];

      // 3D spherical shell using golden angle distribution
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < particleCount; i++) {
        const y = 1 - (i / (particleCount - 1)) * 2;
        const radius = Math.sqrt(Math.max(0, 1 - y * y));
        const angle = goldenAngle * i;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        const colorRoll = Math.random();

        particles.push({
          x,
          y,
          z,
          size: random(0.45, 1.15),
          alpha: random(0.38, 0.92),
          phase: random(0, Math.PI * 2),
          // Warm amber-gold (#f4ac2c) & soft cream highlights
          color:
            colorRoll > 0.8
              ? "244, 172, 44"
              : colorRoll > 0.42
                ? "255, 204, 102"
                : "255, 236, 179",
        });
      }

      // Horizontal energy stream
      for (let i = 0; i < streamCount; i++) {
        particles.push({
          x: random(-0.74, 0.74),
          y: random(-0.08, 0.08),
          z: random(-0.16, 0.16),
          size: random(0.45, 1.35),
          alpha: random(0.35, 0.88),
          phase: random(0, Math.PI * 2),
          color: Math.random() > 0.5 ? "244, 172, 44" : "251, 78, 78",
        });
      }

      // Outer floating particles in coral-red (#fb4e4e)
      for (let i = 0; i < outerCount; i++) {
        const angle = random(0, Math.PI * 2);
        const radius = random(0.92, 1.18);

        particles.push({
          x: Math.cos(angle) * radius,
          y: random(-1.05, 1.05),
          z: Math.sin(angle) * radius,
          size: random(0.28, 0.72),
          alpha: random(0.18, 0.48),
          phase: random(0, Math.PI * 2),
          color: "251, 78, 78",
        });
      }
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
      if (reducedMotion) {
        drawOrb();
      }
    };

    const drawOrb = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;
      offsetX += (targetOffsetX - offsetX) * 0.04;
      offsetY += (targetOffsetY - offsetY) * 0.04;

      if (!reducedMotion) {
        rotation += 0.0018 + burst * 0.008;
        pulseTime += 0.016;
        burst *= 0.94;
      }

      const cx = width / 2 + offsetX;
      const cy = height / 2 + offsetY;
      const baseRadius = Math.min(width, height) * 0.39;
      const breath = reducedMotion
        ? 1
        : 1 + Math.sin(pulseTime) * 0.018 + burst * 0.08;
      const radius = baseRadius * breath;

      // Subtle orbital rings matching #fb4e4e & #f4ac2c
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24 + mouseX * 0.28);

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.14, radius * 0.31, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(251, 78, 78, 0.2)";
      ctx.lineWidth = 0.85;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.08, radius * 0.22, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(244, 172, 44, 0.16)";
      ctx.lineWidth = 0.7;
      ctx.stroke();

      ctx.restore();

      const cosY = Math.cos(rotation);
      const sinY = Math.sin(rotation);
      const cosMouseY = Math.cos(mouseY);
      const sinMouseY = Math.sin(mouseY);
      const cosMouseX = Math.cos(mouseX);
      const sinMouseX = Math.sin(mouseX);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const rx = p.x * cosY - p.z * sinY;
        const rz = p.x * sinY + p.z * cosY;

        const ty = p.y * cosMouseY - rz * sinMouseY;
        const tz = p.y * sinMouseY + rz * cosMouseY;

        const tx = rx * cosMouseX - tz * sinMouseX;
        const finalZ = rx * sinMouseX + tz * cosMouseX;

        const perspective = 3 / (3 + finalZ);
        const x = cx + tx * radius * perspective;
        const y = cy + ty * radius * perspective;

        const twinkle = reducedMotion
          ? 1
          : 0.88 + 0.12 * Math.sin(pulseTime * 2 + p.phase);
        const size = Math.max(0.2, p.size * perspective * twinkle * (1 + burst * 0.25));

        const depthOpacity = Math.min(
          1,
          Math.max(0, p.alpha * (0.42 + perspective * 0.58) * twinkle)
        );

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${depthOpacity})`;
        ctx.fill();
      }

      // Soft central amber & coral highlight
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.62);
      glow.addColorStop(0, `rgba(244, 172, 44, ${0.07 + burst * 0.08})`);
      glow.addColorStop(0.55, `rgba(251, 78, 78, ${0.025 + burst * 0.04})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(
        cx - radius * 1.15,
        cy - radius * 1.15,
        radius * 2.3,
        radius * 2.3
      );
    };

    const animate = () => {
      if (!visible) return;
      drawOrb();
      if (!reducedMotion) {
        frame = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e) => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      targetX = nx * 0.55;
      targetY = ny * 0.55;
      targetOffsetX = nx * 16;
      targetOffsetY = ny * 16;
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      targetOffsetX = 0;
      targetOffsetY = 0;
    };

    const handleClick = () => {
      burst = 1;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible) {
          animate();
        }
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(wrapper);

    window.addEventListener("resize", resize);
    wrapper.addEventListener("mousemove", handleMouseMove, { passive: true });
    wrapper.addEventListener("mouseleave", handleMouseLeave);
    wrapper.addEventListener("click", handleClick);

    if (!reducedMotion) {
      animate();
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      wrapper.removeEventListener("mousemove", handleMouseMove);
      wrapper.removeEventListener("mouseleave", handleMouseLeave);
      wrapper.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <motion.div
      ref={wrapperRef}
      className="particle-orb"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <canvas ref={canvasRef} />
    </motion.div>
  );
};

export default ParticleOrb;