"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, MapPin, Calendar, Clock, ChevronDown, Copy, Check, Send } from "lucide-react";
import { wedding, variants, type EventKey } from "@/data/wedding";

type Variant = keyof typeof variants;

/* ═══════════════════════════════════════════
   DECORATIVE SUB-COMPONENTS
   ═══════════════════════════════════════════ */

function GoldDashes({ count = 7 }: { count?: number }) {
  return (
    <div className="gold-dashes">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

function FloralDivider() {
  return (
    <div className="floral-divider">
      <div className="dash-group">
        {Array.from({ length: 6 }).map((_, i) => <span key={`l${i}`} />)}
      </div>
      <svg className="floral-rosette" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="7" fill="#ede4d0" stroke="#c8a76c" strokeWidth="0.6" />
        <ellipse cx="18" cy="10" rx="2.8" ry="5" fill="#d4a0a0" opacity="0.5" />
        <ellipse cx="25" cy="18" rx="5" ry="2.8" fill="#d4a0a0" opacity="0.5" />
        <ellipse cx="18" cy="26" rx="2.8" ry="5" fill="#d4a0a0" opacity="0.5" />
        <ellipse cx="11" cy="18" rx="5" ry="2.8" fill="#d4a0a0" opacity="0.5" />
        <ellipse cx="12.5" cy="12.5" rx="2" ry="4" fill="#d4a0a0" opacity="0.35" transform="rotate(-45 12.5 12.5)" />
        <ellipse cx="23.5" cy="12.5" rx="2" ry="4" fill="#d4a0a0" opacity="0.35" transform="rotate(45 23.5 12.5)" />
        <ellipse cx="23.5" cy="23.5" rx="2" ry="4" fill="#d4a0a0" opacity="0.35" transform="rotate(-45 23.5 23.5)" />
        <ellipse cx="12.5" cy="23.5" rx="2" ry="4" fill="#d4a0a0" opacity="0.35" transform="rotate(45 12.5 23.5)" />
        <circle cx="18" cy="18" r="3" fill="#c8a76c" opacity="0.45" />
        <circle cx="18" cy="18" r="1.5" fill="#d4a0a0" opacity="0.6" />
      </svg>
      <div className="dash-group">
        {Array.from({ length: 6 }).map((_, i) => <span key={`r${i}`} />)}
      </div>
    </div>
  );
}

function PaisleyPendant({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`paisley-pendant ${flip ? "flip" : ""}`} viewBox="0 0 50 100" fill="none">
      <line x1="25" y1="0" x2="25" y2="25" stroke="#c8a76c" strokeWidth="0.8" />
      <path d="M15 28 C15 18, 25 12, 35 20 C40 24, 36 38, 25 42 C16 38, 13 33, 15 28Z"
            fill="#e0d4b8" stroke="#c8a76c" strokeWidth="0.5" />
      <path d="M19 30 C19 24, 25 21, 32 25 C34 28, 32 36, 25 38 C20 36, 17 33, 19 30Z"
            fill="none" stroke="#c8a76c" strokeWidth="0.4" />
      <path d="M22 31 C22 27, 25 25, 29 28 C31 30, 29 34, 25 35 C23 34, 21 32, 22 31Z"
            fill="#d4a0a0" opacity="0.4" />
      <circle cx="25" cy="30" r="1.5" fill="#c8a76c" opacity="0.5" />
      <ellipse cx="25" cy="43" rx="4" ry="2" fill="#c8a76c" opacity="0.35" />
      <line x1="23" y1="44" x2="22" y2="60" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="25" y1="44" x2="25" y2="62" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="27" y1="44" x2="28" y2="60" stroke="#c8a76c" strokeWidth="0.5" />
    </svg>
  );
}

/* Cover scroll & ornaments (kept from previous) */

function WeddingScroll() {
  return (
    <svg className="wedding-scroll-svg" viewBox="0 0 300 140" fill="none">
      <defs>
        <linearGradient id="tubeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8dcc6" /><stop offset="18%" stopColor="#f5eed8" />
          <stop offset="48%" stopColor="#faf6ec" /><stop offset="58%" stopColor="#f5eed8" />
          <stop offset="85%" stopColor="#e8dcc6" /><stop offset="100%" stopColor="#ddd0b8" />
        </linearGradient>
        <linearGradient id="goldBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8d490" /><stop offset="35%" stopColor="#f0d896" />
          <stop offset="70%" stopColor="#c8a76c" /><stop offset="100%" stopColor="#a89050" />
        </linearGradient>
        <radialGradient id="ballGrad" cx="0.35" cy="0.35">
          <stop offset="0%" stopColor="#f5e8b0" /><stop offset="55%" stopColor="#d4b87a" />
          <stop offset="100%" stopColor="#a89050" />
        </radialGradient>
        <linearGradient id="paisleyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8d8b4" /><stop offset="50%" stopColor="#d4c098" />
          <stop offset="100%" stopColor="#c8a76c" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="70" rx="110" ry="6" fill="rgba(120,100,70,0.08)" />
      <rect x="48" y="38" width="204" height="30" rx="15" fill="url(#tubeGrad)" stroke="#c8b898" strokeWidth="0.7" />
      <rect x="55" y="43" width="190" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
      <rect x="62" y="34" width="10" height="38" rx="2.5" fill="url(#goldBand)" stroke="#b8a060" strokeWidth="0.4" />
      <rect x="228" y="34" width="10" height="38" rx="2.5" fill="url(#goldBand)" stroke="#b8a060" strokeWidth="0.4" />
      <circle cx="42" cy="53" r="13" fill="url(#ballGrad)" />
      <ellipse cx="38" cy="48" rx="4.5" ry="3" fill="rgba(255,255,255,0.28)" />
      <circle cx="258" cy="53" r="13" fill="url(#ballGrad)" />
      <ellipse cx="254" cy="48" rx="4.5" ry="3" fill="rgba(255,255,255,0.28)" />
      <path d="M130 53 L146 53" stroke="#8b3535" strokeWidth="1.2" />
      <path d="M170 53 L154 53" stroke="#8b3535" strokeWidth="1.2" />
      <path d="M150 53 C142 42, 130 44, 134 53 C130 62, 142 64, 150 53Z" fill="#943838" stroke="#7a2828" strokeWidth="0.4" />
      <path d="M150 53 C158 42, 170 44, 166 53 C170 62, 158 64, 150 53Z" fill="#943838" stroke="#7a2828" strokeWidth="0.4" />
      <circle cx="150" cy="53" r="4.5" fill="#7a2828" /><circle cx="150" cy="53" r="3" fill="#943838" />
      <path d="M147 57 C144 68, 140 76, 137 83" stroke="#943838" strokeWidth="0.9" fill="none" />
      <path d="M153 57 C156 68, 160 76, 163 83" stroke="#943838" strokeWidth="0.9" fill="none" />
      <line x1="42" y1="66" x2="42" y2="90" stroke="#c8a76c" strokeWidth="0.8" />
      <path d="M33 92 C33 83, 42 78, 51 85 C55 89, 51 101, 42 105 C34 101, 31 97, 33 92Z" fill="url(#paisleyG)" stroke="#b8a060" strokeWidth="0.5" />
      <line x1="40" y1="105" x2="38.5" y2="120" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="42" y1="105" x2="42" y2="121" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="44" y1="105" x2="45.5" y2="120" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="258" y1="66" x2="258" y2="90" stroke="#c8a76c" strokeWidth="0.8" />
      <path d="M249 92 C249 83, 258 78, 267 85 C271 89, 267 101, 258 105 C250 101, 247 97, 249 92Z" fill="url(#paisleyG)" stroke="#b8a060" strokeWidth="0.5" />
      <line x1="256" y1="105" x2="254.5" y2="120" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="258" y1="105" x2="258" y2="121" stroke="#c8a76c" strokeWidth="0.5" />
      <line x1="260" y1="105" x2="261.5" y2="120" stroke="#c8a76c" strokeWidth="0.5" />
    </svg>
  );
}

function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg className={`corner-ornament ${className}`} viewBox="0 0 200 280" fill="none">
      <path d="M5 0 C8 20, 20 55, 25 90 C30 125, 20 165, 35 220 C42 245, 55 265, 70 280" stroke="#c8a76c" strokeWidth="2.5" fill="none" />
      <path d="M25 0 C26 25, 35 60, 38 90 C42 120, 35 155, 48 200" stroke="#d9c590" strokeWidth="1.8" fill="none" opacity="0.65" />
      <path d="M15 40 Q28 28, 35 44 Q25 38, 15 40Z" fill="#c8a76c" opacity="0.65" />
      <path d="M20 75 Q33 63, 40 79 Q30 73, 20 75Z" fill="#c8a76c" opacity="0.6" />
      <path d="M25 115 Q38 103, 45 119 Q35 113, 25 115Z" fill="#d4b87a" opacity="0.55" />
      <path d="M28 155 Q41 143, 48 159 Q38 153, 28 155Z" fill="#d4b87a" opacity="0.5" />
      <circle cx="18" cy="25" r="5" fill="#d4a0a0" opacity="0.6" />
      <circle cx="30" cy="90" r="4.5" fill="#d4a0a0" opacity="0.5" />
      <circle cx="22" cy="135" r="4" fill="#d4a0a0" opacity="0.45" />
      <circle cx="40" cy="35" r="3.5" fill="#e8c060" opacity="0.55" />
      <circle cx="45" cy="120" r="3.5" fill="#e8c060" opacity="0.45" />
    </svg>
  );
}

