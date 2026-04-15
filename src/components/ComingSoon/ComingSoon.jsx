import { useState } from 'react';
import { MdRocketLaunch, MdNotifications } from 'react-icons/md';
import './ComingSoon.css';

export default function ComingSoon({ pageName }) {
  const [showSnackbar, setShowSnackbar] = useState(false);

  const handleNotify = () => {
    setShowSnackbar(true);
    setTimeout(() => setShowSnackbar(false), 3000);
  };

  return (
    <div className="coming-soon">
      <div className="coming-soon-icon">
        <MdRocketLaunch />
      </div>
      <span className="page-label">{pageName}</span>
      <h2>Coming Soon</h2>
      <p>
        We&apos;re working hard to bring you something amazing.
        Stay tuned for updates!
      </p>
      <button className="notify-btn" onClick={handleNotify}>Notify Me</button>

      <div className={`snackbar ${showSnackbar ? 'snackbar-visible' : ''}`}>
        <MdNotifications className="snackbar-icon" />
        <span>We&apos;ll notify you once we&apos;re back!</span>
      </div>
    </div>
  );
}
