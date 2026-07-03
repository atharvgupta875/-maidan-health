import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl md:text-9xl font-heading italic text-white/10 select-none mb-6">404</h1>
      <h2 className="text-3xl md:text-4xl font-heading italic text-white mb-4">Page Not Found</h2>
      <p className="text-white/50 font-body font-light text-sm max-w-md mx-auto mb-10">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal-dark text-white rounded-full px-8 py-4 text-sm font-body font-medium transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/25 hover:-translate-y-0.5"
      >
        <Home className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
}