function BottomOrnament() {
  return (
    <svg className="bottom-ornament" viewBox="0 0 260 55" fill="none">
      <path d="M130 42 C126 32, 124 18, 130 8 C136 18, 134 32, 130 42Z" fill="#d4a0a0" opacity="0.6" />
      <path d="M130 42 C122 35, 116 22, 120 12 C128 18, 130 30, 130 42Z" fill="#d4a0a0" opacity="0.5" />
      <path d="M130 42 C138 35, 144 22, 140 12 C132 18, 130 30, 130 42Z" fill="#d4a0a0" opacity="0.5" />
      <path d="M118 38 C100 35, 75 38, 50 42 C35 44, 20 43, 5 45" stroke="#c8a76c" strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="85" cy="36" r="3" fill="#e8c060" opacity="0.4" />
      <circle cx="65" cy="39" r="2.5" fill="#d4a0a0" opacity="0.35" />
      <path d="M142 38 C160 35, 185 38, 210 42 C225 44, 240 43, 255 45" stroke="#c8a76c" strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="175" cy="36" r="3" fill="#e8c060" opacity="0.4" />
      <circle cx="195" cy="39" r="2.5" fill="#d4a0a0" opacity="0.35" />
    </svg>
  );
}

/* ─── Countdown ─── */

