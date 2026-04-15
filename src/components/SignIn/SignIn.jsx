import { MdLock } from 'react-icons/md';
import './SignIn.css';

export default function SignIn({ onSignIn }) {
  return (
    <div className="sign-in-page">
      <div className="sign-in-card">
        <div className="sign-in-logo">D</div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MdLock className="lock-icon" />
        </div>
        <h2>Welcome to Dabang</h2>
        <p className="subtitle">Sign in to access your dashboard and manage everything in one place.</p>
        <button className="sign-in-btn" onClick={onSignIn}>
          Sign In
        </button>
      </div>
    </div>
  );
}
