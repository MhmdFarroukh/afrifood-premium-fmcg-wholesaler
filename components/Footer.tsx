import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_INFO, NAV_ITEMS } from "../constants";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-afri-black text-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        {/* Top */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-12 md:gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <h3 className="text-2xl font-bold text-white">AFRIFOOD.</h3>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-400">
              Market leader in global Fast Moving Consumer Goods (FMCG)
              commerce. Established in DR Congo in 2017.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h4>
            <ul className="mt-6 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-stone-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 md:col-start-9">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Contact Us
            </h4>

            <div className="mt-6 space-y-3 text-sm text-stone-400">
              <p className="max-w-sm leading-relaxed">{CONTACT_INFO.address}</p>

              {/* email on its own line */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block text-white/90 hover:text-white transition-colors"
              >
                {CONTACT_INFO.email}
              </a>

              {/* phone on its own line */}
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                className="block hover:text-white transition-colors"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-stone-800 py-6 text-xs text-stone-500">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <p>&copy; {new Date().getFullYear()} AFRIFOOD. All rights reserved.</p>
            <p className="md:text-right">Premium FMCG Wholesale & Logistics</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
