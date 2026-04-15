import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import ComingSoon from './components/ComingSoon/ComingSoon';
import SignIn from './components/SignIn/SignIn';
import './App.css';

const pageLabels = {
  dashboard: 'Dashboard',
  leaderboard: 'Leaderboard',
  order: 'Order',
  products: 'Products',
  'sales-report': 'Sales Report',
  messages: 'Messages',
  settings: 'Settings',
};

function AppLayout({ onSignOut }) {
  const location = useLocation();
  const segment = location.pathname.split('/').filter(Boolean)[0] || 'dashboard';
  const title = pageLabels[segment] || 'Dashboard';

  return (
    <div className="dashboard-layout">
      <Sidebar onSignOut={onSignOut} />
      <div className="main-area">
        <Header title={title} onSignOut={onSignOut} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leaderboard" element={<ComingSoon pageName="Leaderboard" />} />
            <Route path="/order" element={<ComingSoon pageName="Order" />} />
            <Route path="/products" element={<ComingSoon pageName="Products" />} />
            <Route path="/sales-report" element={<ComingSoon pageName="Sales Report" />} />
            <Route path="/messages" element={<ComingSoon pageName="Messages" />} />
            <Route path="/settings" element={<ComingSoon pageName="Settings" />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const navigate = useNavigate();

  const handleSignOut = () => {
    setIsLoggedIn(false);
    navigate('/sign-in');
  };

  const handleSignIn = () => {
    setIsLoggedIn(true);
    navigate('/dashboard');
  };

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/sign-in" element={<SignIn onSignIn={handleSignIn} />} />
        <Route path="*" element={<Navigate to="/sign-in" replace />} />
      </Routes>
    );
  }

  return <AppLayout onSignOut={handleSignOut} />;
}

export default App;
