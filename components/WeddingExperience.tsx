"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { copy, wedding, type Language } from "@/lib/wedding";

type IconName =
  | "menu"
  | "close"
  | "music"
  | "musicOff"
  | "share"
  | "calendar"
  | "map"
  | "copy"
  | "arrow"
  | "chevronLeft"
  | "chevronRight";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  const paths: Record<IconName, ReactNode> = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    musicOff: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /><path d="m3 3 18 18" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
    arrow: <path d="M4 12h15M13 5l7 7-7 7" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function MandalaSvg({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="92" stroke="#d4af37" strokeWidth="0.8" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="72" stroke="#d4af37" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="46" stroke="#d4af37" strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="20" stroke="#d4af37" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <path d="M100 12 C110 34, 110 52, 100 68 C90 52, 90 34, 100 12Z" stroke="#d4af37" strokeWidth="0.8" />
          <circle cx="100" cy="8" r="2.2" fill="#d4af37" />
        </g>
      ))}
    </svg>
  );
}

function OrnamentLine() {
  return (
    <div className="ornament-line" aria-hidden="true">
      <span />
      <b>✧</b>
      <span />
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: 0 | 1 | 2 | 3 }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay ? ` reveal-delay-${delay}` : "";
  return (
    <div ref={ref} className={`reveal${visible ? " reveal--visible" : ""}${delayClass} ${className}`.trim()}>
      {children}
    </div>
  );
}

