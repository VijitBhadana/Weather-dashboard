import { Link, useLocation } from 'react-router-dom';
import { Cloud, TrendingUp, MapPin, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

//  IMPORT LOCATION SERVICE
import { getLocation } from '../services/weatherService';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  //  DYNAMIC LOCATION STATE
  const [locationInfo, setLocationInfo] = useState({
    city: 'Detecting...',
    country: '',
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  //  FETCH LOCATION ON LOAD
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const loc = await getLocation();

        setLocationInfo({
          city: loc.city,
          country: loc.country,
        });

      } catch (error) {
        console.error('Location error:', error);
        setLocationInfo({
          city: 'Location blocked',
          country: '',
        });
      }
    };

    fetchLocation();
  }, []);

  const navItems = [
    { path: '/', label: 'Current Weather', icon: Cloud },
    { path: '/historical', label: 'Historical Data', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-center h-16">

            {/* LOGO + LOCATION */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Cloud className="w-6 h-6 text-white" />
              </div>

              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Weather Dashboard
                </h1>

                {/*  DYNAMIC LOCATION */}
                <div className="flex items-center text-xs text-gray-500">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>
                    {locationInfo.city}
                    {locationInfo.country && `, ${locationInfo.country}`}
                  </span>
                </div>
              </div>
            </div>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex space-x-1">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    location.pathname === path
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{label}</span>
                </Link>
              ))}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* MOBILE NAV */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === path
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main>{children}</main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              Weather Dashboard - Powered by Open-Meteo API
            </p>
            <p className="text-xs mt-2">
              Real-time weather data and forecasts
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}