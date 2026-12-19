import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Gamepad2,
  ShieldCheck,
  Heart,
  Eye,
  Target,
  Users,
  MessageCircle,
} from 'lucide-react'

const values = [
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'شفافیت در ارائه اطلاعات، قیمت‌ها و شرایط خرید، یکی از اصول اصلی گیمینو است.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsibility',
    description:
      'تلاش می‌کنیم تجربه‌ای مطمئن و مسئولانه برای کاربران خود فراهم کنیم.',
  },
  {
    icon: Heart,
    title: 'Customer Respect',
    description:
      'احترام به کاربران و توجه به نیازهای آن‌ها، بخشی از هویت گامینو است.',
  },
  {
    icon: Gamepad2,
    title: 'Gaming Passion',
    description:
      'علاقه به دنیای بازی‌ها، انگیزه اصلی ما برای ساخت این مجموعه است.',
  },
]

const services = [
  'فروش بازی‌های PlayStation 5',
  'ارائه اطلاعات و مشخصات بازی‌ها',
  'معرفی ظرفیت‌های مختلف بازی‌ها',
  'ارتباط مستقیم برای راهنمایی و خرید',
]

function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090f] text-gray-300">

      {/* HERO */}
      <section className="relative flex min-h-[480px] items-center justify-center px-6 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(143,13,186,0.16),_transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-5 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs tracking-widest text-purple-300">
            ABOUT GAMINO
          </span>

          <h1 className="text-5xl font-black text-white md:text-7xl">
            More Than
            <span className="mt-2 block bg-gradient-to-r from-[#a42bd0] to-[#1196ad] bg-clip-text text-transparent">
              Just Gaming
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
            گیمینو با هدف ایجاد تجربه‌ای ساده‌تر و شفاف‌تر
            برای علاقه‌مندان به دنیای بازی‌های ویدیویی شکل گرفته است.
          </p>

          <Link
            to="/games"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8f0dba] to-[#1196ad] px-7 py-3 font-semibold text-white transition-transform hover:scale-105"
          >
            Explore Games
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <span className="text-sm font-semibold tracking-widest text-[#a42bd0]">
            WHO WE ARE
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            درباره گیمینو
          </h2>

          <p className="mt-6 leading-9 text-gray-400">
            GAMINO یک مجموعه فعال در زمینه معرفی و فروش بازی‌های
            PlayStation 5 است که تلاش می‌کند دسترسی به اطلاعات
            بازی‌ها و فرآیند خرید آن‌ها را ساده‌تر کند.
          </p>

          <p className="mt-4 leading-9 text-gray-400">
            ما باور داریم تجربه خرید یک بازی باید تا حد امکان
            واضح، قابل فهم و بدون پیچیدگی باشد.
          </p>
        </div>

        <div className="relative flex aspect-square items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-[#171020] to-[#0d1820]">
          <div className="absolute h-64 w-64 rounded-full bg-purple-700/20 blur-[90px]" />
          <img
              src="images/favicon.png"
              alt=""
              loading="lazy"
              className="mx-auto w-full max-w-60 drop-shadow-[0_0_40px_rgba(143,13,186,0.4)] md:max-w-xs"
            />
          <span className="absolute bottom-8 text-xs tracking-[0.4em] text-gray-500">
            GAMINO GAMING GROUP
          </span>
        </div>
      </section>

      {/* MISSION */}
      <section className="border-y border-white/5 bg-[#0d0d15] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <Target size={42} className="mx-auto text-[#1196ad]" />

          <h2 className="mt-5 text-3xl font-bold text-white">
            ماموریت ما
          </h2>

          <p className="mt-6 text-lg leading-9 text-gray-400">
            مأموریت ما فراهم کردن فضایی ساده و قابل دسترس
            برای مشاهده، بررسی و خرید بازی‌های مورد علاقه شماست.
            می‌خواهیم انتخاب و خرید بازی، تجربه‌ای راحت‌تر باشد.
          </p>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <span className="text-sm font-semibold tracking-widest text-[#1196ad]">
            WHAT WE OFFER
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white">
            خدمات گیمینو
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-2xl border border-white/5 bg-[#11111a] p-6 transition-colors hover:border-purple-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-[#a42bd0]">
                <Gamepad2 size={21} />
              </div>

              <p className="text-sm leading-7 text-gray-300">
                {service}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#0d0d15] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-sm font-semibold tracking-widest text-[#a42bd0]">
              OUR VALUES
            </span>

            <h2 className="mt-4 text-3xl font-bold text-white">
              اصول و ارزش‌های ما
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/5 bg-[#11111a] p-6 transition-all hover:-translate-y-1 hover:border-[#1196ad]/40"
                >
                  <Icon size={30} className="text-[#1196ad]" />

                  <h3 className="mt-5 font-bold text-white">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>


      {/* FOUNDER */}
      <section className="border-y border-white/5 bg-[#0d0d15] px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold tracking-widest text-[#a42bd0]">
            THE FOUNDER
          </span>

          <div className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10">
            <Users size={38} className="text-[#a42bd0]" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-white">
            Hirad Hamrangi
          </h2>

          <p className="mt-2 text-sm text-[#1196ad]">
            Founder & Project Owner
          </p>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            گیمینو با ایده و تلاش هیراد همرنگی شکل گرفته است.
            او بنیان‌گذار این پروژه است و مسیر توسعه و پیشرفت
            آن را دنبال می‌کند.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(17,150,173,0.12),_transparent_65%)]" />

        <div className="relative mx-auto max-w-2xl">
          <MessageCircle
            size={38}
            className="mx-auto text-[#1196ad]"
          />

          <h2 className="mt-6 text-3xl font-bold text-white">
            آماده اید؟
          </h2>

          <p className="mt-5 leading-8 text-gray-400">
            بازی بعدی خودت رو در گیمینو پیدا کن.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/games"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8f0dba] to-[#1196ad] px-7 py-3 font-semibold text-white transition-transform hover:scale-105"
            >
              مشاهده بازی‌ها
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://t.me/Gaminochanel"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-7 py-3 text-white transition-colors hover:border-[#1196ad]"
            >
              ارتباط با ما
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}

export default About
