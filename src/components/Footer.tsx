'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const Footer = () => {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/config')
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error('Footer config fetch error:', err));
  }, []);

  return (
    <footer className="bg-[#1A1A1A] text-gray-300 font-sans py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-12">
          {/* Column 1: Links */}
          <div>
            <ul className="space-y-4 text-sm font-semibold">
              <li>
                <Link href="/" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> EximAfrica Homepage
                </Link>
              </li>
              <li>
                <Link href="/exporters-suppliers" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> Exporters and Suppliers
                </Link>
              </li>
              <li>
                <Link href="/importers-buyers" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> Importers & Buyers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> Help & Contact Information
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: AGOA */}
          <div className="space-y-8">
            <ul className="space-y-4 text-sm font-semibold">
              <li>
                <Link href="/agoa-tools" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> AGOA Tools
                </Link>
              </li>
              <li>
                <Link href="/agoa-news" className="hover:text-red-600 flex items-center group">
                  <span className="text-red-700 mr-2 group-hover:translate-x-1 transition-transform">»</span> AGOA News & Updates
                </Link>
              </li>
            </ul>
            <div className="text-sm leading-relaxed max-w-xs">
              <p>
                AGOA legislation assists the economies of sub-Saharan Africa and improves economic relations between the U.S and the region.
              </p>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4 text-sm">
            <h4 className="font-bold text-white uppercase mb-4">{config?.siteName || 'EximAfrica Trade Platform'}</h4>
            <p className="font-bold">Contact Details</p>
            <address className="not-italic space-y-1 opacity-80">
              <p>{config?.address || '5 Kelpie St, Glen Austin AH, Midrand, South Africa'}</p>
            </address>
            <div className="pt-4">
              <p className="font-bold">
                Phone: <span className="text-red-700 font-bold">{config?.contactPhone || '+27 (0) 11 568 4423'}</span>
              </p>
              <p className="font-bold">
                Email: <span className="text-red-700 font-bold">{config?.contactEmail || 'contact@eximafrica.com'}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-[11px] opacity-60">
          <p>© Copyright {new Date().getFullYear()} {config?.siteName || 'EximAfrica Trade Platform'}. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">
            Website Designed and Maintained by <Link href="#" className="hover:text-white underline underline-offset-2">EximAfrica Digital</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
