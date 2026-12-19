import { Link } from 'react-router-dom'
import { ArrowUp, ExternalLink } from 'lucide-react'

const footerLinks = [
  { to: '/', label: 'خانه' },
  { to: '/games', label: 'بازی‌ها' },
  { to: '/guide', label: 'راهنمای خرید' },
  { to: '/reviews', label: 'نظرات کاربران' },
  { to: '/about', label: 'درباره ما' },
]

const socialLinks = [
  { href: 'https://github.com/MehrbodAzh/Gamino', label: 'GitHub' },
  { href: 'https://t.me/Gaminochanel', label: 'Telegram' },
]

function Footer() {
  return (
    <footer className="relative bg-[#09090f] px-6 pt-12 pb-5 text-gray-400">
      {/* خط گرادیانتی بالای فوتر */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-[#8f0dba] to-[#1196ad]" />

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[2fr_1fr]">
        <div>
          <h3 className="bg-linear-to-r from-[#8f0dba] to-[#1196ad] bg-clip-text text-2xl font-bold text-transparent">
            Gamino
          </h3>

          <p className="mt-3 max-w-md leading-7">
            بازی‌های PS5 رو ببین، نسخه‌ها و قیمت‌ها رو مقایسه کن و برای خرید
            با ما در ارتباط باش.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm transition-colors hover:text-[#1196ad]"
              >
                {link.label}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav
          aria-label="پیوندهای فوتر"
          className="flex flex-col items-start gap-2.5"
        >
          <h4 className="mb-1 text-sm font-semibold text-white">
            دسترسی سریع
          </h4>

          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative transition-colors hover:text-white after:absolute after:-bottom-0.5 after:start-0 after:h-0.5 after:w-0 after:bg-[#1196ad] after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm">
        <p>© {new Date().getFullYear()} Gamino. تمامی حقوق محفوظ است.</p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 transition-colors hover:border-[#1196ad] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1196ad]"
        >
          <ArrowUp size={14} aria-hidden="true" />
          بازگشت به بالا
        </button>
      </div>

      {/* Developer credit */}
      <div className="mx-auto mt-5 max-w-6xl text-center">
        <span className="text-[9px] tracking-wide text-gray-700">
          Crafted by Mehrbod Azhirdost
        </span>
      </div>
    </footer>
  )
}

export default Footer
