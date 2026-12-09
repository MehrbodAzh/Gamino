
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#09090f] text-white">

      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[350px] w-[350px] rounded-full bg-[#8f0dba]/20 blur-[110px] sm:h-[500px] sm:w-[500px]" />
        <div className="absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#1196ad]/20 blur-[110px] sm:h-[500px] sm:w-[500px]" />
        <div className="absolute left-[40%] top-[35%] h-72 w-72 rounded-full bg-[#67008a]/20 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main Layout */}
      <div className="relative mx-auto flex min-h-[600px] max-w-7xl flex-col items-center justify-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:min-h-[720px] md:flex-row-reverse md:justify-between md:gap-8 md:py-24 lg:px-8">

        {/* Game Scene */}
        <div className="relative flex h-[320px] w-full max-w-[600px] shrink-0 items-center justify-center sm:h-[460px] md:h-[480px] md:w-1/2">

          <div className="absolute h-[230px] w-[230px] rounded-[45%] bg-gradient-to-br from-[#8f0dba]/30 via-[#67008a]/20 to-[#1196ad]/30 blur-2xl sm:h-[380px] sm:w-[380px]" />

          <div className="absolute h-[250px] w-[250px] rounded-full border border-[#1196ad]/20 sm:h-[430px] sm:w-[430px]" />
          <div className="absolute h-[190px] w-[190px] rounded-full border border-[#8f0dba]/20 sm:h-[330px] sm:w-[330px]" />

          {/* GTA VI */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <img
              src="/images/games/GtaVI.jpg"
              alt="Grand Theft Auto VI"
              className="hero-cover h-[220px] w-[150px] rounded-2xl border border-white/15 object-cover shadow-[0_25px_80px_rgba(143,13,186,0.35)] sm:h-[340px] sm:w-[230px]"
            />
          </div>

          {/* FC 27 */}
          <div className="absolute left-[3%] top-[10%] z-10 rotate-[-14deg] transition duration-500 hover:z-30 hover:rotate-[-8deg] sm:left-[8%]">
            <img
              src="/images/games/FC27.jpg"
              alt="FC 27"
              className="hero-cover h-[145px] w-[100px] rounded-xl border border-white/10 object-cover opacity-90 shadow-[0_20px_60px_rgba(7,96,112,0.35)] sm:h-[260px] sm:w-[175px]"
            />
          </div>

          {/* The Last of Us */}
          <div className="absolute bottom-[8%] right-[2%] z-10 rotate-[15deg] transition duration-500 hover:z-30 hover:rotate-[8deg] sm:right-[4%]">
            <img
              src="/images/games/TheLastOfUsPartI.jpg"
              alt="The Last of Us Part I"
              className="hero-cover h-[145px] w-[100px] rounded-xl border border-white/10 object-cover opacity-90 shadow-[0_20px_60px_rgba(103,0,138,0.35)] sm:h-[260px] sm:w-[175px]"
            />
          </div>

          {/* Floating Light */}
          <div className="absolute right-[18%] top-[10%] h-3 w-3 rounded-full bg-[#1196ad] shadow-[0_0_30px_10px_rgba(17,150,173,0.30)]" />
          <div className="absolute bottom-[15%] left-[12%] h-2 w-2 rounded-full bg-[#8f0dba] shadow-[0_0_25px_10px_rgba(143,13,186,0.25)]" />

          {/* Glass Label */}
          <div className="absolute bottom-0  left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-white/10 bg-[#15151e]/70 px-4 py-3 backdrop-blur-xl sm:px-5">
            <p className="text-[10px] tracking-[0.2em] font-['Vazirmatn']  text-gray-400 sm:text-xs sm:tracking-[0.25em]">
              دنیای گیم <span className="text-[#1196ad]">/</span> بدون محدودیت
            </p>
          </div>
        </div>

        {/* Text Content */}
        <div className="relative z-10 w-full max-w-xl text-center md:w-1/2 md:text-right">

          <div className="mb-6 inline-flex  font-['Vazirmatn'] items-center gap-2 rounded-full border border-[#1196ad]/20 bg-[#1196ad]/5 px-4 py-2 text-sm text-[#1196ad] backdrop-blur-xl sm:mb-8">
            <Sparkles size={16} />
            گیمینو | GAMINO
          </div>

          <h1 className="text-3xl font-['Vazirmatn']  font-black leading-[1.6] sm:text-5xl sm:leading-[1.5] lg:text-7xl">
            کامل ترین گیم شاپ
            <br />
            <span className="bg-gradient-to-l from-[#1196ad] via-[#8f0dba] to-[#b44be0] bg-clip-text text-transparent">
              تو ایران ماییم!
            </span>
          </h1>

          <p className="mx-auto font-['Vazirmatn'] mt-6 max-w-lg text-sm leading-8 text-gray-400 sm:mt-8 sm:text-base md:mx-0 md:text-lg">
            مرجع معرفی و انتخاب بازی‌های پلی‌استیشن.
بازی‌های موردعلاقه‌تان را بررسی کنید و پیش از خرید، اطلاعات موردنیاز را در اختیار داشته باشید.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex  font-['Vazirmatn'] flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 md:justify-start">

            <Link
              to="/games"
              className="group inline-flex  font-['Vazirmatn'] items-center justify-center gap-3 rounded-xl bg-gradient-to-l from-[#67008a] to-[#8f0dba] px-6 py-4 text-sm font-bold shadow-[0_10px_40px_rgba(143,13,186,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(143,13,186,0.40)] sm:px-7 sm:text-base"
            >
              مشاهده بازی‌ها
              <ArrowLeft size={19} className="transition group-hover:-translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="inline-flex font-['Vazirmatn'] items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-semibold text-gray-300 backdrop-blur-md transition duration-300 hover:border-[#1196ad]/50 hover:bg-[#1196ad]/5 hover:text-[#1196ad] sm:px-7 sm:text-base"
            >
              درباره گیمینو
            </Link>

          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#1196ad]/40 to-transparent" />

    </section>
  )
}

export default Hero
