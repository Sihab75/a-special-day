import { useEffect, useRef, useState } from "react";

// PERSONALIZE YOUR GIFT HERE — update the names, messages, and optional audio paths.
const gift = {
  friendName: "Your Friend",
  yourName: "Your Name",
  subtitle: "Today is a little brighter because the world got you.",
  letter:
    "I hope today brings you the same warmth and happiness you so effortlessly bring to the people around you. You deserve all the gentle, lovely things life has to offer—not just today, but in every season ahead. Thank you for being exactly who you are. I’m so grateful our paths crossed, and I hope this next year is full of little moments that make your heart feel at home.",
  finalMessage:
    "No matter where life takes us, I’ll always be cheering for you. I hope you never forget how loved, appreciated, and wonderfully one-of-a-kind you are. Happy birthday — here’s to another year of becoming even more you. ❤️",
  musicPath: "", // Example: "/music/birthday-song.mp3"
  voiceMessagePath: "", // Example: "/music/voice-message.mp3"
  previewImage: "", // Optional local image for sharing, e.g. "/photos/birthday-preview.jpg"
};

const hearts = [
  { left: "7%", delay: "0s", duration: "12s", size: "14px" },
  { left: "19%", delay: "4s", duration: "15s", size: "10px" },
  { left: "38%", delay: "1.5s", duration: "13s", size: "12px" },
  { left: "59%", delay: "6s", duration: "16s", size: "9px" },
  { left: "78%", delay: "2.5s", duration: "14s", size: "13px" },
  { left: "92%", delay: "8s", duration: "12s", size: "10px" },
];

