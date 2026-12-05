import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  ORGANIZATION_JSON_LD,
  WEBSITE_JSON_LD,
  canonical,
  faqJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "What Is Brasssmilee? Guide to Brighter, Healthier Teeth",
  description:
    "Brasssmilee (brasssmilee.com) is your friendly guide to brighter, healthier teeth — safe whitening tips, daily care habits and simple smile tools for home use.",
  alternates: { canonical: canonical("/") },
  openGraph: {
    title: "What Is Brasssmilee? Guide to Brighter, Healthier Teeth",
    description:
      "Brasssmilee (brasssmilee.com) is your friendly guide to brighter, healthier teeth — safe whitening tips, daily care habits and simple smile tools for home use.",
    url: canonical("/"),
    type: "website",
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
];

export default function Home() {
  return (
    <div>
      <JsonLd data={[ORGANIZATION_JSON_LD, WEBSITE_JSON_LD, faqJsonLd(FAQS)]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Teeth whitening &amp; smile care, in plain language
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
            What Is Brasssmilee? Guide to Brighter, Healthier Teeth
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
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
            Daily habits for healthier teeth
          </h2>
          <p className="leading-relaxed text-slate-700">
            Whitening is only half the story. A bright smile lasts when the
            daily routine supports it:
          </p>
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
          <p className="leading-relaxed text-slate-700">
            Crunchy foods help: apples, carrots and celery scrub the tooth
            surface lightly as you chew and stimulate saliva. Cheese and plain
            yoghurt are low in acid and rich in calcium. Water is the safest
            drink for your teeth.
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

        <section className="mt-12 rounded-2xl bg-teal-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">
            Start with the free smile tools
          </h2>
          <p className="mt-2 leading-relaxed text-slate-700">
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
      </article>
    </div>
  );
}
