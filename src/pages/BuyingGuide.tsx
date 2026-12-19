import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Search,
  MessageCircle,
  CheckCircle2,
  Wifi,
  WifiOff,
  ChevronDown,
  ShieldCheck,
  Info,
  ArrowLeft,
  Headphones,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "انتخاب بازی",
    description:
      "بازی موردعلاقه خودت رو از فروشگاه گیمینو پیدا و انتخاب کن.",
  },
  {
    number: "02",
    icon: Info,
    title: "بررسی مشخصات",
    description:
      "اطلاعات بازی، قیمت و ظرفیت‌های قابل ارائه رو بررسی کن.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "ارتباط با فروشنده",
    description:
      "از طریق راه‌های ارتباطی گیمینو درخواست خریدت رو ثبت کن.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "تکمیل سفارش",
    description:
      "پس از هماهنگی و تأیید جزئیات توسط فروشنده، خریدت رو نهایی کن.",
  },
];

const capacities = [
  {
    number: "01",
    title: "ظرفیت اول",
    subtitle: "Offline",
    description:
      "این ظرفیت برای تجربه آفلاین بازی در نظر گرفته شده است.",
    icon: WifiOff,
    features: [
      "بازی به‌صورت آفلاین",
      "عدم نیاز به اتصال دائمی اینترنت",
      "محدودیت در استفاده آنلاین",
    ],
    color: "from-purple-600/20 to-purple-900/5",
    border: "border-purple-500/30",
  },
  {
    number: "02",
    title: "ظرفیت دوم",
    subtitle: "Primary",
    description:
      "در این ظرفیت، پس از فعال‌سازی صحیح اکانت روی کنسول، امکان اجرای بازی با پروفایل شخصی وجود دارد.",
    icon: ShieldCheck,
    features: [
      "امکان بازی با اکانت شخصی",
      "قابلیت بازی آنلاین و آفلاین",
      "فعال‌سازی کنسول به‌عنوان کنسول اصلی",
    ],
    color: "from-cyan-600/20 to-cyan-900/5",
    border: "border-cyan-500/30",
  },
  {
    number: "03",
    title: "ظرفیت سوم",
    subtitle: "Secondary",
    description:
      "در این ظرفیت، بازی از طریق همان اکانتی اجرا می‌شود که بازی روی آن خریداری شده است و اتصال اینترنت لازم است.",
    icon: Wifi,
    features: [
      "نیازمند اتصال اینترنت",
      "اجرای بازی با اکانت خریداری‌شده",
      "محدودیت در استفاده از پروفایل شخصی",
    ],
    color: "from-blue-600/20 to-blue-900/5",
    border: "border-blue-500/30",
  },
];

const faqs = [
  {
    question: "چطور از گیمینو خرید کنم؟",
    answer:
      "بازی موردنظرت رو انتخاب کن و از طریق راه ارتباطی فروشگاه با فروشنده هماهنگ شو.",
  },
  {
    question: "تفاوت ظرفیت‌های بازی چیه؟",
    answer:
      "ظرفیت‌ها در نحوه فعال‌سازی اکانت، اتصال اینترنت و شیوه اجرای بازی با یکدیگر تفاوت دارند. توضیحات هر ظرفیت در همین صفحه قرار گرفته است.",
  },
  {
    question: "آیا همه بازی‌ها مخصوص PS5 هستند؟",
    answer:
      "در نسخه آزمایشی گیمینو، تمام محصولات بر اساس پلتفرم PlayStation 5 در نظر گرفته شده‌اند.",
  },
  {
    question: "چطور از موجودی و قیمت مطلع بشم؟",
    answer:
      "برای اطلاع از موجودی و قیمت نهایی، مستقیماً با فروشنده ارتباط بگیر.",
  },
];

