import { Link } from 'react-router';
import { Home, Search } from 'lucide-react';
import { Button } from '../components/ui/button';

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-9xl font-bold text-[#18355f] mb-4">404</div>
          <h1 className="text-4xl font-bold text-[#18355f] mb-4">Page Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            Looks like this page has been sent off! The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/">
              <Button size="lg" className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                <Home className="mr-2" size={20} />
                Go to Homepage
              </Button>
            </Link>
            <Link to="/team">
              <Button size="lg" variant="outline">
                View Team
              </Button>
            </Link>
          </div>
          <div className="mt-12 pt-8 border-t">
            <p className="text-gray-600 mb-4">Quick Links:</p>
            <div className="flex flex-wrap gap-4 justify-center text-sm">
              <Link to="/fixtures" className="text-[#18355f] hover:text-[#cc9f4b]">
                Fixtures
              </Link>
              <Link to="/news" className="text-[#18355f] hover:text-[#cc9f4b]">
                News
              </Link>
              <Link to="/tickets" className="text-[#18355f] hover:text-[#cc9f4b]">
                Tickets
              </Link>
              <Link to="/shop" className="text-[#18355f] hover:text-[#cc9f4b]">
                Shop
              </Link>
              <Link to="/contact" className="text-[#18355f] hover:text-[#cc9f4b]">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
