import { useState } from 'react';
import PhoneCard from '../components/PhoneCard';
import Modal from '../components/Modal';
import useReveal from '../hooks/useReveal';
import { shorts, longVid } from '../data';

export default function Work() {
  const [modal, setModal] = useState(null);
  const r1 = useReveal(), r2 = useReveal();

  return (
    <>
      <Modal item={modal} onClose={() => setModal(null)} />

      <div className="video-section">

        {/* SHORT FORM */}
        <div ref={r1} className="reveal" style={{ marginBottom: 64 }}>
          <span className="sec-tag">Short Form · 9:16</span>
          <h2 className="sec-title" style={{ marginBottom: 8 }}>SHORT FORM<br />EDITS</h2>
          <p className="sec-sub" style={{ marginBottom: 40 }}>
            Reels, Shorts & TikToks — hook in the first 3 seconds, retention to the end.
          </p>
          <div className="shorts-grid">
            {shorts.map(s => <PhoneCard key={s.id} video={s} />)}
          </div>
        </div>

        {/* LONG FORM */}
        <div ref={r2} className="reveal">
          <span className="sec-tag">Long Form · 16:9</span>
          <h2 className="sec-title" style={{ marginBottom: 8 }}>LONG FORM<br />EDIT</h2>
          <p className="sec-sub" style={{ marginBottom: 40 }}>
            Full YouTube videos — storytelling, colour grading, retention editing.
          </p>
          <div style={{ maxWidth: 640 }}>
            <div className="long-card" onClick={() => setModal({ ...longVid, type: 'long' })}>
              <div className="long-thumb">
                <div className="long-thumb-inner">
                  {longVid.thumbnail ? (
                    <img
                      src={longVid.thumbnail}
                      alt={longVid.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                    />
                  ) : null}
                  <div className="long-ph" style={{ display: longVid.thumbnail ? 'none' : 'flex' }}>
                    <div className="long-ph-ring"><div className="long-ph-tri" /></div>
                    <div className="long-ph-label">{longVid.title}</div>
                  </div>
                </div>
                <div className="hover-play">
                  <div className="play-circle"><div className="play-tri" /></div>
                </div>
              </div>
              <div className="long-body">
                <div className="long-cat">Long Form · 16:9</div>
                <div className="long-title">{longVid.title}</div>
                <div className="long-sub">{longVid.sub}</div>
                <div className="long-tags">{longVid.tags.map(t => <span key={t} className="long-tag">{t}</span>)}</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