function publicAsset(path: string) {
  if (/^(https?:)?\/\//i.test(path)) return path;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}/${path.replace(/^\/+/, "")}`;
}

function toIcsDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export default function WeddingExperience() {
  const [language, setLanguage] = useState<Language>("mr");
  const [opened, setOpened] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scratched, setScratched] = useState(false);
  const [mapMode, setMapMode] = useState<"m" | "k">("m");
  const [toast, setToast] = useState("");
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const petalsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isScratchingRef = useRef(false);
  const openTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const t = copy[language];
  const displayBrand = language === "mr" ? wedding.brandMarathi : wedding.brand;
  const displayBride = language === "mr" ? "साक्षी" : wedding.bride;
  const displayGroom = language === "mr" ? "ऋषिकेश" : wedding.groom;
  const displayBrideFull = language === "mr" ? "साक्षी मांढरे" : wedding.brideFull;
  const displayGroomFull = language === "mr" ? "ऋषिकेश वाबळे" : wedding.groomFull;
  const monogram = wedding.monogram[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const invitee = params.get("to") || params.get("guest");
    if (!invitee) return;
    const formatted = invitee.replace(/[+_]/g, " ").trim();
    const id = window.requestAnimationFrame(() => setGuestName(formatted));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Countdown timer
  useEffect(() => {
    const target = new Date(wedding.dateISO).getTime();
    const tick = () => {
      const distance = target - Date.now();
      if (distance <= 0) {
        setRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
        return;
      }
      setRemaining({
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
        done: false,
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Ambient floating golden petals & sparkles
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = petalsCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 2.2 + Math.random() * 4,
      speedY: 0.35 + Math.random() * 0.65,
      speedX: -0.3 + Math.random() * 0.6,
      alpha: 0.25 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      isGold: Math.random() > 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.015) * 0.25;
        p.rot += p.rotSpeed;
        if (p.y > canvas.height + 12) {
          p.y = -12;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.isGold ? "#e5c158" : "#f4a261";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = window.requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Initialize golden foil scratch canvas
  const initScratchCanvas = useCallback(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 440;
    canvas.height = 185;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#b88928");
    grad.addColorStop(0.5, "#f3da97");
    grad.addColorStop(1, "#9d7019");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#2a0712";
    ctx.font = "700 22px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(t.scratchTitle, canvas.width / 2, canvas.height / 2 - 6);
    ctx.font = "italic 15px Georgia, serif";
    ctx.fillText(t.scratchSub, canvas.width / 2, canvas.height / 2 + 20);
  }, [t.scratchTitle, t.scratchSub]);

  useEffect(() => {
    if (!scratched) initScratchCanvas();
  }, [scratched, initScratchCanvas]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || scratched) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 64) {
      if (data[i] === 0) cleared++;
    }
    if (cleared / (data.length / 64) > 0.36) {
      setScratched(true);
    }
  };

  // Gentle auto-scroll after opening invitation
  useEffect(() => {
    if (!autoScroll) return;
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    let frameId = 0;
    let lastTime = performance.now();
    let pos = window.scrollY;
    const speedPxPerSec = 70;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const maxScroll = html.scrollHeight - window.innerHeight;
      if (pos >= maxScroll - 2) {
        setAutoScroll(false);
        return;
      }
      pos = Math.min(pos + speedPxPerSec * dt, maxScroll);
      window.scrollTo({ top: pos, behavior: "instant" });
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    const stopOnUserInput = () => setAutoScroll(false);
    window.addEventListener("wheel", stopOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true });
    window.addEventListener("keydown", stopOnUserInput);
    return () => {
      html.style.scrollBehavior = prevBehavior;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
      window.removeEventListener("keydown", stopOnUserInput);
    };
  }, [autoScroll]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const mapUrl = useMemo(
    () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapQuery)}`,
    []
  );
  const embedMapUrl = useMemo(
    () => `https://maps.google.com/maps?q=${encodeURIComponent(wedding.mapQuery)}&t=${mapMode}&z=14&output=embed`,
    [mapMode]
  );

  const startMusicWithFade = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    try {
      audio.volume = 0.08;
      await audio.play();
      setMusicOn(true);
      fadeTimerRef.current = window.setInterval(() => {
        if (!audioRef.current || audioRef.current.paused) {
          if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
          return;
        }
        const nextVol = Math.min(0.7, audioRef.current.volume + 0.06);
        audioRef.current.volume = nextVol;
        if (nextVol >= 0.7 && fadeTimerRef.current) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      }, 120);
    } catch {
      setMusicOn(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      if (fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      audio.pause();
      setMusicOn(false);
      return;
    }
    await startMusicWithFade();
  };

  const shareInvitation = async () => {
    const url = window.location.href;
    const title = `${wedding.groom} & ${wedding.bride} — ${wedding.shortDate}`;
    const text = `You are invited to celebrate ${wedding.groom} & ${wedding.bride}'s wedding on ${wedding.fullDate} at ${wedding.venue}.`;
    try {
      if (navigator.share) await navigator.share({ title, text, url });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setToast("Invitation link copied.");
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") setToast("Unable to share right now.");
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${wedding.venue}, ${wedding.address}`);
      setToast(t.copied);
    } catch {
      setToast(wedding.address);
    }
  };

  const saveDate = () => {
    const content = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ShubhAarambh//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${wedding.dateISO}-RushikeshSakshi@invitation`,
      `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
      `DTSTART:${toIcsDate(wedding.dateISO)}`,
      `DTEND:${toIcsDate(wedding.dateEndISO)}`,
      `SUMMARY:${wedding.groom} & ${wedding.bride} — Shubh Vivah`,
      `LOCATION:${wedding.venue}, ${wedding.address}`,
      `DESCRIPTION:${wedding.tagline}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Rushikesh-Sakshi-Wedding.ics";
    link.click();
    URL.revokeObjectURL(link.href);
    setToast("Wedding date saved to your downloads.");
  };

  const navItems = [
    ["vandana", language === "mr" ? "वंदना" : "Vandana"],
    ["couple", language === "mr" ? "वधू-वर" : "Couple"],
    ["muhurat", language === "mr" ? "शुभमुहूर्त" : "Muhurat"],
    ["events", language === "mr" ? "सोहळा" : "Ceremonies"],
    ["venue", language === "mr" ? "स्थळ" : "Venue"],
  ];

  return (
    <main className={language === "mr" ? "lang-mr" : ""}>
      <audio
        ref={audioRef}
        src={publicAsset(wedding.musicFile)}
        loop
        preload="auto"
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />
      <canvas ref={petalsCanvasRef} className="petals-canvas" aria-hidden="true" />

      {/* Royal Velvet Curtain & Wax Seal */}
      <div className={`curtain-overlay${opened ? " curtain-overlay--opened" : ""}`} aria-hidden={opened}>
        <div className="curtain-panel curtain-panel--left" />
        <div className="curtain-panel curtain-panel--right" />
        <div className="curtain-center">
          <MandalaSvg className="curtain-mandala" />
          <p className="curtain-shloka">{wedding.shloka}</p>
          <span className="curtain-kicker">{t.invite}</span>
          <h1 className="curtain-names">
            {displayGroom}
            <em>&</em>
            {displayBride}
          </h1>
          <OrnamentLine />
          <p className="curtain-date">{t.countdownSub}</p>
          {guestName && (
            <p className="curtain-guest">
              {t.guestHi} <strong>{guestName}</strong>
            </p>
          )}
          <button
            className="wax-seal-btn"
            onClick={() => {
              setOpened(true);
              void startMusicWithFade();
              window.scrollTo({ top: 0, behavior: "instant" });
              if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
              openTimerRef.current = window.setTimeout(() => setAutoScroll(true), 950);
            }}
            aria-label={t.open}
          >
            <strong>{monogram.left} ✧ {monogram.right}</strong>
            <span>{t.open}</span>
          </button>
          <p className="curtain-hint">{t.venueTitle} · {language === "mr" ? "वाई, जि. सातारा" : "Wai, Satara"}</p>
        </div>
      </div>

      {/* Header */}
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-crest">{monogram.left}{monogram.right}</span>
          <span className="brand-text">
            <strong>{displayBrand}</strong>
            <small>{t.brandSub}</small>
          </span>
        </a>

        <nav className={`nav${mobileNav ? " nav--open" : ""}`} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => { setAutoScroll(false); setMobileNav(false); }}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="pill-btn" onClick={() => setLanguage(language === "en" ? "mr" : "en")}>
            {language === "en" ? "मराठी" : "EN"}
          </button>
          <button
            className={`icon-btn${musicOn ? " icon-btn--playing" : ""}`}
            onClick={toggleMusic}
            aria-label={musicOn ? t.musicOff : t.musicOn}
            title={musicOn ? t.musicOff : t.musicOn}
          >
            <Icon name={musicOn ? "music" : "musicOff"} size={16} />
          </button>
          <button className="menu-btn" onClick={() => setMobileNav((v) => !v)} aria-label="Toggle menu">
            <Icon name={mobileNav ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <MandalaSvg className="hero-mandala" />
        <MandalaSvg className="hero-mandala hero-mandala--left" />
        <div className="hero-toran">
          <span>{t.panchangLabel}</span>
          <span>✧ {t.brandSub} ✧</span>
          <span>{wedding.shortDate}</span>
        </div>

        <div className="hero-grid">
          <Reveal>
            <span className="eyebrow eyebrow--light">{t.invite}</span>
            {guestName && (
              <p className="hero-guest">
                {t.guestHi} {guestName}, {t.celebrating}
              </p>
            )}
            <h1 className="hero-title">
              <span className="hero-title__name">{displayGroomFull}</span>
              <i>&</i>
              <span className="hero-title__name">{displayBrideFull}</span>
            </h1>
            <p className="hero-subtitle">
              {t.request} — {t.at}
            </p>
            <div className="hero-date-pill">
              <strong>{t.countdownSub}</strong>
              <span>
                {t.venueTitle} · {language === "mr" ? "ता. वाई, जि. सातारा" : "Wai, Dist. Satara"}
              </span>
            </div>
            <div className="hero-ctas">
              <button className="btn-gold" onClick={saveDate}>
                <Icon name="calendar" size={16} />
                {t.saveDate}
              </button>
              <button className="btn-outline-light" onClick={shareInvitation}>
                <Icon name="share" size={16} />
                {t.share}
              </button>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="jharokha">
              <div
                className="jharokha-inner jharokha-inner--photo"
                style={{ backgroundImage: `linear-gradient(180deg, rgba(24,4,11,0.12) 0%, rgba(24,4,11,0.28) 55%, rgba(20,3,9,0.92) 100%), url("${publicAsset(wedding.heroImage)}")` }}
              >
                <span className="jharokha-kicker">{language === "mr" ? "शुभविवाह निमंत्रण" : "ROYAL WEDDING"}</span>
                <div className="jharokha-names">
                  {displayGroom}
                  <span>&</span>
                  {displayBride}
                </div>
                <OrnamentLine />
                <div className="jharokha-venue">{t.venueTitle}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ganesh Vandana Sanctuary */}
      <section className="vandana-section" id="vandana">
        <Reveal>
          <div className="vandana-card">
            <div className="diya-icon" aria-hidden="true">🪔</div>
            <span className="eyebrow">{t.vandanaEyebrow}</span>
            <p className="vandana-shloka">{wedding.shloka}</p>
            <h2>{t.vandanaTitle}</h2>
            <OrnamentLine />
            <p>{t.vandanaText}</p>
          </div>
        </Reveal>
      </section>

      {/* Couple Section */}
      <section className="couple-section" id="couple">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">{t.ourStory}</span>
            <h2>{t.storyTitle}</h2>
            <p>{t.storyIntro}</p>
            <OrnamentLine />
          </div>
        </Reveal>
        <div className="couple-grid">
          {wedding.profiles.map((item, idx) => {
            const person = t.profiles[item.roleKey];
            return (
              <Reveal key={item.roleKey} delay={idx === 0 ? 1 : 2}>
                <article className="couple-card">
                  <div
                    className="couple-card__photo"
                    style={{ backgroundImage: `url("${publicAsset(item.image)}")` }}
                  />
                  <div className="couple-card__badge">{person.name.slice(0, 1)}</div>
                  <div className="couple-card__body">
                    <span className="couple-card__role">{person.role}</span>
                    <h3 className="couple-card__name">{person.name}</h3>
                    <em className="couple-card__headline">{person.headline}</em>
                    <p className="couple-card__intro">{person.intro}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Interactive Scratch-to-Reveal Muhurat + Countdown */}
      <section className="muhurat-section" id="muhurat">
        <Reveal>
          <div className="section-head section-head--light">
            <span className="eyebrow eyebrow--light">{t.countdown}</span>
            <h2>{t.panchangLabel}</h2>
            <OrnamentLine />
          </div>

          <div className="scratch-box">
            <div className="scratch-reveal-content">
              <strong>{t.countdownSub}</strong>
              <span>{t.venueTitle}, {language === "mr" ? "वाई" : "Wai"}</span>
              <b>{language === "mr" ? "शुभ मुहूर्त : दुपारी २:२५ वा." : "SHUBH MUHURAT · 2:25 PM"}</b>
            </div>
            <canvas
              ref={scratchCanvasRef}
              className={`scratch-canvas${scratched ? " scratch-canvas--done" : ""}`}
              onMouseDown={(e) => {
                setAutoScroll(false);
                isScratchingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onMouseMove={(e) => {
                if (isScratchingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onMouseUp={() => { isScratchingRef.current = false; }}
              onMouseLeave={() => { isScratchingRef.current = false; }}
              onTouchStart={(e) => {
                isScratchingRef.current = true;
                if (e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY);
              }}
              onTouchMove={(e) => {
                if (isScratchingRef.current && e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY);
              }}
              onTouchEnd={() => { isScratchingRef.current = false; }}
            />
          </div>

          <div className="scratch-actions">
            {!scratched ? (
              <button className="btn-outline-light" onClick={() => setScratched(true)}>
                {t.tapFallback}
              </button>
            ) : (
              <button className="btn-outline-light" onClick={() => setScratched(false)}>
                {t.scratchAgain}
              </button>
            )}
          </div>

          <div className="countdown-grid" aria-live="polite">
            {[
              [remaining.days, t.days],
              [remaining.hours, t.hours],
              [remaining.minutes, t.minutes],
              [remaining.seconds, t.seconds],
            ].map(([val, label]) => (
              <div className="countdown-cell" key={String(label)}>
                <strong>{String(val).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Ceremonies */}
      <section className="events-section" id="events">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">{t.events}</span>
            <h2>{t.eventsTitle}</h2>
            <p>{t.eventsIntro}</p>
            <OrnamentLine />
          </div>
        </Reveal>
        <div className="events-grid">
          {t.eventsList.map((ev, i) => (
            <Reveal key={ev.id} delay={(i % 3) as 0 | 1 | 2}>
              <article className="event-card">
                <div className="event-card__media" style={{ backgroundImage: `url("${publicAsset(ev.image)}")` }} />
                <div className="event-card__top">
                  <span>0{i + 1} / {language === "mr" ? "सोहळा" : "CEREMONY"}</span>
                  <b>{ev.symbol}</b>
                </div>
                <div className="event-card__body">
                  <span className="event-card__sub">{ev.subtitle}</span>
                  <h3>{ev.title}</h3>
                  <p className="event-card__time">{ev.time}</p>
                  <p className="event-card__date">{ev.date}</p>
                  <p className="event-card__note">{ev.note}</p>
                  <span className="event-card__dress">{t.dressCodeLabel}: {ev.dressCode}</span>
                </div>
                <div className="event-card__foot">
                  <span>{ev.venue}</span>
                  <span>✧</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Families Band */}
      <section className="family-section">
        <Reveal>
          <div className="section-head section-head--light">
            <span className="eyebrow eyebrow--light">{t.family}</span>
            <h2>{t.familyTitle}</h2>
            <OrnamentLine />
          </div>
          <div className="family-cards">
            <div className="family-box">
              <span>{t.groomFamilyLabel}</span>
              <h3>{t.groomFamily}</h3>
            </div>
            <div className="family-amp">&</div>
            <div className="family-box">
              <span>{t.brideFamilyLabel}</span>
              <h3>{t.brideFamily}</h3>
            </div>
          </div>
          <p className="family-quote">{t.familyQuote}</p>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="gallery-section" id="gallery">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">{t.gallery}</span>
            <h2>{t.galleryTitle}</h2>
            <p>{t.galleryIntro}</p>
            <OrnamentLine />
          </div>
        </Reveal>
        <div className="gallery-grid gallery-grid--five">
          {wedding.gallery.map((photo, index) => (
            <Reveal key={photo.src} className={`gallery-reveal--${index + 1}`} delay={(index % 3) as 0 | 1 | 2}>
              <button className="gallery-tile" onClick={() => setGalleryIndex(index)} aria-label={photo.alt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={publicAsset(photo.src)} alt={photo.alt} loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Venue & Embedded Map */}
      <section className="venue-section" id="venue">
        <div className="venue-grid">
          <Reveal>
            <div className="venue-info">
              <span className="eyebrow eyebrow--light">{t.venue}</span>
              <h2>{t.venueTitle}</h2>
              <h3>{t.venueAddress}</h3>
              <p>{t.venueDescription}</p>
              <div className="venue-meta">
                <div>
                  <small>{t.venueDateLabel}</small>
                  <strong>{t.venueDateValue}</strong>
                </div>
                <div>
                  <small>{t.dress}</small>
                  <strong>{t.dressValue}</strong>
                </div>
              </div>
              <div className="venue-actions">
                <a className="btn-gold" href={mapUrl} target="_blank" rel="noreferrer">
                  <Icon name="map" size={16} />
                  {t.directions}
                </a>
                <button className="btn-outline-light" onClick={copyAddress}>
                  <Icon name="copy" size={16} />
                  {t.copyAddress}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="map-card">
              <div className="map-toolbar">
                <span>{t.venueTitle}</span>
                <div className="map-tabs">
                  <button className={mapMode === "m" ? "active" : ""} onClick={() => setMapMode("m")}>
                    {t.mapModeMap}
                  </button>
                  <button className={mapMode === "k" ? "active" : ""} onClick={() => setMapMode("k")}>
                    {t.mapModeSatellite}
                  </button>
                </div>
              </div>
              <iframe
                title="Bharati Mangal Karyalay Map"
                className="map-frame"
                src={embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing & Footer */}
      <section className="closing-section">
        <Reveal>
          <span className="eyebrow">{t.closingEyebrow}</span>
          <h2>{t.closingTitle}</h2>
          <p>{t.familyQuote}</p>
          <div className="closing-names">
            {displayGroom} <span>&</span> {displayBride}
          </div>
          <div className="closing-sub">{t.closingSub}</div>
          <div className="closing-actions">
            <button className="btn-dark" onClick={saveDate}>
              <Icon name="calendar" size={16} />
              {t.saveDate}
            </button>
            <button className="btn-outline-light" style={{ color: "var(--velvet)", borderColor: "var(--gold)" }} onClick={shareInvitation}>
              <Icon name="share" size={16} />
              {t.share}
            </button>
            <button className="btn-outline-light" style={{ color: "var(--velvet)", borderColor: "var(--gold)" }} onClick={() => { setAutoScroll(false); setOpened(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              {t.replay}
            </button>
          </div>
        </Reveal>
      </section>

      <footer className="site-footer">
        <strong>{displayBrand}</strong>
        <p>{t.footer}</p>
        <small>{t.closingSub}</small>
      </footer>

      {/* Gallery Lightbox */}
      {galleryIndex !== null && (
        <div className="lightbox" onMouseDown={(e) => { if (e.target === e.currentTarget) setGalleryIndex(null); }}>
          <button className="lightbox-close" onClick={() => setGalleryIndex(null)} aria-label={t.close}>
            <Icon name="close" />
          </button>
          <button className="lightbox-arrow lightbox-arrow--left" onClick={() => setGalleryIndex((galleryIndex - 1 + wedding.gallery.length) % wedding.gallery.length)} aria-label="Previous">
            <Icon name="chevronLeft" />
          </button>
          <figure className="lightbox-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={publicAsset(wedding.gallery[galleryIndex].src)} alt={wedding.gallery[galleryIndex].alt} />
          </figure>
          <button className="lightbox-arrow lightbox-arrow--right" onClick={() => setGalleryIndex((galleryIndex + 1) % wedding.gallery.length)} aria-label="Next">
            <Icon name="chevronRight" />
          </button>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
