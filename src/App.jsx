import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GamesList from './components/GameList';
import TopUpProcess from './components/TopUpProcess';
import JokiService from './components/JokiService';
import PaymentMethods from './components/PaymentMethods';
import About from './components/About';
import Footer from './components/Footer';


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 font-sans">
      <Header />
      <Hero />
      <GamesList />
      <TopUpProcess />
      <JokiService />
      <PaymentMethods />
      <About />
      <Footer />
    </div>
  );
}

export default App;