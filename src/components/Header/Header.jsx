import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdSearch, MdKeyboardArrowDown, MdLanguage, MdPerson, MdSettings, MdLogout } from 'react-icons/md';
import './Header.css';

const languages = [
  { code: 'en', label: 'Eng (US)' },
  { code: 'fr', label: 'French (FR)' },
  { code: 'es', label: 'Spanish (ES)' },
];

export default function Header({ title = 'Dashboard', onSignOut }) {
  const navigate = useNavigate();
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [profileOpen, setProfileOpen] = useState(false);
  const langRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>

      <div className="header-search">
        <MdSearch className="search-icon" />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="header-right">
        {/* Language Dropdown */}
        <div className="header-lang-wrapper" ref={langRef}>
          <div className="header-lang" onClick={() => setLangOpen(!langOpen)}>
            <MdLanguage className="text-lg text-primary" />
            <span>{selectedLang.label}</span>
            <MdKeyboardArrowDown className={`dropdown-arrow ${langOpen ? 'open' : ''}`} />
          </div>
          {langOpen && (
            <div className="dropdown-menu lang-dropdown">
              {languages.map((lang) => (
                <div
                  key={lang.code}
                  className={`dropdown-item ${selectedLang.code === lang.code ? 'active' : ''}`}
                  onClick={() => { setSelectedLang(lang); setLangOpen(false); }}
                >
                  {lang.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="header-profile-wrapper" ref={profileRef}>
          <div className="header-profile" onClick={() => setProfileOpen(!profileOpen)}>
            <div className="avatar">M</div>
            <div className="header-profile-info">
              <span className="name">Musefiq</span>
              <span className="role">Admin</span>
            </div>
            <MdKeyboardArrowDown className={`dropdown-arrow text-gray-400 ${profileOpen ? 'open' : ''}`} />
          </div>
          {profileOpen && (
            <div className="dropdown-menu profile-dropdown">
              <div className="dropdown-profile-header">
                <div className="avatar">M</div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">Musefiq</div>
                  <div className="text-xs text-gray-400">musefiq@dabang.com</div>
                </div>
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item" onClick={() => { setProfileOpen(false); navigate('/settings'); }}>
                <MdPerson className="dropdown-item-icon" /> My Profile
              </div>
              <div className="dropdown-item" onClick={() => { setProfileOpen(false); navigate('/settings'); }}>
                <MdSettings className="dropdown-item-icon" /> Settings
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item text-red-500" onClick={() => { setProfileOpen(false); onSignOut?.(); }}>
                <MdLogout className="dropdown-item-icon" /> Sign Out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