const circleColors = ["#5a7d6a", "#5a8da0", "#c07a7a", "#b28b4c"];

function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const entries = Object.entries(timeLeft);
  const labels: Record<string, string> = { days: "DAYS", hours: "HOURS", mins: "MINS", secs: "SECS" };

  return (
    <div className="countdown-row">
      {entries.map(([key, value], i) => (
        <div className="countdown-circle" key={key} style={{ "--circle-color": circleColors[i] } as React.CSSProperties}>
          <span className="cd-num">{String(value).padStart(2, "0")}</span>
          <span className="cd-label">{labels[key]}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Copy hashtag ─── */

function CopyHashtag({ hashtag }: { hashtag: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <button className="wine-btn" onClick={copy}>
      {copied ? <><Check size={14} /> COPIED</> : <><Copy size={14} /> COPY HASHTAG</>}
    </button>
  );
}

/* ─── Scroll reveal ─── */

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */

export default function WeddingPage({ variant }: { variant: Variant }) {
  const config = variants[variant];
  const selectedEvents = config.events.map((key) => wedding.events[key]);
  const [opened, setOpened] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const openInvitation = useCallback(() => {
    if (splitting) return;
    setSplitting(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => setMusicOn(true)).catch(() => {});
    }
    // Let the split animation play, then remove cover
    setTimeout(() => setOpened(true), 1200);
  }, [splitting]);

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (musicOn) { audioRef.current.pause(); setMusicOn(false); }
    else { try { await audioRef.current.play(); setMusicOn(true); } catch { setMusicOn(false); } }
  }

  const galleryImages = [
    "/images/galery1.jpg",
    "/images/galery2.jpg",
    "/images/galery3.jpg",
    "/images/galery4.jpg",
  ];

  return (
    <main>
      <audio ref={audioRef} src="/audio/wedding-song.mp3" loop preload="none" />

      {/* Music button */}
      {opened && (
        <motion.button className="music-btn" onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.button>
      )}

      {/* ═══ COVER ═══ */}
      <AnimatePresence>
        {!opened && (
          <motion.div className="cover" key="cover"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: "easeInOut" }}
            onClick={openInvitation}>
            <div className="cover-texture" />
            <div className={`cover-content ${splitting ? "cover-opening" : ""}`}>
              <motion.p className="cover-eyebrow-hindi"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}>
                {"|| श्री गणेशाय नमः ||"}
              </motion.p>

              <div className={`cover-logo-split ${splitting ? "logo-split-open" : ""}`}>
                {/* Left half */}
                <div className="logo-half logo-half-left">
                  <Image src="/images/logo.png" alt="" width={260} height={260}
                    className="cover-logo-img" priority />
                </div>
                {/* Right half */}
                <div className="logo-half logo-half-right">
                  <Image src="/images/logo.png" alt="" width={260} height={260}
                    className="cover-logo-img" priority />
                </div>
                {/* Shimmer overlay */}
                <div className="cover-logo-shimmer" />
                {/* Glow ring */}
                <div className="cover-logo-ring" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}>
                <p className="cover-label">YOU ARE CORDIALLY INVITED</p>
                <GoldDashes />
              </motion.div>

              <motion.p className="cover-tap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1.8 }}>
                <em>Tap to Open</em>
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ SITE CONTENT ═══ */}
      {opened && (
        <motion.div className="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}>

          {/* ── HERO ── */}
          <header className="hero">
            <Reveal>
              <div className="hero-text">
                <div className="ganesh">{"ॐ"}</div>
                <p className="label-text">|| {"श्री गणेशाय नमः"} ||</p>
                <p className="label-text">{"शुभारंभः"}</p>
                <h1 className="hero-names">Akriti <span className="amp">&amp;</span> Prakhar</h1>
              </div>
            </Reveal>
            <div className="hero-photo-wrap">
              <Image src="/images/couple-hero.jpg" alt="Akriti & Prakhar" fill
                className="hero-photo-img" priority
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0"; }} />
            </div>
          </header>

          {/* ── SAVE THE DATE ── */}
          <section className="save-section">
            <Reveal>
              <p className="label-green">MARK YOUR CALENDAR</p>
              <h2 className="heading-i">Save the date</h2>
              <GoldDashes />
              <div className="date-display">
                <PaisleyPendant />
                <div className="date-stack">
                  <span className="day-name">MONDAY</span>
                  <span className="day-num">22</span>
                  <span className="month-name">FEBRUARY</span>
                  <span className="year-text">2027</span>
                </div>
                <PaisleyPendant flip />
              </div>
              <p className="label-green" style={{ marginTop: 32 }}>COUNTDOWN BEGINS</p>
              <Countdown targetDate={wedding.weddingDate} />
            </Reveal>
          </section>

          {/* ── FAMILY INVITATION ── */}
          <section className="family-section">
            <Reveal>
              <p className="label-green">WITH THE BLESSINGS OF</p>
              <GoldDashes />
              <div className="family-card">
                {(variant === "complete" || variant === "main") ? (
                  <>
                    <div className="family-side">
                      <p className="family-label">Bride&apos;s Parents</p>
                      <p className="family-parents">Mr. Sudip Tiwari<br />&amp; Mrs. Minu Tiwari</p>
                      <p className="family-invite">Cordially invite you to celebrate the wedding of their beloved daughter</p>
                      <h3 className="family-name">Akriti Tiwari</h3>
                    </div>
                    <div className="family-separator"><span /><span /><span /></div>
                    <div className="family-side">
                      <p className="family-label">Groom&apos;s Parents</p>
                      <p className="family-parents">Mr. Santosh Kumar Pandey<br />&amp; Mrs. Uma Pandey</p>
                      <p className="family-invite">Joyfully invite you to celebrate the wedding of their beloved son</p>
                      <h3 className="family-name">Prakhar Pandey</h3>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="family-side">
                      <p className="family-label">Groom&apos;s Parents</p>
                      <p className="family-parents">Mr. Santosh Kumar Pandey<br />&amp; Mrs. Uma Pandey</p>
                      <p className="family-invite">Cordially invite you to celebrate the wedding of their beloved son</p>
                      <h3 className="family-name">Prakhar Pandey</h3>
                    </div>
                    <div className="family-separator"><span /><span /><span /></div>
                    <div className="family-side">
                      <p className="family-label">Bride&apos;s Parents</p>
                      <p className="family-parents">Mr. Sudip Tiwari<br />&amp; Mrs. Minu Tiwari</p>
                      <p className="family-invite">Joyfully invite you to celebrate the wedding of their beloved daughter</p>
                      <h3 className="family-name">Akriti Tiwari</h3>
                    </div>
                  </>
                )}
              </div>
              <GoldDashes />
            </Reveal>
          </section>

          {/* ── OUR STORY ── */}
          <section className="story-section">
            <Reveal>
              <p className="label-green">HOW IT ALL BEGAN</p>
              <h2 className="heading-i">Our Story</h2>
              <GoldDashes />
              <p className="story-text">
                Somewhere between destiny and dreams, two hearts found each other.
                Today, with the blessings of the divine and our loved ones, they begin their forever.
              </p>
              <blockquote className="story-quote">
                {"“"}A beautiful journey of love, blessings, and togetherness.{"”"}
              </blockquote>
            </Reveal>
          </section>

          {/* ── THE CELEBRATIONS ── */}
          <section className="celebrations-section">
            <Reveal>
              <h2 className="heading-i">The Celebrations</h2>
              <GoldDashes />
            </Reveal>

            {(() => {
              let lastDay = "";
              return selectedEvents.map((event, index) => {
                const isDay1 = event.date.includes("21");
                const isDay2 = event.date.includes("22");
                const dayLabel = isDay1 ? "Day 1" : (isDay2 && variant !== "main") ? "Day 2" : "";
                const dayDate = isDay1 ? "21st February" : isDay2 ? "22nd February" : "";
                const showDayHeader = dayLabel && dayLabel !== lastDay;
                if (dayLabel) lastDay = dayLabel;

                return (
                  <div key={event.key}>
                    {showDayHeader && (
                      <Reveal className="day-header">
                        <div className="day-badge">{dayLabel}</div>
                        <p className="day-date">{dayDate}</p>
                        <GoldDashes count={5} />
                      </Reveal>
                    )}

                    <Reveal className="event-item">
                      <h3 className="event-title">{event.title.includes("&") ? event.title.split("&").map((part, i, arr) => (
                        <span key={i}>{part.trim()}{i < arr.length - 1 && <span className="amp"> &amp; </span>}</span>
                      )) : event.title}</h3>

                      <div className="event-img-wrap">
                        <Image src={event.image} alt={event.title} fill className="event-img"
                          sizes="100vw"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0"; }} />
                      </div>

                      <div className="event-info">
                        <p><Calendar size={15} className="icon-green" /> {event.date} &middot; <Clock size={15} className="icon-green" /> {event.time}</p>
                        <p><MapPin size={15} className="icon-green" /> {event.venue}, {event.location}</p>
                        <a className="directions-link" href={event.mapUrl} target="_blank" rel="noreferrer">
                          <Send size={14} /> Get directions
                        </a>
                        <p className="dress-row">{"👗"} {event.dressCode}</p>
                      </div>
                      <p className="event-desc">{event.note}</p>
                    </Reveal>

                    {index < selectedEvents.length - 1 && <FloralDivider />}
                  </div>
                );
              });
            })()}
          </section>

          {/* ── GALLERY ── */}
          <section className="gallery-section">
            <Reveal>
              <p className="label-green">MEMORIES</p>
              <h2 className="heading-i">Our Gallery</h2>
              <GoldDashes />
            </Reveal>
            <div className="gallery-scattered">
              {galleryImages.map((src, i) => (
                <motion.div key={src} className={`gallery-polaroid gp-${i}`}
                  initial={{ opacity: 0, rotate: 0 }} whileInView={{ opacity: 1 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                  <div className="polaroid-inner">
                    <Image src={src} alt={`Gallery ${i + 1}`} fill className="polaroid-img"
                      sizes="45vw"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0"; }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ── VENUE ── */}
          <section className="venue-section">
            <Reveal>
              <p className="label-green">WHERE IT&apos;S ALL HAPPENING</p>
              <h2 className="heading-i">The Venue</h2>
              <GoldDashes />
              <MapPin size={28} strokeWidth={1.2} className="icon-green venue-pin" />
              <h3 className="venue-name">{wedding.venue}</h3>
              <a className="wine-btn" href="https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj+Uttar+Pradesh"
                target="_blank" rel="noreferrer">
                <Send size={14} /> GET DIRECTIONS
              </a>
            </Reveal>
          </section>

          {/* ── HASHTAG ── */}
          <section className="hashtag-section">
            <Reveal>
              <p className="label-green">SHARE THE MOMENTS</p>
              <h2 className="hashtag-big">{wedding.hashtag}</h2>
              <p className="body-text">Tag your photos and stories so we can relive every moment.</p>
              <CopyHashtag hashtag={wedding.hashtag} />
            </Reveal>
          </section>

          {/* ── IN LOVING MEMORY & BLESSINGS ── */}
          <section className="memory-blessings-section">
            <Reveal>
              <FloralDivider />
              <div className="memory-blessings-card">
                <div className="memory-card-corner mc-tl" />
                <div className="memory-card-corner mc-tr" />
                <div className="memory-card-corner mc-bl" />
                <div className="memory-card-corner mc-br" />

                {(variant === "wedding-reception" || variant === "reception") ? (
                  <>
                    <div className="memory-block">
                      <div className="memory-icon">{"🙏"}</div>
                      <p className="memory-heading">IN LOVING MEMORY OF</p>
                      <GoldDashes count={5} />
                      <p className="memory-name">Late Shri Daya Nath Pandey Ji</p>
                      <p className="memory-name">Late Smt. Sarla Pandey Ji</p>
                      <p className="memory-relation">(Dada-Dadi)</p>
                      <p className="memory-verse">{"हर पल आपकी यादें हमारे साथ हैं"}</p>
                    </div>

                    <div className="blessings-divider">
                      <span /><span className="bd-diamond" /><span />
                    </div>

                    <div className="blessings-block">
                      <div className="memory-icon">{"✨"}</div>
                      <p className="memory-heading blessings-heading">WITH THE LOVING BLESSINGS OF</p>
                      <GoldDashes count={5} />
                      <p className="memory-name">Shri Devendra Dutta Mishra Ji</p>
                      <p className="memory-name">Smt. Savitri Mishra Ji</p>
                      <p className="memory-relation">(Nana-Nani)</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="memory-block">
                      <div className="memory-icon">{"🙏"}</div>
                      <p className="memory-heading">IN LOVING MEMORY OF</p>
                      <GoldDashes count={5} />
                      <p className="memory-name">Late Shri Chandra Shekhar Tiwari</p>
                      <p className="memory-relation">(Dada)</p>
                      <p className="memory-verse" style={{ marginTop: 12 }} />
                      <p className="memory-name">Late Shri Hari Nath Pandey</p>
                      <p className="memory-name">Late Smt. Madhuri Pandey</p>
                      <p className="memory-relation">(Nana-Nani)</p>
                      <p className="memory-verse">{"हर पल आपकी यादें हमारे साथ हैं"}</p>
                    </div>

                    <div className="blessings-divider">
                      <span /><span className="bd-diamond" /><span />
                    </div>

                    <div className="blessings-block">
                      <div className="memory-icon">{"✨"}</div>
                      <p className="memory-heading blessings-heading">WITH THE LOVING BLESSINGS OF</p>
                      <GoldDashes count={5} />
                      <p className="memory-name">Smt. Rama Devi Tiwari</p>
                      <p className="memory-relation">(Dadi)</p>
                    </div>
                  </>
                )}
              </div>
              <FloralDivider />
            </Reveal>
          </section>

          {/* ── CLOSING — Saptapadi blessing ── */}
          <footer className="closing">
            <Reveal>
              <div className="closing-mandala">
                <Image src="/images/mandala.png" alt="Mandala" width={120} height={120} className="mandala-img" />
              </div>
              <p className="mantra-text">{"समानी व आकूतिः समाना हृदयानि वः।"}</p>
              <p className="label-green closing-promise">A SACRED UNION</p>
              <GoldDashes />
              <p className="blessing-hindi">
                {"दो परिवारों का मिलन, दो दिलों का संगम,"}<br />
                {"आपके आशीर्वाद से सजेगा इनका हर आने वाला कल।"}
              </p>
              <div className="closing-family">
                <GoldDashes count={5} />

                {(variant === "wedding-reception" || variant === "reception") ? (
                  <>
                    <p className="family-closing-label" style={{ marginTop: 12, marginBottom: 4 }}>{"विनीत"}</p>
                    <p className="family-member-name" style={{ marginBottom: 0 }}>{"डॉ. कृष्ण कुमार पाण्डेय"}</p>
                    <div className="family-closing-columns">
                      <div className="family-closing-left">
                        <p className="family-closing-label" style={{ marginTop: 20 }}>{"सस्नेह एवं सादर"}</p>
                        <div className="family-members-group">
                          <p className="family-member-name">{"अनिल कुमार पाण्डेय"}</p>
                          <p className="family-member-name">{"संजय कुमार पाण्डेय"}</p>
                          <p className="family-member-name">{"राजीव कुमार पाण्डेय"}</p>
                        </div>
                      </div>
                      <div className="family-closing-right">
                        <p className="family-closing-label" style={{ marginTop: 20 }}>{"सस्नेह आग्रह"}</p>
                        <div className="family-members-group">
                          <p className="family-member-name">{"अंकित, अंकुर, अर्पित, हर्षित, आशु, सौरभ, चब्बी, चिनू, निष्ठा पाण्डेय, आद्या, अक्षत, आरना, निमेष एवं कौस्तुभ"}</p>
                        </div>
                      </div>
                    </div>
                    <p className="family-collective">{"एवं समस्त पाण्डेय परिवार"}</p>
                  </>
                ) : (
                  <>
                    <p className="family-closing-label" style={{ marginTop: 12, marginBottom: 4 }}>{"विनीत"}</p>
                    <p className="family-member-name" style={{ marginBottom: 0 }}>{"श्री कमलेश चन्द्र तिवारी"}</p>
                    <div className="family-closing-columns">
                      <div className="family-closing-left">
                        <p className="family-closing-label" style={{ marginTop: 20 }}>{"सस्नेह एवं सादर"}</p>
                        <div className="family-members-group">
                          <p className="family-member-name">{"डॉ. राजेश कुमार तिवारी, राकेश, अरुण, डॉ. रतन, बृजेश, प्रदीप, रजत, प्रमोद, प्रवीण, आशीष, संदीप"}</p>
                        </div>
                      </div>
                      <div className="family-closing-right">
                        <p className="family-closing-label" style={{ marginTop: 20 }}>{"सस्नेह आग्रह"}</p>
                        <div className="family-members-group">
                          <p className="family-member-name">{"अतुल, रोहित, जीतू, निवेश, मानस, अपूर्व, निलेश, आयुष, शानू, रित्विक, आदि, ओम, आरव, सोम, गौरी, मिनी, रिद्धिमा, अवन"}</p>
                        </div>
                      </div>
                    </div>
                    <p className="family-collective">{"एवं समस्त तिवारी परिवार"}</p>
                  </>
                )}
              </div>

              <GoldDashes />
              <p className="blessing-footer">
                {"आपकी उपस्थिति और आशीर्वाद इनके इस नए सफ़र को और भी ख़ास बनाएँगे।"}
              </p>
            </Reveal>
          </footer>
        </motion.div>
      )}
    </main>
  );
}
