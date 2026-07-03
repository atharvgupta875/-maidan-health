import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CtaFooter from '../components/CtaFooter';
import { useEffect } from 'react';

const PageTransition = ({ children, locationKey }: { children: React.ReactNode, locationKey: string }) => (
  <div key={locationKey} className="animate-page-in" style={{ animationDuration: '0.6s' }}>
    {children}
  </div>
);

export default function RootLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to top on route change
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Intercept all #appointment anchor/button clicks globally
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href="#appointment"]');
      if (anchor) {
        e.preventDefault();
        navigate('/appointment');
      }
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [navigate]);

  const handleOpenBooking = () => {
    navigate('/appointment');
  };

  return (
    <div className="bg-black min-h-screen overflow-x-hidden flex flex-col">
      <div id="main-content" />
      <Navbar onOpenBooking={handleOpenBooking} />
      
      <main className="flex-1">
        <PageTransition locationKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <CtaFooter />
    </div>
  );
}
