import { useEffect,useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Game } from '../types/game'
import Spinner from './Spinner'

function FeaturedGames() {
 const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/games.json')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data: Game[]) => setGames(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

    if (loading) {
    return (
      <div className="min-h-screen bg-[#09090f] p-8 text-white">
        <Spinner/>
      </div>
    )
  }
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

          <div className="text-right">
            <h2 className="text-2xl  font-['Vazirmatn'] font-black sm:text-3xl lg:text-4xl">
              بازی‌های
              <span className="text-[#8f0dba]"> منتخب </span>
            </h2>

            <p className="mt-3  font-['Vazirmatn'] max-w-xl text-sm leading-7 text-gray-400 sm:mt-4 sm:text-base">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            </p>
          </div>

          <Link
            to="/games"
            className="group inline-flex  font-['Vazirmatn'] items-center justify-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-gray-300 transition hover:border-[#1196ad]/40 hover:text-[#1196ad] sm:self-auto"
          >
            مشاهده همه بازی‌ها
            <ArrowLeft size={17} className="transition group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

          {games
            .filter((game) => game.featured)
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

export default FeaturedGames
