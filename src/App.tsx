import { useState, useEffect, useCallback } from 'react';
import type { PageRoute, Vehicle } from './data/fleetData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { OffersPage } from './pages/OffersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { BookingModal, type BookingDefaults } from './components/BookingModal';

const VALID_PAGES: PageRoute[] = ['home', 'fleet', 'offers', 'about', 'contact'];

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getPageFromHash());
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDefaults, setBookingDefaults] = useState<BookingDefaults | undefined>(
    undefined
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBooking = useCallback((defaults?: BookingDefaults) => {
    setSelectedVehicle(null);
    setBookingDefaults(defaults);
    setBookingOpen(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFB] text-[#111318]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectVehicle={setSelectedVehicle}
            onBookVehicle={handleOpenBooking}
          />
        )}

        {activePage === 'fleet' && (
          <FleetPage
            onSelectVehicle={setSelectedVehicle}
            onBookVehicle={handleOpenBooking}
          />
        )}

        {activePage === 'offers' && (
          <OffersPage
            onBookOffer={(options) => handleOpenBooking(options)}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onBook={(vehicle) => handleOpenBooking({ vehicleId: vehicle.id })}
      />

      <BookingModal
        isOpen={bookingOpen}
        defaults={bookingDefaults}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
