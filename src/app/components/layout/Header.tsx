import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../ui/navigation-menu';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Team', path: '/team' },
    { name: 'Fixtures & Results', path: '/fixtures' },
    { name: 'Standings', path: '/standings' },
    { name: 'Tournaments', path: '/tournaments' },
    { name: 'News', path: '/news' },
    { name: 'Media', path: '/media' },
    { name: 'Fans', path: '/fans' },
    { name: 'Shop', path: '/shop' },
    { name: 'Tickets', path: '/tickets' },
    {
      name: 'Club',
      path: '/club',
      submenu: [
        { name: 'About', path: '/club' },
        { name: 'History', path: '/club/history' },
        { name: 'Sponsors', path: '/sponsors' },
        { name: 'Contact', path: '/contact' },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      {/* Top Bar */}
      <div className="bg-[#18355f] text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <span>📍 Mitunguu Stadium, Meru County</span>
              <span className="hidden md:inline">📧 info@mitunguuunited.com</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-[#cc9f4b] transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-[#cc9f4b] transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-[#cc9f4b] transition-colors">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#18355f] rounded-full flex items-center justify-center">
              <span className="text-[#cc9f4b] text-xl font-bold">MTG</span>
            </div>
            <div>
              <div className="font-bold text-lg text-[#18355f]">Mitunguu United FC</div>
              <div className="text-xs text-[#797470]">Pride of Meru</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              if (item.submenu) {
                return (
                  <div key={item.name} className="relative group">
                    <button
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
                        isActive(item.path)
                          ? 'bg-[#18355f] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {item.name}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div className="absolute left-0 mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <div className="py-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-[#18355f] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/tickets">
              <Button className="bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e]">
                Get Tickets
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => {
              if (item.submenu) {
                return (
                  <div key={item.name}>
                    <div className="font-medium text-gray-900 px-3 py-2">{item.name}</div>
                    <div className="pl-6 flex flex-col gap-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-[#18355f] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link to="/tickets" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-[#cc9f4b] hover:bg-[#b88d42] text-[#23201e] mt-4">
                Get Tickets
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
