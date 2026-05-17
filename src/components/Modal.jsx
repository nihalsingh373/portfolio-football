import { useEffect } from 'react';
export default function Modal({ item, onClose }) {
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [onClose]);
  if (!item) return null;
  const isShort = item.type === 'short';
  return (
    <div className="modal-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal-box ${isShort ? 'portrait' : ''}`}>
        <button className="mclose" onClick={onClose}>✕</button>
        <div className={`mvideo ${isShort ? 'portrait' : ''}`}>
          <iframe src={`https://www.youtube.com/embed/${item.ytid}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; fullscreen" allowFullScreen title={item.title} />
        </div>
      </div>
    </div>
  );
}
