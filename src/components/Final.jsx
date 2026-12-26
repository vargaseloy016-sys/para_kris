import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";

const DODGE_HINTS = [
  "¿Segura? ¡Ese botón es muy tímido! 🙈",
  "Parece que tampoco quiere ser presionado...",
  "¡Casi! Pero el destino dice que sí ♡",
  "Ni lo intentes, ese botón solo sabe escapar ✨",
  "Solo queda una opción correcta, Kris 💗",
];

function CelebrationCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstTrigger) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "#e6b9b0",
      "#c78c88",
      "#f7d9c4",
      "#fffefa",
      "#d6b69b",
      "#f2a7a3",
    ];
    const particles = [];

    const spawnBurst = (cx, cy, count) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 2.6 + Math.random() * 6.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.4,
          size: 5 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.008 + Math.random() * 0.007,
          gravity: 0.085,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          kind: Math.random() > 0.42 ? "heart" : "confetti",
        });
      }
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurst(w * 0.5, h * 0.42, 65);
    const t1 = window.setTimeout(() => spawnBurst(w * 0.28, h * 0.32, 42), 260);
    const t2 = window.setTimeout(() => spawnBurst(w * 0.72, h * 0.34, 42), 520);

    const drawHeart = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      const s = p.size * 0.65;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(s, -s * 0.45, s * 1.35, s * 0.65, 0, s * 1.4);
      ctx.bezierCurveTo(-s * 1.35, s * 0.65, -s, -s * 0.45, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.988;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.kind === "heart") {
          drawHeart(p);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.45, -p.size * 0.22, p.size * 0.9, p.size * 0.44);
          ctx.restore();
        }
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", resize);
    };
  }, [burstTrigger]);

  return <canvas ref={canvasRef} className="celebration-canvas" aria-hidden="true" />;
}

