import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ConsentBanner from './components/ConsentBanner';
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Support from './pages/Support';
import AccountDeletion from './pages/AccountDeletion';
import Download from './pages/Download';
import Story from './pages/Story';
import NotFound from './pages/NotFound';
import './App.css';

function Shell() {
  // The /story scroll-world is a full-bleed, immersive experience with its own
  // top bar/nav built by the engine — suppress the site chrome so it isn't
  // duplicated or overlapping the fixed stage.
  const immersive = useLocation().pathname === '/story';
  return (
    <div className="App min-h-screen" style={{ background: "var(--bg)", color: "var(--ink)" }}>
      {!immersive && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<Story />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/support" element={<Support />} />
          <Route path="/account-deletion" element={<AccountDeletion />} />
          <Route path="/download" element={<Download />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!immersive && <Footer />}
      <ConsentBanner />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Shell />
    </Router>
  );
}

export default App;
