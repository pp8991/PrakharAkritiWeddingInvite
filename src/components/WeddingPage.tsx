"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Music2, Volume2, VolumeX, MapPin, CalendarDays, Heart, Sparkles } from "lucide-react";
import { wedding, variants, type EventKey } from "@/data/wedding";

type Variant = keyof typeof variants;

const assetExistsHint = "Add your own photo to public/images using the exact filename shown in ASSETS-README.md.";

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`photo-frame ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 700px) 90vw, 520px"
        className="photo"
        onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0"; }}
      />
      <div className="photo-fallback"><Sparkles size={24} /><span>YOUR PHOTO</span><small>{src.replace("/images/", "")}</small></div>
    </div>
  );
}

export default function WeddingPage({ variant }: { variant: Variant }) {
  const config = variants[variant];
  const selectedEvents = config.events.map((key) => wedding.events[key]);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const eventCount = selectedEvents.length;

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  }

  const links = [
    { href: "/main-event", label: "Main Event" },
    { href: "/complete-event", label: "Complete Celebration" },
    { href: "/reception", label: "Wedding & Reception" }
  ];

  return (
    <main>
      <audio ref={audioRef} src="/audio/wedding-song.mp3" loop preload="none" />
      <button className="music-button" onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"}>
        {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{musicOn ? "Music on" : "Play music"}</span>
      </button>

      {!opened && (
        <div className="opening">
          <div className="opening-ornament">❧</div>
          <p className="eyebrow">|| श्री गणेशाय नमः ||</p>
          <p className="opening-small">Together with the blessings of our families</p>
          <h1>{wedding.groom}<span className="amp">&</span>{wedding.bride}</h1>
          <p className="opening-subtitle">cordially invite you to celebrate their wedding</p>
          <div className="opening-date">21 — 22 FEBRUARY 2027</div>
          <button className="open-button" onClick={() => setOpened(true)}>Open Invitation <span>✦</span></button>
          <div className="opening-bottom">{wedding.hashtag}</div>
        </div>
      )}

      <div className={`site ${opened ? "site-visible" : "site-hidden"}`}>
        <header className="hero">
          <div className="hero-pattern" />
          <div className="hero-inner">
            <p className="eyebrow">|| श्री गणेशाय नमः ||</p>
            <p className="hero-kicker">A CELEBRATION OF LOVE & TOGETHERNESS</p>
            <h1>{wedding.groom}<span>&</span>{wedding.bride}</h1>
            <div className="gold-rule"><i>✦</i></div>
            <p className="hero-caption">With the blessings of our families,</p>
            <p className="hero-caption">we invite you to be a part of our beautiful beginning.</p>
            <div className="hero-date">21 · 22 FEBRUARY 2027</div>
            <Photo src="/images/couple-hero.jpg" alt="Prakhar and Akriti" className="hero-photo" />
            <p className="hashtag">{wedding.hashtag}</p>
          </div>
          <div className="corner corner-tl">❧</div><div className="corner corner-br">❧</div>
        </header>

        <section className="intro section-wrap">
          <p className="eyebrow">TWO HEARTS, ONE JOURNEY</p>
          <h2>A new chapter begins</h2>
          <div className="gold-rule"><i>♥</i></div>
          <p className="body-copy">Some journeys are written in the stars. Ours brought two families together and two hearts closer. We would be honoured to have you with us as we begin this beautiful new chapter.</p>
          <div className="parents-grid">
            <div><span>Groom's family</span><strong>{wedding.groomParents}</strong></div>
            <div><span>Bride's family</span><strong>{wedding.brideParents}</strong></div>
          </div>
        </section>

        <section className="events-section section-wrap">
          <p className="eyebrow">THE WEDDING FESTIVITIES</p>
          <h2>{config.label}</h2>
          <p className="section-subtitle">{config.subtitle}</p>
          <div className="gold-rule"><i>✦</i></div>
          <div className="events-grid">
            {selectedEvents.map((event, index) => (
              <motion.article
                className="event-card"
                key={event.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <Photo src={event.image} alt={`${event.title} celebration`} className="event-photo" />
                <div className="event-number">0{index + 1}</div>
                <h3>{event.title}</h3>
                <p className="event-date"><CalendarDays size={14} /> {event.date}</p>
                <p className="event-time">{event.time}</p>
                <p className="event-note">{event.note}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="venue-section">
          <div className="venue-inner">
            <p className="eyebrow">WE LOOK FORWARD TO WELCOMING YOU</p>
            <h2>Venue</h2>
            <div className="gold-rule"><i>✦</i></div>
            <MapPin size={23} strokeWidth={1.3} />
            <h3>{wedding.venue}</h3>
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Riddhi+Siddhi+Resort+Prayagraj+Uttar+Pradesh" target="_blank" rel="noreferrer">Get Directions ↗</a>
          </div>
        </section>

        <section className="share-section section-wrap">
          <p className="eyebrow">WITH LOVE FROM OUR FAMILIES</p>
          <h2>Save the date</h2>
          <p className="save-date">21 — 22 <span>February</span> 2027</p>
          <div className="gold-rule"><i>♥</i></div>
          <p className="body-copy">Your presence and blessings will make our celebrations even more special.</p>
          <p className="hashtag">{wedding.hashtag}</p>
        </section>

        <footer>
          <div className="footer-flower">❧</div>
          <p>With love,</p>
          <h2>{wedding.groom} & {wedding.bride}</h2>
          <p className="footer-small">MADE WITH LOVE · SHUBH VIVAH 2027</p>
          <nav className="variant-links" aria-label="Invitation versions">
            {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
        </footer>
      </div>
    </main>
  );
}
