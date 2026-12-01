import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import BookingModal from './components/BookingModal';
import Home from './pages/Home';
import Story from './pages/Story';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <>
      <Navbar onOpenBooking={openBooking} />
      <Routes>
        <Route path="/" element={<Home onOpenBooking={openBooking} />} />
        <Route path="/story" element={<Story onOpenBooking={openBooking} />} />
      </Routes>
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </>
  );
}

export default App;
