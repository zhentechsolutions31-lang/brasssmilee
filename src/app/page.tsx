import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import {
  ORGANIZATION_JSON_LD,
  WEBSITE_JSON_LD,
  canonical,
  faqJsonLd,
} from "@/lib/site";
import { getWpPosts } from "@/lib/wordpress";

export const metadata: Metadata = {
  title: "What Is Brasssmilee? Guide to Brighter, Healthier Teeth",
  description:
    "Brasssmilee.com explains teeth whitening in plain language — safe methods, stain causes, daily care habits and free smile tools. Everything free, no sign-up.",
  alternates: { canonical: canonical("/") },
  openGraph: {
    title: "What Is Brasssmilee? Guide to Brighter, Healthier Teeth",
    description:
      "Brasssmilee.com explains teeth whitening in plain language — safe methods, stain causes, daily care habits and free smile tools. Everything free, no sign-up.",
    url: canonical("/"),
    type: "website",
    images: [
      {
        url: "https://brasssmilee.it.com/images/brasssmilee-bright-healthy-smile-hero.webp",
        width: 1200,
        height: 800,
        alt: "Bright healthy smile — Brasssmilee guide to teeth whitening",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      "https://brasssmilee.it.com/images/brasssmilee-bright-healthy-smile-hero.webp",
    ],
  },
};

const FAQS = [
  {
    question: "What is Brasssmilee?",
    answer:
      "Brasssmilee is an independent online guide about teeth whitening and everyday smile care. It explains, in plain language, how teeth get stained, which whitening methods are safe, and which habits keep a smile healthy.",
  },
  {
    question: "Is teeth whitening safe?",
    answer:
      "Whitening is generally safe when you follow the product instructions and do not overuse it. Dentist-supervised whitening is the safest option. Avoid unregulated powders and acidic home remedies, and stop if your teeth or gums become sensitive.",
  },
  {
    question: "How long does teeth whitening last?",
    answer:
      "Whitening usually lasts a few months to about a year. Coffee, tea, red wine and smoking fade it faster; brushing twice a day, flossing and regular cleanings help it last longer.",
  },
  {
    question: "How can I keep my teeth white every day?",
    answer:
      "Brush twice a day with fluoride toothpaste for two full minutes, clean between your teeth daily, rinse with water after coffee or tea, and visit your dentist for a cleaning twice a year. Our free smile tools page has a brushing timer to help you reach the full two minutes.",
  },
  {
    question: "Does Brasssmilee sell whitening products?",
    answer:
      "No. Brasssmilee does not sell products or recommend one brand over another. The site explains how whitening works so you can choose wisely with your dentist.",
  },
  {
    question: "How much does teeth whitening cost?",
    answer:
      "It varies a lot. Whitening toothpaste and strips cost the least, while professional whitening at the dentist costs more and the price differs by country and clinic. Ask your dentist for a quote before you decide, and be wary of any product that promises instant results for one fixed low price.",
  },
  {
    question: "Can I whiten my teeth if I have braces, fillings or veneers?",
    answer:
      "Whitening gel only works on natural enamel — it does not change the colour of fillings, crowns or veneers, so whitening with them can leave uneven colour. If you wear braces, wait until they come off. Ask your dentist first.",
  },
  {
    question: "What is the best whitening toothpaste?",
    answer:
      "No single toothpaste is best for everyone. Whitening toothpastes remove surface stains with mild abrasives but do not change your teeth's natural shade. Pick a fluoride toothpaste, avoid very abrasive ones, and check with your dentist if your teeth are sensitive.",
  },
  {
    question: "How do I use the Brasssmilee smile tools?",
    answer:
      "Open the smile tools page on brasssmilee.com. The shade guide shows common tooth shades so you can see where your teeth sit today, and the brushing timer counts down two minutes while you brush. Both are free and need no account.",
  },
  {
    question: "Is Brasssmilee.com free?",
    answer:
      "Yes. Everything on brasssmilee.com is free to read and free to use — no account, no sign-up and no payment. The site does not sell whitening products.",
  },
];

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function Home() {
  const latestPosts = (await getWpPosts()).slice(0, 3);

  return (
    <div>
      <JsonLd data={[ORGANIZATION_JSON_LD, WEBSITE_JSON_LD, faqJsonLd(FAQS)]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              Teeth whitening &amp; smile care, in plain language
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
              What Is Brasssmilee? Guide to Brighter, Healthier Teeth
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Brasssmilee is a friendly, independent guide to a brighter,
              healthier smile — honest explanations of how whitening works,
              which daily habits help, and simple tools you can use today.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/smile-tools/"
                className="rounded-full bg-teal-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-teal-700"
              >
                Try the free Smile Tools
              </Link>
              <Link
                href="/about-us/"
                className="rounded-full border border-teal-600 px-6 py-3 font-semibold text-teal-700 hover:bg-teal-50"
              >
                About Brasssmilee
              </Link>
            </div>
          </div>
          <Image
            src="/images/brasssmilee-bright-healthy-smile-hero.webp"
            alt="Bright healthy smile — Brasssmilee guide to teeth whitening"
            width={1200}
            height={800}
            priority
            className="w-full rounded-2xl shadow-md"
          />
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-10">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            What is Brasssmilee?
          </h2>
          <p className="leading-relaxed text-slate-700">
            Brasssmilee is an online guide about teeth whitening and everyday
            smile care, started from a simple idea: most dental advice online
            is either too technical to follow or too full of promises to
            trust. Brasssmilee explains things the way a good friend would —
            clearly, honestly, and with the limits stated up front. Everything
            on brasssmilee.com is free to read — no account and no sign-up
            needed.
          </p>
          <p className="leading-relaxed text-slate-700">
            Here you will find guides on how whitening works, what causes
            stains, how to brush and floss properly, and which habits protect
            your enamel — plus two free{" "}
            <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
              smile tools
            </Link>
            , a tooth-shade guide and a two-minute brushing timer, that need
            no sign-up.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            How does teeth whitening work?
          </h2>
          <p className="leading-relaxed text-slate-700">
            Most whitening products use a peroxide gel — usually hydrogen
            peroxide or carbamide peroxide. The gel gently breaks down the
            coloured molecules sitting in your enamel, so the tooth looks
            lighter. It does not scrape the enamel away, and it does not
            change the tooth itself.
          </p>
          <Image
            src="/images/teeth-whitening-strips-at-home.webp"
            alt="Brasssmilee guide — woman applying teeth whitening strips at home in front of a mirror"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
          <p className="leading-relaxed text-slate-700">
            Whitening works best on surface stains from food, drink and
            smoking. It works less well on stains that come from inside the
            tooth — for example after an injury or from some medicines — and
            it does not work at all on fillings, crowns or veneers. That is
            why a dentist should check your teeth before you start: whitening
            a tooth with an untreated problem can make things worse.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Why do teeth lose their brightness?
          </h2>
          <p className="leading-relaxed text-slate-700">
            Teeth rarely stay the same shade for life, and that is normal.
            Enamel — the hard outer layer of a tooth — slowly wears thinner
            with age, letting the naturally yellower dentine underneath show
            through. On top of that, everyday foods and drinks leave colour
            on the enamel surface.
          </p>
          <p className="leading-relaxed text-slate-700">
            The most common causes of staining are coffee, tea, red wine,
            dark berries, tomato sauces and smoking. Poor brushing lets plaque
            build up, and plaque holds stains. Some medicines and injuries can
            also change tooth colour from the inside — those stains do not
            respond to ordinary whitening, so a dentist should check unusual
            discolouration first.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Which whitening methods actually work?
          </h2>
          <p className="leading-relaxed text-slate-700">
            Whitening gently lifts stains from the enamel. Methods differ in
            strength, cost and supervision needed:
          </p>
          <ul className="list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>
              <strong>Professional whitening at the dentist.</strong> The
              strongest and fastest option, and the safest, because a dentist
              checks your teeth and gums first and protects them during the
              treatment.
            </li>
            <li>
              <strong>Whitening toothpaste.</strong> Mild abrasives remove
              surface stains. It will not change your teeth’s natural colour,
              but it helps maintain a whitened result.
            </li>
            <li>
              <strong>Whitening strips and gels.</strong> A low-strength
              peroxide gel worn daily for a set time. They work for many
              people if used exactly as directed, but can cause temporary
              sensitivity if overused.
            </li>
            <li>
              <strong>Whitening mouthwash.</strong> The weakest option. It
              can freshen breath and slow new stains, but it does not whiten
              noticeably on its own.
            </li>
          </ul>
          <p className="leading-relaxed text-slate-700">
            Avoid charcoal powders, lemon juice, baking-soda scrubs and any
            “instant white” product with no ingredient list. These are
            abrasive or acidic and can wear down enamel — the damage is
            permanent, and thinner enamel makes teeth look more yellow over
            time.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Whitening at home vs at the dentist
          </h2>
          <p className="leading-relaxed text-slate-700">
            Both routes can work — the right one depends on your stains, your
            budget and how fast you want results:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm leading-relaxed text-slate-700">
              <thead>
                <tr className="border-b-2 border-teal-600">
                  <th className="py-2 pr-3 font-semibold text-slate-900"></th>
                  <th className="py-2 pr-3 font-semibold text-slate-900">At home</th>
                  <th className="py-2 font-semibold text-slate-900">At the dentist</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-2 pr-3 font-medium">Strength</td>
                  <td className="py-2 pr-3">Low-strength gel, strips, toothpaste</td>
                  <td className="py-2">Stronger gel, supervised</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 pr-3 font-medium">Speed</td>
                  <td className="py-2 pr-3">Days to weeks</td>
                  <td className="py-2">Often one visit</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 pr-3 font-medium">Cost</td>
                  <td className="py-2 pr-3">Lower</td>
                  <td className="py-2">Higher, varies by clinic</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 pr-3 font-medium">Best for</td>
                  <td className="py-2 pr-3">Surface stains and maintenance</td>
                  <td className="py-2">Deep stains, fast results, sensitive teeth</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium">Risk</td>
                  <td className="py-2 pr-3">Sensitivity if overused</td>
                  <td className="py-2">Lowest — teeth and gums checked first</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Image
            src="/images/professional-teeth-whitening-dentist.webp"
            alt="Brasssmilee guide — dentist performing professional teeth whitening in a modern clinic"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
          <p className="leading-relaxed text-slate-700">
            If your teeth are sensitive, if you have gum problems, or if one
            tooth has changed colour suddenly, start with the dentist — not
            with a shop-bought kit.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Common whitening mistakes to avoid
          </h2>
          <ul className="list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>
              <strong>Whitening every day for months.</strong> Overuse causes
              sensitivity and can irritate your gums. Follow the product’s
              schedule and take breaks.
            </li>
            <li>
              <strong>Charcoal, lemon or baking-soda scrubs.</strong> They
              are abrasive or acidic and wear enamel down. Thinner enamel
              looks more yellow, not whiter.
            </li>
            <li>
              <strong>Whitening over fillings, crowns or veneers.</strong>{" "}
              The gel will not change their colour, so you can end up with
              uneven shades.
            </li>
            <li>
              <strong>Expecting toothpaste to change your natural shade.</strong>{" "}
              Whitening toothpaste only removes surface stains — it cannot
              make teeth whiter than their natural colour.
            </li>
            <li>
              <strong>Ignoring a single dark tooth.</strong> One tooth
              changing colour on its own needs a dentist’s check, not a
              whitening kit.
            </li>
          </ul>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Daily habits for healthier teeth
          </h2>
          <p className="leading-relaxed text-slate-700">
            Whitening is only half the story. A bright smile lasts when the
            daily routine supports it:
          </p>
          <Image
            src="/images/proper-brushing-technique-two-minutes.webp"
            alt="Brasssmilee guide — person brushing teeth properly with a soft toothbrush and fluoride toothpaste"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
          <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>
              Brush twice a day with fluoride toothpaste for two full
              minutes — most people brush for less than one, so use the{" "}
              <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
                brushing timer
              </Link>{" "}
              until two minutes feels normal.
            </li>
            <li>
              Clean between your teeth once a day — brushing alone misses
              about a third of each tooth’s surface.
            </li>
            <li>
              Rinse with plain water after coffee, tea or juice, and wait
              about 30 minutes before brushing after acidic food or drink.
            </li>
            <li>
              Drink water through the day. Saliva is your mouth’s natural
              cleaning system, and a dry mouth stains faster.
            </li>
            <li>
              Visit your dentist twice a year — professional cleaning removes
              tartar no toothbrush can.
            </li>
          </ol>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Foods and drinks: what stains, what helps
          </h2>
          <p className="leading-relaxed text-slate-700">
            The worst stainers are strongly coloured and acidic: coffee, black
            tea, red wine, cola, soy sauce, tomato sauce, beetroot and dark
            berries. That does not mean giving them up — it means rinsing
            with water afterwards and not letting them sit on your teeth for
            hours.
          </p>
          <Image
            src="/images/foods-that-stain-teeth-coffee-wine.webp"
            alt="Brasssmilee — coffee, red wine and dark berries, foods and drinks that stain teeth"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
          <p className="leading-relaxed text-slate-700">
            Crunchy foods help: apples, carrots and celery scrub the tooth
            surface lightly as you chew and stimulate saliva. Cheese and plain
            yoghurt are low in acid and rich in calcium. Water is the safest
            drink for your teeth.
          </p>
          <Image
            src="/images/foods-good-for-teeth-apples-carrots.webp"
            alt="Brasssmilee — apples, carrots, celery, cheese and yoghurt, foods that are good for teeth"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            What is a tooth shade?
          </h2>
          <p className="leading-relaxed text-slate-700">
            Teeth come in natural shades, from bright white to warm yellow —
            and no two people have exactly the same shade. Dentists compare
            your teeth against a shade guide, a set of samples running from
            light to dark, to record where your teeth sit today and how much
            lighter whitening could take them.
          </p>
          <Image
            src="/images/tooth-shade-guide-dental.webp"
            alt="Brasssmilee tooth shade guide showing common tooth shades"
            width={800}
            height={533}
            loading="lazy"
            className="w-full rounded-2xl shadow-sm"
          />
          <p className="leading-relaxed text-slate-700">
            Whitening usually moves teeth a few shades lighter — it does not
            turn them pure white. If you want to see where your own teeth
            sit, try the free{" "}
            <Link href="/smile-tools/" className="font-medium text-teal-700 underline hover:text-teal-800">
              tooth shade guide
            </Link>{" "}
            on the smile tools page.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            When should you see a dentist?
          </h2>
          <p className="leading-relaxed text-slate-700">
            See a dentist before whitening if your teeth are sensitive, if
            you have fillings, crowns or veneers on your front teeth
            (whitening does not change their colour), if your gums bleed
            often, or if one tooth has suddenly changed colour. Whitening a
            tooth with an untreated problem can make things worse — a quick
            check-up first saves money and pain later.
          </p>
          <p className="leading-relaxed text-slate-700">
            Read more about this site on the{" "}
            <Link href="/about-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
              About page
            </Link>
            ; the{" "}
            <Link href="/disclaimer/" className="font-medium text-teal-700 underline hover:text-teal-800">
              disclaimer
            </Link>{" "}
            explains the limits of the information here. Questions go to the{" "}
            <Link href="/contact-us/" className="font-medium text-teal-700 underline hover:text-teal-800">
              contact page
            </Link>
            .
          </p>
        </section>

        {latestPosts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900">
              Latest guides from the Brasssmilee blog
            </h2>
            <p className="mt-2 leading-relaxed text-slate-700">
              Fresh, practical guides from brasssmilee.com — whitening tips,
              brushing guides and honest smile care advice.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {latestPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <Link href={`/blog/${post.slug}/`} className="block">
                    {post.featuredImage ? (
                      <Image
                        src={post.featuredImage.url}
                        alt={post.featuredImage.alt || post.title}
                        width={800}
                        height={450}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-teal-500 to-sky-600">
                        <span className="px-4 text-center text-lg font-bold text-white">
                          Brasssmilee
                        </span>
                      </div>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-base font-bold leading-snug text-slate-900">
                      <Link
                        href={`/blog/${post.slug}/`}
                        className="hover:text-teal-700 hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {formatDate(post.date)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5">
              <Link
                href="/blog/"
                className="font-medium text-teal-700 underline hover:text-teal-800"
              >
                Read all guides on the Brasssmilee blog
              </Link>
            </p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            The Brasssmilee smile gallery
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            A few scenes from everyday smile care on brasssmilee.com — from
            whitening kits to the morning brush.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/brasssmilee-teeth-whitening-kit-flat-lay.webp"
                alt="Brasssmilee — teeth whitening kit with gel syringes and trays on a light surface"
                width={800}
                height={533}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="p-4 text-sm leading-relaxed text-slate-700">
                A typical at-home whitening kit. Read more whitening guides on
                the{" "}
                <Link
                  href="/blog/"
                  className="font-medium text-teal-700 underline hover:text-teal-800"
                >
                  Brasssmilee blog
                </Link>
                .
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/brasssmilee-dental-checkup-healthy-smile.webp"
                alt="Brasssmilee — dentist checking a smiling patient's teeth at a routine dental checkup"
                width={800}
                height={533}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="p-4 text-sm leading-relaxed text-slate-700">
                A routine dental checkup. If anything hurts or looks unusual,
                ask your dentist — or{" "}
                <Link
                  href="/contact-us/"
                  className="font-medium text-teal-700 underline hover:text-teal-800"
                >
                  contact us
                </Link>{" "}
                with a question.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/brasssmilee-woman-white-smile-toothbrush.webp"
                alt="Brasssmilee — happy woman with a bright white smile holding a toothbrush"
                width={800}
                height={533}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="p-4 text-sm leading-relaxed text-slate-700">
                A bright, healthy smile starts with daily habits. Try the{" "}
                <Link
                  href="/smile-tools/"
                  className="font-medium text-teal-700 underline hover:text-teal-800"
                >
                  free smile tools
                </Link>
                .
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/brasssmilee-family-brushing-teeth-morning.webp"
                alt="Brasssmilee — parent and child brushing teeth together in the morning"
                width={800}
                height={533}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="p-4 text-sm leading-relaxed text-slate-700">
                Brushing together every morning. Learn more about this site on
                the{" "}
                <Link
                  href="/about-us/"
                  className="font-medium text-teal-700 underline hover:text-teal-800"
                >
                  Brasssmilee about page
                </Link>
                .
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="mt-12 rounded-2xl bg-teal-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">
            Start with the free smile tools
          </h2>
          <Image
            src="/images/brushing-timer-smile-tools.webp"
            alt="Brasssmilee smile tools — smartphone with a brushing timer beside a toothbrush"
            width={800}
            height={533}
            loading="lazy"
            className="mt-4 w-full rounded-2xl shadow-sm"
          />
          <p className="mt-4 leading-relaxed text-slate-700">
            Check your tooth shade today and time your brushing properly —
            both tools run in your browser and need no account.
          </p>
          <Link
            href="/smile-tools/"
            className="mt-4 inline-block rounded-full bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700"
          >
            Open Smile Tools
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Trusted sources and further reading
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Brasssmilee is an independent guide — brasssmilee.com is not a
            dental clinic. For the official word on whitening, see these
            outside sources (they open in a new tab):
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
            <li>
              <a
                href="https://www.nhs.uk/conditions/teeth-whitening/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-700 underline hover:text-teal-800"
              >
                NHS — Teeth whitening
              </a>{" "}
              — the UK National Health Service on what whitening does and its
              risks.
            </li>
            <li>
              <a
                href="https://www.ada.org/resources/ada-library/oral-health-topics/whitening"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-700 underline hover:text-teal-800"
              >
                American Dental Association — Whitening
              </a>{" "}
              — the ADA&apos;s own whitening guidance.
            </li>
            <li>
              <a
                href="https://www.instagram.com/colgate/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-700 underline hover:text-teal-800"
              >
                Colgate on Instagram
              </a>{" "}
              — daily oral-care tips and smile inspiration from Colgate.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-slate-700">
            Want to know more about this site? Read{" "}
            <Link
              href="/about-us/"
              className="font-medium text-teal-700 underline hover:text-teal-800"
            >
              about Brasssmilee
            </Link>
            .
          </p>
        </section>

        <p className="mt-10 text-sm text-slate-500">
          Last updated: December 2026.
        </p>
      </article>
    </div>
  );
}
