'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navigation({ children }) {
  const navItems = [
    { name: 'Order Online', url: '#order' },
    { name: 'Reservation', url: '#reservation' },
    { name: 'Contact', url: '#contact' },
    { name: 'About', url: '#about' },
  ];

  const [menuShow, setMenuShow] = useState(false);
  const pathname = usePathname();

  const showMenus = () => {
    setMenuShow(prev => !prev);
  };

  // Auto-close menu on route change
  useEffect(() => {
    setMenuShow(false);
  }, [pathname]);

  // Optional: Auto-close on resize for desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuShow(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="container-fluid " >
      <header className={"fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md text-white px-6 py-4 "}>
        <nav className=" border-b border-gray-200 px-4 py-3 md:flex md:items-center md:justify-between">
          <div className="flex justify-between items-center w-full md:w-auto">
            <div className="flex items-center space-x-3 ">
              <Image src="/images/adayLogo.png" alt="Aday Logo" width={100} height={50} className="rounded-full" />
              <h1 className="text-transparent bg-clip-text bg-gradient-to-br from-green-400 via-yellow-500 to-red-500 text-5xl font-bold">Adey Restaurant</h1>
            </div>
            <button
              onClick={showMenus}
              className="md:hidden text-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          <ul
            className={`mt-3 md:mt-0 md:flex space-y-2 md:space-y-0 md:space-x-6 text-gray-700 ${
              menuShow ? '' : 'hidden md:flex'
            }`}
          >
            {navItems.map(navItem => (
              <li
                key={navItem.name}
                className="shadow-2xl bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 px-4 py-2 rounded-md hover:scale-110 hover:ease-linear duration-200 hover:bg-gradient-to-b hover:from-green-500 hover:via-yellow-500 hover:to-red-500"
              >
                <Link href={navItem.url} className="font-serif font-bold text-black">
                  {navItem.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div className={'bg-yellow-700 h-40 md:hidden'}>
      </div>
      <main className={'mt-0'}>{children}</main>

    </div>
  );
}