const confettiPieces = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 7) * 0.08}s`,
  duration: `${1.6 + (index % 5) * 0.16}s`,
  color: ["#bd777d", "#e7b6a7", "#f0d7b4", "#fff4e9", "#d99ca0"][index % 5],
  rotate: `${(index * 47) % 360}deg`,
}));

function HeartMark({ className = "" }) {
  return <span aria-hidden="true" className={`heart-mark ${className}`}>♥</span>;
}

function AudioPlayer({ src, label, loop = false }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const togglePlayback = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      return;
    }

    setError(false);
    try {
      await audioRef.current.play();
    } catch {
      setPlaying(false);
      setError(true);
    }
  };

  return (
    <div className={`audio-player ${playing ? "audio-playing" : ""}`}>
      <audio
        ref={audioRef}
        src={src}
        loop={loop}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }}
      />
      <button className="audio-toggle" onClick={togglePlayback} aria-label={`${playing ? "Pause" : "Play"} ${label}`}>
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
        <span>{playing ? `Playing ${label}` : `Play ${label}`}</span>
        <span className="audio-bars" aria-hidden="true"><i /><i /><i /></span>
      </button>
      {error && <span className="audio-error" role="status">Couldn’t load this audio file. Check its path.</span>}
    </div>
  );
}

function App() {
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [candleBlown, setCandleBlown] = useState(false);
  const [cakeCelebration, setCakeCelebration] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const envelopeTimer = useRef(null);
  const cakeCelebrationTimer = useRef(null);
  const envelopeButtonRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!gift.previewImage) return;
    const imageUrl = new URL(gift.previewImage, window.location.href).href;
    [
      { attribute: "property", name: "og:image" },
      { attribute: "name", name: "twitter:image" },
    ].forEach(({ attribute, name }) => {
      let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }
      tag.content = imageUrl;
    });
  }, []);

  useEffect(() => () => {
    window.clearTimeout(envelopeTimer.current);
    window.clearTimeout(cakeCelebrationTimer.current);
  }, []);

  useEffect(() => {
    envelopeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const scrollToLetter = () => document.querySelector("#letter")?.scrollIntoView({ behavior: "smooth" });
  const openGift = () => {
    setEnvelopeOpening(true);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
    envelopeTimer.current = window.setTimeout(() => setGiftOpened(true), delay);
  };
  const celebrateFinalSurprise = () => {
    if (!surpriseOpen) setCelebrationKey((key) => key + 1);
    setSurpriseOpen(!surpriseOpen);
  };
  return (
    <>
      {!giftOpened && (
        <div className={`envelope-gate ${envelopeOpening ? "envelope-opening" : ""}`} role="dialog" aria-modal="true" aria-label="Your birthday gift">
          <div className="envelope-content">
            <p className="eyebrow">a little something, just for you</p>
            <div className="envelope-art" aria-hidden="true">
              <span className="envelope-heart">♥</span>
              <span className="envelope-letter" />
              <span className="envelope-body" />
              <span className="envelope-flap" />
            </div>
            <p className="envelope-to">To {gift.friendName}, with love</p>
            <button ref={envelopeButtonRef} className="button button-primary envelope-button" onClick={openGift} disabled={envelopeOpening}>
              {envelopeOpening ? "Opening with love..." : "Open Your Birthday Gift"} <span aria-hidden="true">♥</span>
            </button>
            <p className="envelope-note">a small reminder of how much you matter</p>
          </div>
        </div>
      )}

      <div className={`gift-site ${giftOpened ? "gift-site-open" : ""}`} aria-hidden={!giftOpened} inert={!giftOpened}>
        <div className="floating-hearts" aria-hidden="true">
          {hearts.map((heart) => (
            <span key={heart.left} style={{ "--left": heart.left, "--delay": heart.delay, "--duration": heart.duration, "--size": heart.size }}>♥</span>
          ))}
        </div>
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Back to the beginning">a little wish for you <HeartMark /></a>
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-controls="main-navigation" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}>
            <span /><span />
          </button>
          <nav id="main-navigation" className={mobileMenuOpen ? "navigation-open" : ""} aria-label="Main navigation">
            <a href="#letter" onClick={() => setMobileMenuOpen(false)}>A note</a>
            <a href="#surprise" onClick={() => setMobileMenuOpen(false)}>The surprise</a>
          </nav>
        </header>

        <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> a little celebration of you <span /></p>
            <h1>Happy Birthday,<br /><em>{gift.friendName}</em><span className="heading-heart">♥</span></h1>
            <p className="hero-subtitle">{gift.subtitle}</p>
            <button className="button button-primary" onClick={scrollToLetter}>
              Open your surprise <span aria-hidden="true">→</span>
            </button>
            <p className="hero-signoff">made with love, just for you</p>
          </div>
          <div className="hero-art" aria-label="An illustrated birthday cake surrounded by flowers">
            <div className="art-sun" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <span className="art-sparkle sparkle-one">✳</span>
            <span className="art-sparkle sparkle-two">✦</span>
            <span className="art-sparkle sparkle-three">✧</span>
            <span className="art-flower flower-one">✿</span>
            <span className="art-flower flower-two">❀</span>
            <span className="art-flower flower-three">✿</span>
            <div className={`cake ${candleBlown ? "cake-candle-blown" : ""}`}>
              <button
                className={`candle ${candleBlown ? "candle-blown" : ""}`}
                onClick={() => {
                  if (candleBlown) return;
                  setCandleBlown(true);
                  setCakeCelebration(true);
                  window.clearTimeout(cakeCelebrationTimer.current);
                  cakeCelebrationTimer.current = window.setTimeout(() => setCakeCelebration(false), 2100);
                }}
                aria-label={candleBlown ? "The candle is blown out" : "Blow out the birthday candle"}
                disabled={candleBlown}
              ><i /></button>
              <div className="cake-top"><span>♥</span></div>
              <div className="cake-middle"><i /><i /><i /></div>
              <div className="cake-bottom"><i /><i /><i /></div>
              <div className="cake-plate" />
            </div>
            <span className="art-caption">a wish just for you</span>
            {cakeCelebration && <div className="confetti-burst" aria-hidden="true">{confettiPieces.map((piece, index) => <i key={index} style={{ "--left": piece.left, "--delay": piece.delay, "--duration": piece.duration, "--piece-color": piece.color, "--rotate": piece.rotate }} />)}</div>}
            <p className={`wish-message ${candleBlown ? "wish-visible" : ""}`} aria-live="polite">{candleBlown ? "Make a Wish! ❤️" : ""}</p>
            {candleBlown && <button className="cake-replay" onClick={() => { setCandleBlown(false); setCakeCelebration(false); window.clearTimeout(cakeCelebrationTimer.current); }}>Light it again</button>}
          </div>
          <a className="scroll-cue" href="#letter" aria-label="Scroll to your birthday message"><span /> scroll a little</a>
        </section>

        <section className="letter-section section-pad reveal" id="letter">
          <div className="section-heading">
            <p className="eyebrow">from my heart to yours</p>
            <h2>A Little Message <em>For You</em></h2>
          </div>
          <article className="letter-card">
            <span className="letter-ornament" aria-hidden="true">“</span>
            <p className="letter-greeting">Dear {gift.friendName},</p>
            <p className="letter-copy">{gift.letter}</p>
            <p className="letter-closing">With all my love,</p>
            <p className="letter-signature">{gift.yourName} <HeartMark /></p>
            <span className="letter-stamp" aria-hidden="true">for<br />you</span>
          </article>
        </section>

        {gift.voiceMessagePath && (
          <section className="voice-section section-pad reveal" aria-labelledby="voice-heading">
            <div className="section-heading">
              <p className="eyebrow">a little hello, in my own voice</p>
              <h2 id="voice-heading">A Message <em>For You</em></h2>
              <p className="section-intro">Whenever you want to hear it, this is here for you.</p>
            </div>
            <AudioPlayer src={gift.voiceMessagePath} label="voice message" />
          </section>
        )}

        <section className={`final-section reveal ${surpriseOpen ? "final-celebrating" : ""}`} id="surprise">
          <div className="final-flower flower-left" aria-hidden="true">✿</div>
          <div className="final-flower flower-right" aria-hidden="true">❀</div>
          <p className="eyebrow">before you go...</p>
          <h2>One Last <em>Thing...</em></h2>
          <p className="final-intro">There’s one more little thing I want you to know.</p>
          <button className="button button-light" onClick={celebrateFinalSurprise} aria-expanded={surpriseOpen}>
            {surpriseOpen ? "Keep this close" : "Click for a Surprise"} <span aria-hidden="true">♥</span>
          </button>
          {surpriseOpen && <div className="final-confetti" key={celebrationKey} aria-hidden="true">{confettiPieces.map((piece, index) => <i key={index} style={{ "--left": piece.left, "--delay": piece.delay, "--duration": piece.duration, "--piece-color": piece.color, "--rotate": piece.rotate }} />)}</div>}
          <div className={`hidden-message ${surpriseOpen ? "message-open" : ""}`} aria-hidden={!surpriseOpen}>
            <div className="message-inner">
              <span className="message-heart">♥</span>
              <p>{gift.finalMessage}</p>
              <span className="message-signoff">always in your corner ✨</span>
            </div>
          </div>
        </section>
        </main>

        <footer className="site-footer">
          <p>Made with a whole lot of love <HeartMark /></p>
          <p>Happy birthday, {gift.friendName}.</p>
        </footer>
        <a className="back-to-top" href="#home" aria-label="Back to top">↑</a>

      </div>
      {gift.musicPath && giftOpened && <div className="music-player"><AudioPlayer src={gift.musicPath} label="birthday music" loop /></div>}
    </>
  );
}

export default App;
