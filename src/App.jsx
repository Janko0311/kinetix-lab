import { Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar';
import BookingModal from './components/BookingModal';
import Home from './pages/Home';
import Work from './pages/Work';
import Story from './pages/Story';

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <>
      <ScrollToTop />
      <Navbar onOpenBooking={openBooking} />
      <Routes>
        <Route path="/" element={<Home onOpenBooking={openBooking} />} />
        <Route path="/work" element={<Work onOpenBooking={openBooking} />} />
        <Route path="/story" element={<Story onOpenBooking={openBooking} />} />
      </Routes>
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </>
  );
}

export default App;