export default function BuyingGuide() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#09090f] text-white"
    >
      {/* HERO */}
    <section className="relative overflow-hidden px-6 py-20 md:py-28">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#67008a]/20 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#1196ad]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Text */}
        <div>
          <span className="mb-6 inline-flex rounded-full border border-[#8f0dba]/30 bg-[#8f0dba]/10 px-4 py-2 text-sm text-purple-300">
            GAMINO / BUYING GUIDE
          </span>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl">
            راهنمای خرید از{' '}
            <span className="bg-linear-to-l from-[#8f0dba] to-[#1196ad] bg-clip-text text-transparent">
              گیمینو
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-9 text-gray-400">
            خرید بازی پیچیده نیست! با راهنمای خرید گیمینو،
            با مراحل سفارش و تفاوت ظرفیت‌های بازی آشنا شو.
          </p>

          <Link
            to="/games"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#67008a] px-7 py-4 font-bold transition hover:bg-[#8f0dba]"
          >
            مشاهده بازی‌ها
            <ArrowLeft size={20} />
          </Link>
        </div>

        {/* Hero image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-[#8f0dba]/30 to-[#1196ad]/20 blur-2xl" />
          <img
            src="/images/buying-guide-hero.jpg"
            alt=""
            className="relative aspect-4/3 w-full rounded-3xl border border-white/10 object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>

      {/* PURCHASE STEPS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <span className="text-sm font-bold text-cyan-400">
            HOW TO BUY
          </span>
          <h2 className="mt-3 text-3xl font-black">
            مراحل خرید
          </h2>
          <p className="mt-4 text-gray-400">
            برای خرید از گیمینو فقط کافیه چهار مرحله ساده رو دنبال کنی.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-purple-500/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Icon
                    size={30}
                    className="text-purple-400"
                  />
                  <span className="text-3xl font-black text-white/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CAPACITIES */}
      <section className="border-y border-white/5 bg-[#0d0d16] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <span className="text-sm font-bold text-cyan-400">
              GAME CAPACITIES
            </span>

            <h2 className="mt-3 text-3xl font-black">
              آشنایی با ظرفیت‌های بازی
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-gray-400">
              یکی از مهم‌ترین موارد هنگام خرید بازی‌های اکانتی،
              انتخاب ظرفیت مناسبه. قبل از خرید تفاوت این سه ظرفیت رو بشناس.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capacities.map((capacity) => {
              const Icon = capacity.icon;

              return (
                <div
                  key={capacity.number}
                  className={`rounded-2xl border ${capacity.border} bg-gradient-to-br ${capacity.color} p-7`}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-xl bg-black/30 p-3">
                      <Icon size={28} />
                    </div>

                    <span className="text-4xl font-black text-white/20">
                      {capacity.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black">
                    {capacity.title}
                  </h3>

                  <span className="mt-2 block text-sm text-gray-400">
                    {capacity.subtitle}
                  </span>

                  <p className="mt-5 min-h-24 text-sm leading-8 text-gray-300">
                    {capacity.description}
                  </p>

                  <div className="my-6 h-px bg-white/10" />

                  <h4 className="mb-4 text-sm font-bold">
                    ویژگی‌ها
                  </h4>

                  <ul className="space-y-4">
                    {capacity.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-300"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-cyan-400"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
            <Info
              className="shrink-0 text-yellow-400"
              size={22}
            />
            <p className="text-sm leading-7 text-gray-400">
              شرایط دقیق فعال‌سازی، استفاده و محدودیت‌های هر ظرفیت
              ممکن است بر اساس محصول و شرایط فروشنده متفاوت باشد.
              قبل از خرید حتماً جزئیات را هماهنگ کن.
            </p>
          </div>
        </div>
      </section>

      {/* IMPORTANT NOTES */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-10">
          <span className="text-sm font-bold text-cyan-400">
            BEFORE YOU BUY
          </span>
          <h2 className="mt-3 text-3xl font-black">
            قبل از خرید بخون!
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            "ظرفیت موردنظرت رو قبل از سفارش مشخص کن.",
            "از موجودی و قیمت نهایی محصول مطمئن شو.",
            "شرایط استفاده و فعال‌سازی رو از فروشنده بپرس.",
            "قبل از پرداخت، تمام جزئیات سفارش رو هماهنگ کن.",
          ].map((note, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5"
            >
              <CheckCircle2
                className="shrink-0 text-cyan-400"
                size={22}
              />
              <p className="text-sm leading-7 text-gray-300">
                {note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/5 bg-[#0d0d16] px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <span className="text-sm font-bold text-cyan-400">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-black">
              سؤالات متداول
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <button
                  type="button"
                  aria-expanded={activeFaq === index}
                  aria-controls={`faq-${index}`}
                  onClick={() =>
                    setActiveFaq(
                      activeFaq === index ? null : index
                    )
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-right font-bold transition hover:text-purple-300"
                >
                  {faq.question}

                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform ${
                      activeFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeFaq === index && (
                  <div className="border-t border-white/5 px-5 py-5 text-sm leading-8 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* CONTACT CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#8f0dba]/25 bg-linear-to-br from-[#67008a]/30 via-[#0d0d16] to-[#076070]/25 p-10 md:p-16">
          {/* Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#8f0dba]/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#1196ad]/25 blur-[100px]" />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            {/* Text */}
            <div className="text-center md:text-start">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-purple-300 shadow-lg shadow-[#8f0dba]/20 md:mx-0">
                <Headphones size={32} />
              </div>

              <h2 className="text-3xl font-black md:text-4xl">
                هنوز سؤالی داری؟
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                برای دریافت راهنمایی بیشتر و هماهنگی خرید،
                مستقیماً با تیم گیمینو در ارتباط باش.
              </p>

              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
                <a
                  href="https://t.me/Gaminochanel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#67008a] px-8 py-4 font-bold transition hover:bg-[#8f0dba]"
                >
                  <MessageCircle size={20} />
                  ارتباط با فروشنده
                </a>

                <Link
                  to="/games"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-8 py-4 font-bold text-gray-200 transition hover:border-[#1196ad] hover:text-white"
                >
                  مشاهده بازی‌ها
                  <ArrowLeft size={20} />
                </Link>
              </div>
            </div>

            {/* Image */}
            <img
              src="/images/logo.jpg"
              alt=""
              loading="lazy"
              className="mx-auto w-full max-w-60 drop-shadow-[0_0_40px_rgba(143,13,186,0.4)] md:max-w-xs"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
