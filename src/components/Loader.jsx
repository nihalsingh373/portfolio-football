import { useState, useEffect } from 'react';
export default function Loader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    setTimeout(() => setDone(true), 1800);
    setTimeout(() => setGone(true), 2400);
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${done ? 'done' : ''}`}>
      <div className="loader-name">NIHAL</div>
      <div className="loader-bar" />
    </div>
  );
}
