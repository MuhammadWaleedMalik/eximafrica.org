"use client";

import React from 'react';
import Link from 'next/link';
import { Search, Globe, LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { FaYoutube, FaLinkedinIn, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="w-full bg-white font-sans sticky top-0 z-50 shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-gray-100 py-2 hidden lg:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-[11px] font-bold text-gray-500 uppercase tracking-wider">
          <div className="flex items-center space-x-1">
            <span>THE HUB</span>
            <span className="font-normal">FOR AFRICAN TRADE</span>
          </div>
          <div className="flex items-center space-x-6">
            {!user ? (
              <>
                <Link href="/login" className="hover:text-red-700 flex items-center">
                  <span className="text-red-700 mr-1">»</span> LOGIN
                </Link>
                <Link href="/signup" className="hover:text-red-700 flex items-center">
                  <span className="text-red-700 mr-1">»</span> SIGNUP
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2 text-red-700">
                  <UserIcon className="w-3 h-3" />
                  <span>HELLO, {user.name.toUpperCase()}</span>
                </div>
                {user.role === 'admin' && (
                  <Link href="/admin/dashboard" className="hover:text-red-700 flex items-center">
                    <LayoutDashboard className="w-3 h-3 mr-1" /> DASHBOARD
                  </Link>
                )}
                <button 
                  onClick={logout}
                  className="hover:text-red-700 flex items-center cursor-pointer uppercase font-bold"
                >
                  <LogOut className="w-3 h-3 mr-1" /> LOGOUT
                </button>
              </>
            )}
            <div className="h-4 w-[1px] bg-gray-200"></div>
            <Link href="/importers-buyers" className="hover:text-red-700 flex items-center">
              <span className="text-red-700 mr-1">»</span> FOR IMPORTERS & BUYERS
            </Link>
            <Link href="/exporters-suppliers" className="hover:text-red-700 flex items-center">
              <span className="text-red-700 mr-1">»</span> FOR EXPORTERS & SUPPLIERS
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-full border-2 border-gray-400 group-hover:border-red-700 transition-colors">
            <Globe className="w-8 h-8 text-gray-500 group-hover:text-red-700 transition-colors" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-red-700">E</span>xim
            </span>
            <span className="text-2xl font-bold tracking-tighter -mt-1">
              <span className="text-red-700">A</span>frica
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-[13px] font-bold text-gray-800 tracking-wide">
          <Link href="/" className="hover:text-red-700 transition-colors uppercase">Home</Link>
          <Link href="/benefits" className="hover:text-red-700 transition-colors uppercase">Benefits</Link>
          <Link href="/agoa" className="hover:text-red-700 transition-colors uppercase">Agoa</Link>
          <Link href="/gsp" className="hover:text-red-700 transition-colors uppercase">Gsp</Link>
          <Link href="/events" className="hover:text-red-700 transition-colors uppercase">Events</Link>
          <Link href="/products" className="hover:text-red-700 transition-colors uppercase">Products</Link>
          <Link href="/news" className="hover:text-red-700 transition-colors uppercase">News</Link>
          <Link href="/contact" className="hover:text-red-700 transition-colors uppercase">Contact</Link>
        </nav>

        {/* Social Icons & Search */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 border-r border-gray-200 pr-4 mr-4 hidden sm:flex">
            <Link href="#" className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-red-700 hover:text-white transition-all text-gray-500 rounded-sm">
              <FaYoutube className="w-3.5 h-3.5" />
            </Link>
            <Link href="#" className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-red-700 hover:text-white transition-all text-gray-500 rounded-sm">
              <FaLinkedinIn className="w-3.5 h-3.5" />
            </Link>
            <Link href="#" className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-red-700 hover:text-white transition-all text-gray-500 rounded-sm">
              <FaFacebookF className="w-3.5 h-3.5" />
            </Link>
            <Link href="#" className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-red-700 hover:text-white transition-all text-gray-500 rounded-sm">
              <FaTwitter className="w-3.5 h-3.5" />
            </Link>
            <Link href="#" className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-red-700 hover:text-white transition-all text-gray-500 rounded-sm">
              <FaInstagram className="w-3.5 h-3.5" />
            </Link>
          </div>
          <button className="p-2 text-red-700 hover:scale-110 transition-transform">
            <Search className="w-6 h-6 stroke-[3px]" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
