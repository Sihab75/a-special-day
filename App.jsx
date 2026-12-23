import { useEffect, useState } from "react";

// PERSONALIZE YOUR GIFT HERE — update these details, messages, photos, and memories.
const gift = {
  friendName: "Your Friend",
  yourName: "Your Name",
  subtitle: "Today is a little brighter because the world got you.",
  letter:
    "I hope today brings you the same warmth and happiness you so effortlessly bring to the people around you. You deserve all the gentle, lovely things life has to offer—not just today, but in every season ahead. Thank you for being exactly who you are. I’m so grateful our paths crossed, and I hope this next year is full of little moments that make your heart feel at home.",
  finalMessage:
    "No matter where life takes us, I’ll always be cheering for you. I hope you never forget how loved, appreciated, and wonderfully one-of-a-kind you are. Happy birthday — here’s to another year of becoming even more you. ❤️",
  photos: [
    { image: "", caption: "A favorite little moment", date: "A day to remember" },
    { image: "", caption: "The kind of day that stays", date: "One for the heart" },
    { image: "", caption: "More memories, please", date: "Our story continues" },
  ],
  memories: [
    { date: "A little beginning", title: "Where our friendship began", note: "Replace this sample with the story of how we first met." },
    { date: "A moment to keep", title: "One of our favorite days", note: "Add a real moment that still makes you smile." },
    { date: "Still laughing", title: "The story we always retell", note: "Swap in a funny memory only the two of us know." },
    { date: "And many more", title: "Here’s to what comes next", note: "There are so many lovely memories still ahead." },
  ],
};

const hearts = [
  { left: "7%", delay: "0s", duration: "12s", size: "14px" },
  { left: "19%", delay: "4s", duration: "15s", size: "10px" },
  { left: "38%", delay: "1.5s", duration: "13s", size: "12px" },
  { left: "59%", delay: "6s", duration: "16s", size: "9px" },
  { left: "78%", delay: "2.5s", duration: "14s", size: "13px" },
  { left: "92%", delay: "8s", duration: "12s", size: "10px" },
];

function HeartMark({ className = "" }) {
  return <span aria-hidden="true" className={`heart-mark ${className}`}>♥</span>;
}

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [surpriseOpen, setSurpriseOpen] = useState(false);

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
    if (!selectedPhoto) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("modal-open");
    };
  }, [selectedPhoto]);

  const scrollToLetter = () => document.querySelector("#letter")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <div className="floating-hearts" aria-hidden="true">
        {hearts.map((heart) => (
          <span key={heart.left} style={{ "--left": heart.left, "--delay": heart.delay, "--duration": heart.duration, "--size": heart.size }}>♥</span>
        ))}
      </div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Back to the beginning">a little love note <HeartMark /></a>
        <nav aria-label="Main navigation">
          <a href="#letter">A note</a>
          <a href="#memories">Memories</a>
          <a href="#surprise">The surprise</a>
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
            <div className="cake">
              <div className="candle"><i /></div>
              <div className="cake-top"><span>♥</span></div>
              <div className="cake-middle"><i /><i /><i /></div>
              <div className="cake-bottom"><i /><i /><i /></div>
              <div className="cake-plate" />
            </div>
            <span className="art-caption">a wish just for you</span>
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

        <section className="gallery-section section-pad reveal" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">little pieces of forever</p>
            <h2>Beautiful <em>Memories</em></h2>
            <p className="section-intro">Some moments are too lovely not to keep close.</p>
          </div>
          <div className="photo-grid">
            {gift.photos.map((photo, index) => (
              <button
                className={`photo-card photo-card-${index + 1}`}
                key={`${photo.caption}-${index}`}
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`View photo: ${photo.caption}`}
              >
                <span className={`photo-art photo-art-${index + 1}`}>
                  {photo.image
                    ? <img src={photo.image} alt={photo.caption} />
                    : <span className="photo-placeholder"><span className="placeholder-sun" /><span className="placeholder-hill hill-back" /><span className="placeholder-hill hill-front" /><span className="placeholder-heart">♥</span><span className="placeholder-label">your photo<br />goes here</span></span>}
                  <span className="photo-zoom" aria-hidden="true">↗</span>
                </span>
                <span className="photo-caption"><strong>{photo.caption}</strong><small>{photo.date}</small></span>
              </button>
            ))}
          </div>
          <p className="gallery-note"><HeartMark /> Tip: add your photos in the <code>gift.photos</code> list near the top of <code>App.jsx</code>.</p>
        </section>

        <section className="timeline-section section-pad reveal" id="memories">
          <div className="section-heading">
            <p className="eyebrow">our story, in little moments</p>
            <h2>Things Worth <em>Remembering</em></h2>
            <p className="section-intro">These are gentle placeholders—make them yours with the moments only you know.</p>
          </div>
          <div className="timeline">
            {gift.memories.map((memory, index) => (
              <article className={`timeline-item timeline-item-${index % 2}`} key={`${memory.title}-${index}`}>
                <span className="timeline-dot"><HeartMark /></span>
                <p className="timeline-date">{memory.date}</p>
                <h3>{memory.title}</h3>
                <p>{memory.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-section reveal" id="surprise">
          <div className="final-flower flower-left" aria-hidden="true">✿</div>
          <div className="final-flower flower-right" aria-hidden="true">❀</div>
          <p className="eyebrow">before you go...</p>
          <h2>One Last <em>Thing...</em></h2>
          <p className="final-intro">There’s one more little thing I want you to know.</p>
          <button className="button button-light" onClick={() => setSurpriseOpen((open) => !open)} aria-expanded={surpriseOpen}>
            {surpriseOpen ? "Keep this close" : "Click for a Surprise"} <span aria-hidden="true">♥</span>
          </button>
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

      {selectedPhoto && (
        <div className="photo-modal" role="dialog" aria-modal="true" aria-label={selectedPhoto.caption} onClick={() => setSelectedPhoto(null)}>
          <button className="modal-close" onClick={() => setSelectedPhoto(null)} aria-label="Close photo">×</button>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            {selectedPhoto.image
              ? <img src={selectedPhoto.image} alt={selectedPhoto.caption} />
              : <div className="modal-placeholder"><span>♥</span><p>Your photo will look lovely here.</p></div>}
            <p>{selectedPhoto.caption} <span>— {selectedPhoto.date}</span></p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
