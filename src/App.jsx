// src/App.jsx
import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import LandingPage from './components/LandingPage.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

function App() {
  const [loading, setLoading] = useState(true);

  const finishLoading = () => setLoading(false);

  if (loading) {
    return <LoadingScreen finishLoading={finishLoading} />;
  }

  return (
    <>
      <Navbar />
      <LandingPage />
      <WhatsAppButton />
    </>
  );
}

export default App;