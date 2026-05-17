import useReveal from '../hooks/useReveal';
import { thumbnails, testimonials, faqs, contact } from '../data';
import { useState } from 'react';

function ThumbnailGrid() {
  const ref = useReveal();

  const images = [
    '/images/thumb1.jpg',
    '/images/thumb2.jpg',
    '/images/thumb3.jpg',
  ];

  return (
    <div className="thumb-section">
      <div ref={ref} className="reveal">
        <span className="sec-tag">My Work</span>

        <h2 className="sec-title">
          THUMBNAIL
          <br />
          DESIGNS
        </h2>

        <p className="sec-sub">
          Click-worthy thumbnails — pulled directly from my edited videos.
        </p>
      </div>

      <div
        className="thumb-grid"
        style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className={`thumb-item reveal d${i + 1}`}
            ref={useReveal()}
          >
            <img src={img} alt={`Thumbnail ${i + 1}`} />

            <div className="thumb-overlay">
              <span className="thumb-type">YouTube Thumbnail</span>
              <span className="thumb-name">
                Thumbnail {i + 1}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  return (
  <div className="stats-bar">

  <div className="marquee">

    <div className="marquee-track">

      <span>SHORT FORM</span>
      <span>LONG FORM</span>
      <span>THUMBNAIL</span>
      <span>WEBSITE</span>
      <span>1M+ VIEWS GENERATED</span>

      <span>SHORT FORM</span>
      <span>LONG FORM</span>
      <span>THUMBNAIL</span>
      <span>WEBSITE</span>
      <span>1M+ VIEWS GENERATED</span>

    </div>

  </div>

</div>
  );
}

function Testimonials() {
  const ref = useReveal();
  return (
    <div className="test-section">
      <div ref={ref} className="reveal">
        <span className="sec-tag">Social Proof</span>
        <div className="test-header">
          <h2 className="sec-title" style={{marginBottom:0}}>TESTIMONIALS</h2>
          <div className="test-rating">
            <div className="stars">{'★★★★★'.split('').map((s,i)=><span key={i} className="star">{i<4?'★':'☆'}</span>)}</div>
            <span className="rating-num">4.5</span>
          </div>
        </div>
      </div>
      <div className="test-grid">
        {testimonials.map((t, i) => (
          <div key={t.id} className={`test-card reveal d${i+1}`} ref={useReveal()}>
            <div className="test-avatar">{t.avatar ? <img src={t.avatar} alt={t.name} /> : '👤'}</div>
            <div className="test-text">"{t.text}"</div>
            <div className="test-name">{t.name}</div>
            <div className="test-handle">{t.handle}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const ref = useReveal();
  return (
    <div className="faq-section">
      <div ref={ref} className="reveal" style={{textAlign:'center'}}>
        <span className="sec-tag">Questions</span>
        <h2 className="sec-title">FAQ</h2>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <div key={i} className={`faq-item ${open===i?'open':''}`}>
            <div className="faq-q" onClick={() => setOpen(open===i?null:i)}>
              <span className="faq-q-text">{f.q}</span>
              <span className="faq-icon">+</span>
            </div>
            <div className={`faq-a ${open===i?'open':''}`}>
              <div className="faq-a-inner">{f.a}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const ref = useReveal();
  return (
    <div className="contact-section">

  <div ref={ref} className="reveal contact-inner">

    <div className="contact-glow" />

    <h2>
      LET'S <span>WORK</span>
      <br />
      TOGETHER
    </h2>

    <p>
      Have a project? Reach out — I'm available for short form edits,
      long form videos, thumbnails & creator branding.
    </p>

    <div className="contact-links">

      <a
        className="clink"
        href="https://wa.me/919973881409"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="clink-icon">💬</span>

        <div>
          <div className="clink-lbl">WhatsApp</div>

          <div className="clink-val">
            +91 99738 81409
          </div>
        </div>
      </a>

      <a
        className="clink"
        href="https://instagram.com/neil__oo7"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="clink-icon">📸</span>

        <div>
          <div className="clink-lbl">Instagram</div>

          <div className="clink-val">
            @neil__oo7
          </div>
        </div>
      </a>

      <a
        className="clink"
        href="mailto:nihalchauhan150@gmail.com"
      >
        <span className="clink-icon">📧</span>

        <div>
          <div className="clink-lbl">Email</div>

          <div className="clink-val">
            nihalchauhan150@gmail.com
          </div>
        </div>
      </a>

    </div>

  </div>

</div>
  );
}

export default function Home({ onNav }) {
  const r1 = useReveal(), r2 = useReveal(), r3 = useReveal(), r4 = useReveal();
  return (
    <>
      {/* HERO */}
    <div className="hero-section">

  <div className="hero-bg" />
  <div className="hero-bg2" />

  <div className="football-ball" />

        <div className="hero-inner">
          <div ref={r1} className="reveal d1 hero-available"><span className="hero-dot" />Open to new projects</div>
          <div className="hero-avatar-wrap reveal d2" ref={r2}>
            <div className="hero-avatar">
  <img src="/images/profile.jpg" alt="Nihal" />
</div>
            <div className="hero-ring" />
          </div>
          <h1 ref={r3} className="reveal d3">NIHAL</h1>
          <p ref={r4} className="reveal d4 hero-desc">
            Video editor, thumbnail designer & YT strategist. I make content that holds attention — from the hook to the end screen.
          </p>
          <div className="reveal d5 hero-btns" ref={useReveal()}>
            <button className="btn-primary" onClick={() => onNav('work')}>See My Work</button>
            <a
  className="btn-secondary"
  href="https://wa.me/919973881409"
  target="_blank"
  rel="noopener noreferrer"
>
  GET IN TOUCH 
</a>
          </div>
        </div>
      </div>

      <Stats />
      <ThumbnailGrid />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
