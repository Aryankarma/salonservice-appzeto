import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './module/user/pages/HomePage';
import { AtSalonPage } from './module/user/pages/AtSalonPage';
import { AtHomePage } from './module/user/pages/AtHomePage';
import { BookingsPage } from './module/user/pages/BookingsPage';
import { ShopPage } from './module/user/pages/ShopPage';
import { BottomNav } from './module/user/components/BottomNav';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/at-salon" element={<AtSalonPage />} />
          <Route path="/at-home" element={<AtHomePage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/shop" element={<ShopPage />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
