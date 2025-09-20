'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-brand">
          My App
        </Link>
        
        <div className="nav-links">
          <Link 
            href="/" 
            className={`nav-link ${pathname === '/' ? 'nav-link-active' : ''}`}
          >
            Главная
          </Link>
          <Link 
            href="/calendar" 
            className={`nav-link ${pathname === '/calendar' ? 'nav-link-active' : ''}`}
          >
            Календарь
          </Link>
          <Link 
            href="/todo" 
            className={`nav-link ${pathname === '/todo' ? 'nav-link-active' : ''}`}
          >
            Список задач
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;