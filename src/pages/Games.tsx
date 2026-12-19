import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'   
import { useGames } from '../hooks/useGames'
import Spinner from '../components/Spinner'






function Games() {
   const { games, loading, error } = useGames()

  if (loading) return <Spinner />
  if (error) return <p className="text-red-500">خطا: {error}</p>

  return (
    <section
      id="games"
      className="relative overflow-hidden bg-[#09090f] px-4 py-16 text-white sm:px-6 sm:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#67008a]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#1196ad]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-black leading-snug text-white sm:text-3xl lg:text-4xl">
              بازی‌های موجود در{' '}
              <span className="bg-linear-to-l from-[#8f0dba] to-[#1196ad] bg-clip-text text-transparent">
                گیمینو
              </span>
            </h2>

              <p className="mt-4 max-w-xl border-s-2 border-[#8f0dba] ps-4 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
              <span className="mt-1 block font-medium text-[#8f0dba]">
                از شیر مرغ تا جان آدمیزاد!
                </span>
                <span className="mt-1 block font-medium text-gray-200">
                  از خاطره‌هامون با{' '}
                  <span className="bg-linear-to-l from-[#2f7bff] to-[#00d1ff] bg-clip-text font-bold text-transparent">
                    فیفا
                  </span>{' '}
                  تا جدیدترین شاهکار{' '}
                  <span className="bg-linear-to-l from-[#ffb12b] via-[#ff3d8b] to-[#b13cff] bg-clip-text font-bold text-transparent drop-shadow-[0_0_12px_rgba(255,61,139,0.4)]">
                    راک‌استار
                  </span>
                </span>
              </p>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

          {games
            .map((game) => (
              <article
                key={game.id}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111118] transition duration-300 hover:-translate-y-2 hover:border-[#8f0dba]/40"
              >
                {/* Cover */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={game.image}
                    alt={game.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090f] via-transparent to-transparent opacity-90" />

                  {/* Game Info */}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-right sm:p-6">

                    <p className="mb-2 text-xs tracking-wide text-gray-300 transition group-hover:text-[#8f0dba] sm:mb-3">
                      {game.genre}
                    </p>

                    <h3 className="text-lg font-bold transition group-hover:text-[#1196ad] sm:text-xl">
                      {game.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between sm:mt-5">
                      <Link
                        to={`/games/${game.slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-l from-[#67008a] to-[#8f0dba] px-4 py-2.5 text-sm font-bold transition hover:brightness-110"
                      >
                        مشاهده
                        <ArrowLeft size={16} />
                      </Link>
                    </div>

                  </div>
                </div>
              </article>
            ))}

        </div>
      </div>
    </section>
  )
}

export default Games
