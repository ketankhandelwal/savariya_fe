import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LangProvider } from './contexts/LangContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingLayout from './components/BookingLayout';
import Amenities from './components/Amenities';
import Location from './components/Location';
import Contact from './components/Contact';
import CancellationPolicy from './components/CancellationPolicy';
import PropertyPolicy from './components/PropertyPolicy';
import Footer from './components/Footer';
import BookingPage from './components/BookingPage';
import './App.css';

function AppContent() {
  const [cart, setCart] = useState({});
  const [page, setPage] = useState('home');

  const addBed = (room) =>
    setCart((c) => ({ ...c, [room.id]: { room, qty: (c[room.id]?.qty ?? 0) + 1 } }));

  const removeBed = (room) =>
    setCart((c) => {
      const qty = (c[room.id]?.qty ?? 0) - 1;
      if (qty <= 0) { const n = { ...c }; delete n[room.id]; return n; }
      return { ...c, [room.id]: { room, qty } };
    });

  const deleteRoom = (id) =>
    setCart((c) => { const n = { ...c }; delete n[id]; return n; });

  if (page === 'booking') {
    return (
      <BookingPage
        cart={cart}
        onBack={() => { setPage('home'); window.scrollTo(0, 0); }}
      />
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BookingLayout
          cart={cart}
          onAdd={addBed}
          onRemove={removeBed}
          onDelete={deleteRoom}
          onBookNow={() => { setPage('booking'); window.scrollTo(0, 0); }}
        />
        <Amenities />
        <Location />
        <Contact />
        <CancellationPolicy />
        <PropertyPolicy />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <AppContent />
      </LangProvider>
    </ThemeProvider>
  );
}
