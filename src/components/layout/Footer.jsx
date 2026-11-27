import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WaterLinkLogo } from '@/components/common';
import { ROUTES } from '@/utils/constants';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#123B5D] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <WaterLinkLogo inverted />
            <p className="text-xs leading-relaxed text-slate-300">
              One Platform. Every Water Need. Connecting residential communities, businesses,
              and industrial facilities with water service providers and technicians.
            </p>
            <p className="inline-block rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-[#39C6D8]">
              Frontend Marketplace Demo • Mock Data Only
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Marketplace
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-xs text-slate-300">
              <li>
                <Link to={ROUTES.PUBLIC.SERVICES} className="hover:text-white">
                  Explore Services
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.PROVIDERS} className="hover:text-white">
                  Find Providers
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.HOW_IT_WORKS} className="hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.ABOUT} className="hover:text-white">
                  About WaterLink
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Support &amp; Partners
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-xs text-slate-300">
              <li>
                <Link to={ROUTES.PUBLIC.REGISTER} className="hover:text-white">
                  Provider Registration
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.CONTACT} className="hover:text-white">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.ABOUT} className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PUBLIC.ABOUT} className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#39C6D8]" />
                <span>Indiranagar 100 Feet Road, Bengaluru 560038 (Demo HQ)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#39C6D8]" />
                <span>+91 80 4123 8890 (Demo Line)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#39C6D8]" />
                <span>support@waterlink.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} WaterLink Demo Platform. Simulated UI showcase.</p>
          <p>No live transactions, SMS, or external API calls are executed.</p>
        </div>
      </div>
    </footer>
  );
}