export default function Final({ onReplay }) {
  const paperRef = useRef(null);
  const questionRef = useRef(null);
  const buttonsRef = useRef(null);
  const responseRef = useRef(null);
  const noButtonRef = useRef(null);

  const [answeredAt, setAnsweredAt] = useState(null);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [bouquetMissing, setBouquetMissing] = useState(false);
  const [voucherOpen, setVoucherOpen] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noPos, setNoPos] = useState({ escaped: false, x: 0, y: 0 });

  const { tiltStyle, tiltHandlers } = usePaperTilt(2.5);
  const answered = answeredAt !== null;

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(
        paperRef.current,
        { opacity: 0, y: 50, rotation: -3, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          rotation: -1,
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
        }
      )
      .fromTo(
        questionRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.85 },
        "-=0.35"
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.25"
      );

    return () => animation.kill();
  }, []);

  useEffect(() => {
    if (!answered || !responseRef.current) return;
    const tween = gsap.fromTo(
      responseRef.current,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: "power3.out" }
    );
    return () => tween.kill();
  }, [answered]);

  const moveNoButton = useCallback(
    (event) => {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      if (answered) return;

      const btn = noButtonRef.current;
      const btnWidth = btn ? btn.offsetWidth : 96;
      const btnHeight = btn ? btn.offsetHeight : 48;

      const padX = 16;
      const padTop = 64;
      const padBottom = 80;

      const maxX = Math.max(padX, window.innerWidth - btnWidth - padX);
      const maxY = Math.max(padTop, window.innerHeight - btnHeight - padBottom);

      let nextX = padX + Math.random() * (maxX - padX);
      let nextY = padTop + Math.random() * (maxY - padTop);

      // Ensure a noticeable jump across the screen
      for (let attempt = 0; attempt < 6; attempt++) {
        const candidateX = padX + Math.random() * (maxX - padX);
        const candidateY = padTop + Math.random() * (maxY - padTop);
        const dist = Math.hypot(candidateX - noPos.x, candidateY - noPos.y);
        if (!noPos.escaped || dist > 95) {
          nextX = candidateX;
          nextY = candidateY;
          break;
        }
      }

      setNoPos({
        escaped: true,
        x: Math.round(nextX),
        y: Math.round(nextY),
      });
      setDodgeCount((prev) => prev + 1);
    },
    [answered, noPos.escaped, noPos.x, noPos.y]
  );

  const handleAnswer = () => {
    // Capture exact moment when Kris clicks "Claro que sí"
    setAnsweredAt(new Date());
    setBurstTrigger((prev) => prev + 1);
  };

  const formattedMoment = answeredAt
    ? new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(answeredAt)
    : "";

  const yesScale = Math.min(1.24, 1 + dodgeCount * 0.045);

  return (
    <main className="paper-screen final-screen">
      <CelebrationCanvas burstTrigger={burstTrigger} />

      <p className="paper-caption">UNA ÚLTIMA COSA...</p>

      <section
        className="final-paper paper-tilt"
        ref={paperRef}
        style={tiltStyle}
        {...tiltHandlers}
      >
        <div className="final-tape"></div>

        <span className="final-top-heart">♡</span>

        <p className="final-label">
          PARA {PERSONALIZE.fullRecipientName.toUpperCase()}
        </p>

        {!answered ? (
          <>
            <div className="final-divider">
              <span>✧</span>
            </div>

            <div ref={questionRef}>
              <h1>¿Quieres ser mi enamorada?</h1>

              <p className="final-message">
                Me gustaría seguir coleccionando momentos contigo, cuidarte y
                descubrir todo lo bonito que nos espera juntos.
              </p>
            </div>

            <div className="final-buttons" ref={buttonsRef}>
              <button
                type="button"
                className="final-yes-button final-second-button"
                style={{ transform: `scale(${yesScale})` }}
                onClick={handleAnswer}
              >
                ¡Claro que sí! 💗
              </button>

              {!noPos.escaped && (
                <button
                  ref={noButtonRef}
                  type="button"
                  className="final-no-button"
                  onMouseEnter={moveNoButton}
                  onPointerDown={moveNoButton}
                  onTouchStart={moveNoButton}
                  onClick={moveNoButton}
                >
                  NO
                </button>
              )}
            </div>

            {dodgeCount > 0 && (
              <p className="dodge-hint" key={dodgeCount}>
                {DODGE_HINTS[(dodgeCount - 1) % DODGE_HINTS.length]}
              </p>
            )}
          </>
        ) : (
          <div className="final-response" ref={responseRef}>
            {!bouquetMissing ? (
              <img
                src={PERSONALIZE.photos.final.src}
                alt={PERSONALIZE.photos.final.alt}
                className="final-bouquet-img"
                onError={() => setBouquetMissing(true)}
              />
            ) : (
              <span className="final-response-heart">♡</span>
            )}

            <span className="final-yes-pill">¡DIJISTE QUE SÍ! ♡</span>

            <h1>¡Comienza nuestra historia!</h1>
            <p>
              Gracias por regalarme este sí, {PERSONALIZE.recipientName}.
              Prometo cuidar cada sonrisa y hacer que lo nuestro sea tan bonito
              como siempre imaginé.
            </p>

            <div className="final-keepsake">
              <span className="keepsake-stamp">OFICIAL ♡</span>
              <span className="keepsake-date">{formattedMoment}</span>
            </div>

            <button
              type="button"
              className={`final-voucher ${voucherOpen ? "is-open" : ""}`}
              onClick={() => setVoucherOpen((prev) => !prev)}
            >
              {!voucherOpen ? (
                <>
                  <span>🎟️ Toca para abrir tu primer vale</span>
                </>
              ) : (
                <>
                  <strong>Vale por nuestra primera cita oficial</strong>
                  <small>
                    Un café, risas sin prisa y muchos momentos más tú y yo ♡
                  </small>
                </>
              )}
            </button>

            <div className="final-actions">
              <button
                type="button"
                className="final-mini-btn"
                onClick={() => setBurstTrigger((prev) => prev + 1)}
              >
                Celebrar otra vez ✨
              </button>
              <button
                type="button"
                className="final-mini-btn final-mini-btn--ghost"
                onClick={onReplay}
              >
                Volver a leer ↺
              </button>
            </div>
          </div>
        )}

        <span className="final-signature">Con mucho cariño ♡</span>
      </section>

      {/* Escaping NO button rendered outside the transformed card so position:fixed covers the entire screen */}
      {!answered && noPos.escaped && (
        <button
          ref={noButtonRef}
          type="button"
          className="final-no-button final-no-button--escaped"
          style={{ left: `${noPos.x}px`, top: `${noPos.y}px` }}
          onMouseEnter={moveNoButton}
          onPointerDown={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
        >
          NO
        </button>
      )}

      <span className="final-decoration final-decoration-one" aria-hidden="true">
        ✿
      </span>
      <span className="final-decoration final-decoration-two" aria-hidden="true">
        ♡
      </span>
      <span className="final-decoration final-decoration-three" aria-hidden="true">
        ✧
      </span>
    </main>
  );
}
