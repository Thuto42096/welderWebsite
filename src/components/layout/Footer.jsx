import { Link } from 'react-router-dom';
import { BUSINESS, NAV_LINKS, WHATSAPP_URL } from '../../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="metal-bg border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xl" style={{ fontFamily: 'Barlow Condensed, Impact, sans-serif' }}>KM</span>
              </div>
              <div>
                <p className="text-white font-black text-xl leading-none" style={{ fontFamily: 'Barlow Condensed, Impact, sans-serif', letterSpacing: '0.05em' }}>KARABO M</p>
                <p className="text-orange-500 text-xs font-bold tracking-widest">WELDING</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional welding services across Johannesburg. Built tough, built right — every weld guaranteed.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
              >
                <span>💬</span> WhatsApp Us
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="border border-zinc-600 hover:border-orange-500 text-gray-300 hover:text-orange-500 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-orange-500 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${BUSINESS.phone}`} className="text-gray-400 hover:text-orange-500 text-sm flex items-center gap-2 transition-colors">
                  <span>📞</span> {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 text-sm flex items-center gap-2 transition-colors">
                  <span>💬</span> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`} className="text-gray-400 hover:text-orange-500 text-sm flex items-center gap-2 transition-colors">
                  <span>✉️</span> {BUSINESS.email}
                </a>
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span>📍</span> {BUSINESS.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs">
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Professional Welding Services · Johannesburg, South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}

