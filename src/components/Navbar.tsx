
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  House,
  Gamepad2,
  BookOpen,
  Info,
  MessageSquare,
  Search,
  LogIn,
  UserRound,
  Menu,
  X,
} from 'lucide-react'

const navItems = [
  { title: 'خانه', path: '/', icon: House },
  { title: 'بازی‌ها', path: '/games', icon: Gamepad2 },
  { title: 'راهنمای خرید', path: '/guide', icon: BookOpen },
  { title: 'درباره ما', path: '/about', icon: Info },
  { title: 'رضایت مشتریان', path: '/reviews', icon: MessageSquare },
]

type NavbarProps = {
  isAuthenticated?: boolean
}

function Navbar({ isAuthenticated = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      dir="rtl"
      className="relative z-50 w-full border-b border-white/10 bg-[#17151d] text-white"
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="images/favicon.png"
            alt="Gamino"
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />

          <span className="font-['Orbitron'] text-lg font-black tracking-wider sm:text-xl">
            GAMINO
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden font-['Vazirmatn'] items-center gap-5 text-sm font-medium lg:flex xl:gap-6">
          {navItems.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-[#1196ad]'
                    : 'text-gray-300 hover:text-[#1196ad]'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{title}</span>
            </NavLink>
          ))}
        </div>

        {/* Desktop Search */}
        <div className="relative font-['Vazirmatn'] hidden xl:block">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="جستجوی بازی..."
            aria-label="جستجوی بازی"
            className="w-44 rounded-lg border border-transparent bg-[#292630] py-2 pl-3 pr-10 text-white outline-none transition placeholder:text-gray-400 focus:border-[#1196ad]"
          />
        </div>

        {/* Desktop Authentication */}
        <div className="hidden  lg:block">
          {isAuthenticated ? (
            <Link
              to="/profile"
              aria-label="پروفایل کاربری"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1196ad]/40 bg-[#1196ad]/10 text-[#1196ad] transition hover:bg-[#1196ad]/20"
            >
              <UserRound size={21} />
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center font-['Vazirmatn'] gap-2 rounded-lg bg-[#67008a] px-5 py-2 font-bold transition hover:bg-[#8f0dba]"
            >
              <LogIn size={18} />
              ورود
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-[#1196ad]/50 hover:text-[#1196ad] lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#17151d] px-4 pb-5 pt-3 lg:hidden">

          <div className="flex flex-col gap-2">
            {navItems.map(({ title, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#1196ad]/10 text-[#1196ad]'
                      : 'text-gray-300 hover:bg-white/5 hover:text-[#1196ad]'
                  }`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{title}</span>
              </NavLink>
            ))}
          </div>

          {/* Mobile Search */}
          <div className="relative mt-4">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="جستجوی بازی..."
              aria-label="جستجوی بازی"
              className="w-full rounded-lg border border-white/10 bg-[#292630] py-3 pl-3 pr-10 text-sm text-white outline-none transition placeholder:text-gray-400 focus:border-[#1196ad]"
            />
          </div>

          {/* Mobile Authentication */}
          {isAuthenticated ? (
            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#1196ad]/30 bg-[#1196ad]/10 py-3 font-bold text-[#1196ad]"
            >
              <UserRound size={19} />
              پروفایل کاربری
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#67008a] py-3 font-bold transition hover:bg-[#8f0dba]"
            >
              <LogIn size={19} />
              ورود به حساب
            </Link>
          )}

        </div>
      )}
    </nav>
  )
}

export default Navbar
