import { useState, useEffect } from 'react';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Home   from './pages/Home';
import Work   from './pages/Work';
import './index.css';

const TABS = [
  { key: 'home', label: 'Portfolio' },
  { key: 'work', label: 'Video Work' },
];

export default function App() {
  const [page, setPage] = useState('home');

  // scroll to top on page change
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [page]);

  return (
    <>
      <Loader />
      <Cursor />

      {/* NAV */}
      <nav>
        <div className="nav-logo" onClick={() => setPage('home')}>NIHAL</div>
        <div className="nav-links">
          {TABS.map(t => (
            <a key={t.key} href="#!" className={page === t.key ? 'active' : ''} onClick={e => { e.preventDefault(); setPage(t.key); }}>
              {t.label}
            </a>
          ))}
          <a
  href="https://wa.me/919973881409"
  target="_blank"
  rel="noopener noreferrer"
>
  Contact
</a>

</div>

<a
  className="nav-cta"
  href="https://wa.me/919973881409"
  target="_blank"
  rel="noopener noreferrer"
>
  Hire Me
</a>
      </nav>

      {/* PAGE TABS — visible below hero */}
      {page !== 'home' && (
        <div className="page-tabs">
          {TABS.map(t => (
            <button key={t.key} className={`page-tab ${page === t.key ? 'on' : ''}`} onClick={() => setPage(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
      )}

      <div className="page">
        {page === 'home' && <Home onNav={setPage} />}
        {page === 'work' && <Work />}
      </div>

      <footer>
        <div className="footer-logo">NIHAL</div>
        <div className="footer-copy">Open to collabs & projects · 2025</div>
      </footer>
    </>
  );
}
