import { useParams, Navigate, Link } from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'
import { useGames } from '../hooks/useGames'
import Spinner from '../components/Spinner'

function GameDetails() {
  const { slug } = useParams()
  const { games, loading, error } = useGames()

  if (loading) return <Spinner />

  if (error) {
    return (
      <main className="min-h-screen bg-[#09090f] px-4 py-20 text-center text-red-500">
        خطا: {error}
      </main>
    )
  }

  const game = games.find((item) => item.slug === slug)

  if (!game) {
    return <Navigate to="/games" replace />
  }

  return (
    <main className="min-h-screen bg-[#09090f] px-4 py-12 text-white sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-8 md:grid-cols-2 md:gap-12">

        {/* تصویر بازی */}
        <div className="mx-auto w-full max-w-md">
          <img
            src={game.image}
            alt={game.name}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
        </div>

        {/* اطلاعات بازی */}
        <div className="min-w-0 text-right">

          <p className="mb-3  text-sm text-[#1196ad] sm:mb-4 sm:text-base">
            {game.genre}
          </p>

          <h1 className="break-words text-3xl font-black sm:text-4xl lg:text-5xl">
            {game.name}
          </h1>

          {game.metacritic !== null && (
            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-lg bg-[#1196ad]/15 px-4 py-2 font-bold text-[#1196ad]">
                {game.metacritic}
              </span>
              <span className="text-sm  font-['Vazirmatn'] text-gray-400">
                امتیاز Metacritic
              </span>
            </div>
          )}

          <p className="mt-6 text-sm font-['Vazirmatn'] leading-8 text-gray-400 sm:mt-8 sm:text-base">
            {game.description}
          </p>

          {game.trailerUrl && (
            <a
              href={game.trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex font-['Vazirmatn'] items-center gap-2 text-sm font-semibold text-[#1196ad] transition hover:text-[#8f0dba] sm:text-base"
            >
              مشاهده تریلر بازی
              <span>↗</span>
            </a>
          )}

          <p className="mt-4 text-right text-xs font-['Vazirmatn'] leading-7 text-red-500">
            با توجه به محدودیت‌های قانونی و شرایط دسترسی در کشور، ممکن است لینک ویدئوی معرفی برخی از بازی‌ها به‌جای آپارات، از سایر پلتفرم‌ها ارائه شده باشد. از همراهی و درک شما سپاسگزاریم.
          </p>

          {/* انتخاب ظرفیت */}
          <div className="mt-8 sm:mt-10">
            <h2 className="mb-4  font-['Vazirmatn'] text-xl font-bold sm:mb-5 sm:text-2xl">
              انتخاب ظرفیت
            </h2>

            <div className="flex flex-col gap-3 sm:gap-4">
              {game.capacities.map((capacity) => (
                <div
                  key={capacity.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5"
                >
                  <Link
                    to="/guide"
                    className="text-sm font-['Vazirmatn'] font-semibold transition hover:text-[#1196ad] sm:text-base"
                  >
                    {capacity.name}
                  </Link>

                  <span className="shrink-0  font-['Vazirmatn'] text-sm text-[#1196ad] sm:text-base">
                    {capacity.price !== null
                      ? `${capacity.price.toLocaleString('fa-IR')} تومان`
                      : '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ارتباط با ادمین */}
          <a
            href="https://t.me/Gaminochanel"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full font-['Vazirmatn']  items-center justify-center rounded-xl bg-[#8f0dba] px-4 py-4 text-center text-sm font-bold text-white transition hover:bg-[#67008a] sm:mt-8 sm:text-base"
          >
            ارتباط با ادمین گیمینو در تلگرام
          </a>

          {/* نظرات کاربران */}
          <div className="relative font-['Vazirmatn'] mt-12 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#17121f] to-[#0d1720] p-5 text-right sm:mt-16 sm:p-8">

            <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#8f0dba]/15 blur-3xl" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black sm:text-2xl">
                  نظرات کاربران
                </h2>

                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                  تجربه بازیکنان درباره این عنوان
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1196ad]/20 bg-[#1196ad]/10 text-[#1196ad] sm:h-12 sm:w-12">
                <LockKeyhole size={20} />
              </div>
            </div>

            <div className="relative mt-6 rounded-xl border border-white/10 bg-black/20 p-4 sm:mt-8 sm:p-6">

              <div className="flex items-center gap-3 text-[#1196ad]">
                <LockKeyhole size={16} />
                <span className="text-sm font-bold">
                  دسترسی محدود
                </span>
              </div>

              <p className="mt-4 text-sm leading-8 text-gray-300 sm:text-base">
                نظرات ثبت‌شده کاربران در حال حاضر قابل نمایش نیستند.
                امکان مشاهده و بررسی دیدگاه‌ها در آینده فراهم خواهد شد.
              </p>

              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#8f0dba] to-[#1196ad]" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  )
}

export default GameDetails
