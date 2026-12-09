"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { copy, wedding, type Language } from "@/lib/wedding";

type IconName = "menu" | "close" | "music" | "musicOff" | "share" | "calendar" | "map" | "copy" | "arrow" | "heart" | "spark" | "chevronLeft" | "chevronRight" | "volume";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<IconName, ReactNode> = {
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    musicOff: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /><path d="m3 3 18 18" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
    arrow: <><path d="M4 12h15M13 5l7 7-7 7" /></>,
    heart: <><path d="M20.8 8.7c0 5.1-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z" /></>,
    spark: <><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    volume: <><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function OrnamentalDivider({ light = false }: { light?: boolean }) {
  return <div className={`ornament-divider${light ? " ornament-divider--light" : ""}`} aria-hidden="true"><span /><b>✧</b><span /></div>;
}

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-heading${light ? " section-heading--light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}<OrnamentalDivider light={light} /></div>;
}

function publicAsset(path: string) {
  if (/^(https?:)?\/\//i.test(path)) return path;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}/${path.replace(/^\/+/, "")}`;
}

function formatDate(value: string) {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: wedding.timeZone }).format(date);
}

function toIcsDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export default function WeddingExperience() {
  const [language, setLanguage] = useState<Language>("en");
  const [opened, setOpened] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [toast, setToast] = useState("");
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false });
  const [attendance, setAttendance] = useState("yes");
  const [guestCount, setGuestCount] = useState("2");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = copy[language];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const invitee = params.get("to") || params.get("guest");
    if (invitee) setGuestName(invitee.replace(/[+_]/g, " ").trim());
  }, []);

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

  useEffect(() => {
    if (!rsvpOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRsvpOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rsvpOpen]);

  useEffect(() => {
    if (galleryIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryIndex(null);
      if (event.key === "ArrowRight") setGalleryIndex((current) => current === null ? null : (current + 1) % wedding.gallery.length);
      if (event.key === "ArrowLeft") setGalleryIndex((current) => current === null ? null : (current - 1 + wedding.gallery.length) % wedding.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [galleryIndex]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const mapUrl = useMemo(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapQuery || wedding.address)}`, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
      return;
    }
    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setToast("Add your MP3 to public/music/wedding-instrumental.mp3 to enable music.");
    }
  };

  const shareInvitation = async () => {
    const url = window.location.href;
    const title = `${wedding.bride} & ${wedding.groom} — ${wedding.brand}`;
    const text = `You are invited to celebrate ${wedding.bride} & ${wedding.groom} on ${wedding.shortDate}.`;
    try {
      if (navigator.share) await navigator.share({ title, text, url });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); setToast("Invitation link copied."); }
      else setToast("Copy this page URL to share the invitation.");
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") setToast("Unable to share right now.");
    }
  };

  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(wedding.address); setToast(t.copied); }
    catch { setToast(wedding.address); }
  };

  const saveDate = () => {
    const content = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ShubhAarambh//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:${wedding.dateISO}-${wedding.brand.replace(/\s/g, "")}@invitation`, `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
      `DTSTART:${toIcsDate(wedding.dateISO)}`, `DTEND:${toIcsDate(wedding.dateEndISO)}`,
      `SUMMARY:${wedding.bride} & ${wedding.groom} — Wedding`, `LOCATION:${wedding.venue}, ${wedding.address}`,
      `DESCRIPTION:${wedding.note}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ShubhAarambh-wedding.ics";
    link.click();
    URL.revokeObjectURL(link.href);
    setToast("Wedding date added to your downloads.");
  };

  const sendRsvp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const note = String(form.get("message") || "").trim();
    if (!name) { setToast("Please enter your name."); return; }
    const yes = attendance === "yes";
    const message = [
      `Hello! This is my RSVP for ${wedding.bride} & ${wedding.groom}'s wedding.`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : "",
      `Response: ${yes ? "Joyfully accepts" : "Regretfully declines"}`,
      yes ? `Number of guests: ${guestCount}` : "",
      note ? `Message: ${note}` : "",
    ].filter(Boolean).join("\n");
    const number = wedding.whatsappNumber.replace(/\D/g, "");
    if (number.length < 10) {
      setToast("Please add your WhatsApp number in lib/wedding.ts first.");
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setRsvpOpen(false);
  };

  const navItems = [
    ["story", t.ourStory], ["events", t.events], ["gallery", t.gallery], ["venue", t.venue],
  ];

  return (
    <main>
      <audio ref={audioRef} src={publicAsset(wedding.musicFile)} loop preload="none" />

      <div className={`welcome-screen${opened ? " welcome-screen--opened" : ""}`} aria-hidden={opened}>
        <div className="welcome-grain" />
        <div className="welcome-card">
          <div className="crest crest--large"><span>S</span><i>✧</i></div>
          <span className="welcome-overline">YOU ARE CORDIALLY INVITED</span>
          <p className="welcome-small">Together with our families</p>
          <h1>{wedding.bride}<em>&</em>{wedding.groom}</h1>
          <OrnamentalDivider light />
          <p className="welcome-date">{wedding.shortDate}</p>
          {guestName && <p className="welcome-guest">A special invitation for <strong>{guestName}</strong></p>}
          <button className="button button--gold welcome-open" onClick={() => { setOpened(true); window.setTimeout(() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }), 350); }}>
            {t.open}<Icon name="arrow" size={17} />
          </button>
          <p className="welcome-hint">A little celebration, made just for you</p>
        </div>
        <div className="welcome-side-note">A BEAUTIFUL BEGINNING · {wedding.brand.toUpperCase()}</div>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="ShubhAarambh home"><span className="brand-mark">S</span><span>{wedding.brand}<small>THE WEDDING INVITATION</small></span></a>
        <nav className={mobileNav ? "nav nav--open" : "nav"} aria-label="Main navigation">
          {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMobileNav(false)}>{label}</a>)}
          <button className="nav-rsvp" onClick={() => { setRsvpOpen(true); setMobileNav(false); }}>{t.rsvp}</button>
        </nav>
        <div className="header-actions">
          <button className="language-switch" onClick={() => setLanguage(language === "en" ? "mr" : "en")} aria-label="Switch language">{language === "en" ? "मराठी" : "EN"}</button>
          <button className="icon-button" onClick={toggleMusic} aria-label={musicOn ? t.musicOff : t.musicOn} title={musicOn ? t.musicOff : t.musicOn}><Icon name={musicOn ? "musicOff" : "music"} /></button>
          <button className="menu-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu"><Icon name={mobileNav ? "close" : "menu"} /></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-backdrop" />
        <div className="hero-topline"><span>EST. IN LOVE</span><span className="hero-topline-center">✧</span><span>{wedding.shortDate.toUpperCase()}</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--gold">{t.invite}</span>
            {guestName && <div className="guest-greeting">{t.guestHi} {guestName}, {t.celebrating}</div>}
            <h1><span>{wedding.bride}</span><i>&</i><span>{wedding.groom}</span></h1>
            <div className="hero-rule"><span /><b>✧</b><span /></div>
            <p className="hero-invite">{t.request}<br />{t.at}</p>
            <div className="hero-date"><strong>{wedding.shortDate}</strong><span>{formatDate(wedding.dateISO)}</span></div>
            <div className="hero-ctas">
              <button className="button button--gold" onClick={() => setRsvpOpen(true)}>{t.respond}<Icon name="arrow" size={17} /></button>
              <button className="text-button text-button--light" onClick={saveDate}><Icon name="calendar" size={16} />{t.saveDate}</button>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative royal invitation frame">
            <div className="hero-arch">
              <div className="arch-inner">
                <div className="arch-corner arch-corner--tl">❦</div><div className="arch-corner arch-corner--tr">❦</div>
                <div className="arch-center"><span className="arch-kicker">THE WEDDING OF</span><strong>{wedding.bride}</strong><i>&</i><strong>{wedding.groom}</strong><span className="arch-flourish">✧ ❧ ✧</span><span className="arch-venue">{wedding.venue}</span></div>
                <div className="arch-corner arch-corner--bl">❦</div><div className="arch-corner arch-corner--br">❦</div>
              </div>
            </div>
            <span className="hero-art-caption">WITH LOVE & BLESSINGS</span>
          </div>
        </div>
        <a className="scroll-cue" href="#story"><span className="scroll-line" />{t.scroll}</a>
        <div className="hero-vertical">FOREVER BEGINS HERE</div>
      </section>

      <section className="intro-band">
        <div className="intro-monogram">A <span>&</span> A</div>
        <p>{wedding.note}</p>
        <div className="intro-spark">✧</div>
      </section>

      <section className="couple-section" aria-labelledby="couple-heading">
        <div className="couple-section-heading">
          <span className="eyebrow">THE PEOPLE BEHIND THE PROMISE</span>
          <h2 id="couple-heading">Two hearts, one beautiful story.</h2>
          <OrnamentalDivider />
        </div>
        <div className="couple-profiles">
          {wedding.profiles.map((person, index) => <article className={`profile-card profile-card--${index + 1}`} key={person.role}>
            <div className="profile-photo" style={{ backgroundImage: `linear-gradient(180deg, transparent 38%, rgba(40,10,18,.6)), url("${publicAsset(person.image)}")` }} />
            <div className="profile-copy"><span>{person.role}</span><h3>{person.name}</h3><em>{person.headline}</em><p>{person.intro}</p></div>
            <div className="profile-initial">{person.name.slice(0, 1)}</div>
          </article>)}
        </div>
      </section>

      <section className="section story-section" id="story">
        <div className="section-inner">
          <SectionHeading eyebrow={t.ourStory} title={t.storyTitle} text={t.storyIntro} />
          <div className="story-grid">
            <div className="story-photo-wrap">
              <div className="story-photo" role="img" aria-label="Romantic wedding photograph" style={{ backgroundImage: `linear-gradient(180deg, rgba(45,15,24,.04), rgba(45,15,24,.25)), url("${publicAsset(wedding.gallery[1].src)}")` }} />
              <div className="photo-stamp"><span>OUR</span><strong>LOVE</strong><span>STORY</span><i>✧</i></div>
              <span className="photo-caption">THE BEGINNING OF FOREVER</span>
            </div>
            <div className="timeline">
              {wedding.story.map((item, index) => <article className="timeline-item" key={item.year}>
                <div className="timeline-marker">0{index + 1}</div>
                <div><span className="timeline-year">{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="family-section">
        <div className="family-pattern" />
        <SectionHeading eyebrow={t.family} title="Two families. One beautiful forever." text={t.familyIntro} light />
        <div className="family-names">
          <div><span>THE BRIDE'S FAMILY</span><h3>{wedding.families.bride}</h3></div>
          <div className="family-amp">&</div>
          <div><span>THE GROOM'S FAMILY</span><h3>{wedding.families.groom}</h3></div>
        </div>
        <div className="family-blessing">“Two souls, one heart, and a lifetime of love.”</div>
      </section>

      <section className="section events-section" id="events">
        <div className="section-inner">
          <SectionHeading eyebrow={t.events} title={t.eventsTitle} text={t.eventsIntro} />
          <div className="events-grid">
            {wedding.events.map((event, index) => <article className={`event-card event-card--${index + 1}`} key={event.id}>
              <div className="event-top"><span>0{index + 1} / CELEBRATION</span><b>{event.symbol}</b></div>
              <div className="event-body"><span className="event-subtitle">{event.subtitle}</span><h3>{event.title}</h3><div className="event-line" /><p className="event-date">{event.date}</p><p className="event-time">{event.time}</p><p className="event-note">{event.note}</p></div>
              <div className="event-bottom"><span>{event.venue}</span><span>✧</span></div>
            </article>)}
          </div>
          <p className="events-footnote">All celebrations take place at {wedding.venue}, unless mentioned otherwise.</p>
        </div>
      </section>

      <section className="countdown-section">
        <div className="countdown-overlay" />
        <div className="countdown-content">
          <span className="eyebrow eyebrow--gold">{t.countdown}</span>
          <h2>{t.countdownSub}</h2>
          <div className="countdown-grid" aria-live="polite">
            {[[remaining.days, t.days], [remaining.hours, t.hours], [remaining.minutes, t.minutes], [remaining.seconds, t.seconds]].map(([value, label]) => <div className="countdown-cell" key={String(label)}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
          </div>
          {remaining.done && <p className="countdown-finished">{t.noDate} ♥</p>}
          <OrnamentalDivider light />
          <p className="countdown-date">{wedding.shortDate}</p>
        </div>
      </section>

      <section className="section gallery-section" id="gallery">
        <div className="section-inner">
          <SectionHeading eyebrow={t.gallery} title={t.galleryTitle} text={t.galleryIntro} />
          <div className="gallery-grid">
            {wedding.gallery.map((photo, index) => <button className={`gallery-item gallery-item--${index + 1}`} key={photo.src} onClick={() => setGalleryIndex(index)} aria-label={`Open photo: ${photo.label}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}<img src={publicAsset(photo.src)} alt={photo.alt} loading="lazy" />
              <span className="gallery-overlay"><span>{photo.label}</span><b>↗</b></span>
            </button>)}
          </div>
        </div>
      </section>

      <section className="venue-section" id="venue">
        <div className="venue-art"><div className="venue-art-frame"><div className="venue-art-inner"><span>THE</span><strong>PLACE</strong><i>✧</i><span>WHERE WE BEGIN</span></div></div></div>
        <div className="venue-content"><span className="eyebrow eyebrow--gold">{t.venue}</span><h2>{t.venueTitle}</h2><OrnamentalDivider light /><h3>{wedding.venue}</h3><p>{wedding.address}</p><div className="venue-meta"><span><small>DATE</small>{wedding.shortDate}</span><span><small>{t.dress}</small>{wedding.dressCode}</span></div><div className="venue-actions"><a className="button button--gold" href={mapUrl} target="_blank" rel="noreferrer"><Icon name="map" size={16} />{t.directions}</a><button className="text-button text-button--light" onClick={copyAddress}><Icon name="copy" size={16} />{t.copyAddress}</button></div></div>
      </section>

      <section className="closing-section">
        <div className="closing-flower">✿</div>
        <span className="eyebrow">UNTIL WE MEET</span>
        <h2>We saved you<br /><i>a place in our hearts.</i></h2>
        <p>{wedding.note}</p>
        <div className="closing-names">{wedding.bride} <span>&</span> {wedding.groom}</div>
        <div className="closing-date">{wedding.shortDate}</div>
        <div className="closing-actions"><button className="button button--dark" onClick={() => setRsvpOpen(true)}>{t.respond}<Icon name="arrow" size={16} /></button><button className="text-button" onClick={shareInvitation}><Icon name="share" size={16} />{t.share}</button><button className="text-button" onClick={saveDate}><Icon name="calendar" size={16} />{t.saveDate}</button></div>
      </section>

      <footer className="site-footer"><div className="footer-brand">{wedding.brand}<span>✧</span></div><p>{t.footer}</p><span className="footer-credit">{wedding.bride} & {wedding.groom} · {wedding.shortDate}</span></footer>

      <div className="floating-actions">
        <button onClick={shareInvitation} aria-label={t.share} title={t.share}><Icon name="share" /></button>
        <button onClick={toggleMusic} aria-label={musicOn ? t.musicOff : t.musicOn} title={musicOn ? t.musicOff : t.musicOn}><Icon name={musicOn ? "musicOff" : "music"} /></button>
      </div>

      {rsvpOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setRsvpOpen(false); }}>
        <div className="rsvp-modal" role="dialog" aria-modal="true" aria-labelledby="rsvp-title">
          <button className="modal-close" onClick={() => setRsvpOpen(false)} aria-label={t.close}><Icon name="close" /></button>
          <span className="eyebrow">{t.rsvp}</span><h2 id="rsvp-title">{t.rsvpTitle}</h2><p className="modal-intro">{t.rsvpText}</p><OrnamentalDivider />
          <form onSubmit={sendRsvp}>
            <label>{t.name}<input name="name" required defaultValue={guestName} placeholder="Your full name" /></label>
            <label>{t.phone}<input name="phone" type="tel" placeholder="+91" /></label>
            <fieldset><legend>{t.attendance}</legend><div className="attendance-options"><button type="button" className={attendance === "yes" ? "attendance-choice selected" : "attendance-choice"} onClick={() => setAttendance("yes")}>♥<span>{t.yes}</span></button><button type="button" className={attendance === "no" ? "attendance-choice selected" : "attendance-choice"} onClick={() => setAttendance("no")}>♡<span>{t.no}</span></button></div></fieldset>
            {attendance === "yes" && <label>{t.guests}<select value={guestCount} onChange={(event) => setGuestCount(event.target.value)}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>}
            <label>{t.message}<textarea name="message" rows={3} placeholder="Write a little note..." /></label>
            <button type="submit" className="button button--dark button--full">{t.sendWhatsApp}<Icon name="arrow" size={16} /></button>
            <p className="rsvp-hint">{t.rsvpHint}</p>
          </form>
        </div>
      </div>}

      {galleryIndex !== null && <div className="lightbox" onMouseDown={(event) => { if (event.target === event.currentTarget) setGalleryIndex(null); }}>
        <button className="lightbox-close" onClick={() => setGalleryIndex(null)} aria-label={t.close}><Icon name="close" size={25} /></button>
        <button className="lightbox-arrow lightbox-arrow--left" onClick={() => setGalleryIndex((galleryIndex - 1 + wedding.gallery.length) % wedding.gallery.length)} aria-label="Previous image"><Icon name="chevronLeft" size={28} /></button>
        <figure className="lightbox-figure"><img src={publicAsset(wedding.gallery[galleryIndex].src)} alt={wedding.gallery[galleryIndex].alt} /><figcaption>{wedding.gallery[galleryIndex].label} <span>{galleryIndex + 1} / {wedding.gallery.length}</span></figcaption></figure>
        <button className="lightbox-arrow lightbox-arrow--right" onClick={() => setGalleryIndex((galleryIndex + 1) % wedding.gallery.length)} aria-label="Next image"><Icon name="chevronRight" size={28} /></button>
      </div>}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
