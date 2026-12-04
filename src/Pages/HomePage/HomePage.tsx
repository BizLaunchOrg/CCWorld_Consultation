import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const COMPLIANCE_IMAGE = '/hero.png';

const MARQUEE_ITEMS = [
  'Compliance Strategy',
  'Licensing Advisory',
  'Operational Risk',
  'Regulatory Audit',
  'Governance Framework',
  'AML / CFT / CPF',
  'Background Checks',
];

const deliverables = [
  { icon: 'description', title: 'Board Framework', desc: 'Full policy suites approved by lead regulators.' },
  { icon: 'hub', title: 'Automated Tools', desc: 'Integration of world-class AML/KYC tech stacks.' },
  { icon: 'group_add', title: 'Talent Sourcing', desc: 'Headhunting certified compliance officers.' },
  { icon: 'fact_check', title: 'Risk Assessment', desc: 'Dynamic institutional risk profiling modules.' },
  { icon: 'receipt_long', title: 'Audit Readiness', desc: 'Permanent "Audit-Ready" state protocols.' },
  { icon: 'school', title: 'Staff Training', desc: 'Custom curriculum for all bank personnel.' },
  { icon: 'security', title: 'Cyber Governance', desc: 'IT risk management and security governance.' },
  { icon: 'analytics', title: 'BI Dashboards', desc: 'Real-time compliance performance visuals.' },
  { icon: 'partner_exchange', title: 'Liaison Support', desc: 'Direct representation with central banks.' },
];

const frameworkPillars = [
  { title: 'Governance', desc: 'Establishing board-level oversight and clear lines of accountability across the organization.' },
  { title: 'People', desc: 'Recruiting and training specialized talent equipped for the modern regulatory landscape.' },
  { title: 'Policies', desc: 'Developing living documentation that evolves with both the business and the law.' },
  { title: 'Technology', desc: 'Leveraging RegTech tools for real-time monitoring and automated screening.' },
  { title: 'Processes', desc: 'Optimizing internal workflows to minimize friction while maintaining strict control.' },
  { title: 'Assurance', desc: 'Continuous testing and internal audits to prove framework effectiveness.' },
];

const engagementSteps = [
  { num: '01', title: 'Discovery', desc: 'In-depth assessment of your current compliance posture and goals.' },
  { num: '02', title: 'Gap Analysis', desc: 'Mapping regulatory shortfalls against your operating model.' },
  { num: '03', title: 'Framework', desc: 'Designing a custom, regulator-ready architecture.' },
  { num: '04', title: 'Implementation', desc: 'Hands-on setup, documentation, and staff enablement.' },
  { num: '05', title: 'Handover', desc: 'Sustainable ownership with continuous support and monitoring.' },
];

export function HomePage() {
  const location = useLocation();
  const adminDenied = (location.state as { adminDenied?: boolean })?.adminDenied;
  const [showAllDeliverables, setShowAllDeliverables] = useState(false);
  const [showAllFramework, setShowAllFramework] = useState(false);

  const visibleDeliverables = showAllDeliverables ? deliverables : deliverables.slice(0, 3);
  const visibleFramework = showAllFramework ? frameworkPillars : frameworkPillars.slice(0, 3);
  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <main className="flex-1">
      {adminDenied && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 text-center py-2 px-4 text-sm font-medium">
          Admin access is restricted to authorized emails only.
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-primary/15 blur-3xl animate-float-orb" />
          <div className="absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-float-orb-alt" />
        </div>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-[60%] text-center lg:text-left animate-fade-up">
              <h1 className="text-4xl sm:text-5xl font-black leading-[1.1] tracking-tight text-charcoal dark:text-white md:text-7xl mx-auto lg:mx-0 max-w-3xl">
                Build a stronger <span className="text-primary">compliance</span> function with clear structure.
              </h1>
              <p className="mt-6 sm:mt-8 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-charcoal/70 dark:text-slate-300 leading-relaxed">
                Strategic regulatory consulting for high-growth financial institutions and fintechs. We move beyond manual checks to integrated governance frameworks.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-row flex-nowrap justify-center lg:justify-start gap-2.5 sm:gap-4 w-full max-w-md mx-auto lg:mx-0 lg:max-w-none">
                <Link
                  to="/consulting"
                  className="flex-1 lg:flex-none text-center rounded-xl bg-primary px-3 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-base font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
                >
                  Request Consultation
                </Link>
                <Link
                  to="/training"
                  className="flex-1 lg:flex-none text-center rounded-xl border border-charcoal/10 dark:border-slate-600 bg-white/80 dark:bg-slate-800/80 px-3 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-base font-bold text-charcoal dark:text-white hover:bg-charcoal/5 dark:hover:bg-slate-700 hover:-translate-y-0.5 transition-all backdrop-blur"
                >
                  Explore Training
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-[40%] animate-fade-up" style={{ animationDelay: '120ms' }}>
              <div className="relative rounded-2xl bg-white dark:bg-slate-800/80 p-3 sm:p-4 shadow-2xl shadow-charcoal/10 dark:shadow-black/40 border border-charcoal/5 dark:border-slate-700 mb-6 sm:mb-0">
                <img alt="Compliance Framework" className="rounded-xl w-full h-auto object-cover" src={COMPLIANCE_IMAGE} />
                <div className="absolute bottom-4 left-4 sm:-bottom-5 sm:-left-5 rounded-xl bg-primary px-5 py-4 text-white shadow-xl shadow-primary/30">
                  <p className="text-2xl sm:text-3xl font-bold">100%</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest opacity-80">Licensing Success</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative bg-charcoal text-white py-4 sm:py-5 overflow-hidden border-y border-white/5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-charcoal to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-charcoal to-transparent z-10" />
        <div className="flex whitespace-nowrap gap-10 sm:gap-14 animate-infinite-scroll px-6">
          {marqueeLoop.map((label, i) => (
            <div
              key={`${label}-${i}`}
              className="flex items-center gap-3 shrink-0 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs text-white/90"
            >
              <span className="size-1.5 rounded-full bg-primary shrink-0" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Our Clients */}
      <section className="px-6 py-16 sm:py-20 bg-white dark:bg-slate-800/40 border-b border-charcoal/5 dark:border-slate-700">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center gap-3 mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Trusted by</p>
            <h2 className="text-3xl font-bold text-charcoal dark:text-white md:text-4xl tracking-tight">Our Clients</h2>
            <div className="h-1 w-16 bg-primary rounded-full" />
          </div>
          <div className="flex flex-col sm:grid sm:grid-cols-3 gap-0 sm:gap-6 max-w-5xl mx-auto divide-y sm:divide-y-0 divide-charcoal/10 dark:divide-slate-600">
            <div className="flex flex-col items-center gap-2.5 px-4 py-7 sm:py-4 sm:border-0">
              <p className="text-2xl sm:text-2xl md:text-[1.75rem] lg:text-3xl font-black tracking-tight text-charcoal dark:text-white text-center leading-snug">
                Onepurze Payment
              </p>
              <p className="text-sm font-medium text-charcoal/55 dark:text-slate-400 text-center leading-relaxed max-w-[260px]">
                Card Payment and cross border payment
              </p>
            </div>
            <div className="flex flex-col items-center gap-2.5 px-4 py-7 sm:py-4 sm:border-x sm:border-charcoal/10 dark:sm:border-slate-600">
              <p className="text-2xl sm:text-2xl md:text-[1.75rem] lg:text-3xl font-black tracking-tight text-charcoal dark:text-white text-center leading-snug">
                WALLEX Payment
              </p>
              <p className="text-sm font-medium text-charcoal/55 dark:text-slate-400 text-center leading-relaxed max-w-[260px]">
                Bitcoin, crypto, cross border Payment
              </p>
            </div>
            <div className="flex flex-col items-center gap-2.5 px-4 py-7 sm:py-4">
              <p className="text-2xl sm:text-2xl md:text-[1.75rem] lg:text-3xl font-black tracking-tight text-charcoal dark:text-white text-center leading-snug">
                Lawpavilion
              </p>
              <p className="text-sm font-medium text-charcoal/55 dark:text-slate-400 text-center leading-relaxed max-w-[260px]">
                Business solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Strategy / Risk / Audit */}
      <section className="px-6 py-16 sm:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
          {[
            {
              title: 'Regulatory Strategy',
              desc: 'We align your business objectives with global regulatory expectations, ensuring a seamless path to market entry and sustained operation.',
            },
            {
              title: 'Risk Management',
              desc: 'Identify, quantify, and mitigate systemic vulnerabilities before they impact your license or reputation.',
            },
            {
              title: 'Internal Audit',
              desc: 'Rigorous third-party evaluations designed to satisfy regulators and provide internal stakeholders with absolute clarity.',
            },
          ].map((item) => (
            <div key={item.title} className="group transition-all duration-300 hover:-translate-y-1">
              <div className="h-1 w-12 bg-primary mb-6 transition-all duration-300 group-hover:w-full rounded-full" />
              <h3 className="text-xl sm:text-2xl font-bold text-charcoal dark:text-white mb-3 sm:mb-4">{item.title}</h3>
              <p className="text-charcoal/60 dark:text-slate-300 leading-relaxed text-sm sm:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Deliverables */}
      <section className="px-6 py-16 sm:py-24 bg-white dark:bg-slate-800/40">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start gap-4 mb-10 sm:mb-14">
            <h2 className="text-3xl font-bold text-charcoal dark:text-white md:text-4xl tracking-tight">Core Deliverables</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
            <p className="text-charcoal/60 dark:text-slate-400 max-w-2xl">
              We don&apos;t just advise; we build the infrastructure required to scale securely.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleDeliverables.map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className="group flex flex-col gap-4 border border-charcoal/5 dark:border-slate-700 p-6 sm:p-8 rounded-2xl hover:shadow-xl hover:border-primary/20 transition-all duration-300 bg-white dark:bg-slate-900/50 hover:-translate-y-1"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="material-symbols-outlined text-primary text-3xl sm:text-4xl">{icon}</span>
                <h3 className="text-lg sm:text-xl font-bold text-charcoal dark:text-white">{title}</h3>
                <p className="text-sm text-charcoal/60 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          {deliverables.length > 3 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllDeliverables((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-charcoal/15 dark:border-slate-600 px-6 py-3 text-sm font-bold text-charcoal dark:text-white hover:border-primary/40 hover:text-primary transition-colors"
              >
                {showAllDeliverables ? 'Show less' : 'View more'}
                <span className="material-symbols-outlined text-lg">
                  {showAllDeliverables ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Framework Section */}
      <section className="relative overflow-hidden bg-charcoal dark:bg-slate-900 px-6 py-16 sm:py-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl animate-float-orb" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/5 blur-3xl animate-float-orb-alt" />
          <div className="absolute inset-0 grid-overlay opacity-40" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 sm:mb-14 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 sm:mb-6">Compliance Department Framework</h2>
            <p className="text-base sm:text-lg text-white/60">
              Our proprietary model for building scalable, high-performance compliance units.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visibleFramework.map(({ title, desc }, i) => (
              <div
                key={title}
                className="p-6 sm:p-8 border-l-2 border-primary/70 bg-white/5 backdrop-blur-sm rounded-r-xl hover:bg-white/10 transition-colors"
              >
                <p className="text-xs font-bold text-primary tracking-widest mb-3">0{i + 1}</p>
                <h4 className="text-lg sm:text-xl font-bold mb-3">{title}</h4>
                <p className="text-sm text-white/55 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          {frameworkPillars.length > 3 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllFramework((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                {showAllFramework ? 'Show less' : 'View more'}
                <span className="material-symbols-outlined text-lg">
                  {showAllFramework ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Licensing Advisory */}
      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 sm:px-8 py-12 sm:py-16 md:px-16 text-white shadow-2xl shadow-primary/20">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12">
              <div className="max-w-xl text-center md:text-left">
                <h2 className="text-3xl sm:text-4xl font-black mb-5 sm:mb-6">Strategic Licensing Advisory</h2>
                <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8 leading-relaxed">
                  Dedicated licensing support to help you prepare, document, and structure your application properly from day one.
                </p>
                <ul className="space-y-3 sm:space-y-4 text-left inline-block">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">check_circle</span> Pre-application feasibility study
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">check_circle</span> Document preparation &amp; vetting
                  </li>
                </ul>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/consulting"
                  className="inline-block bg-white text-primary px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-slate-100 transition-colors shadow-lg"
                >
                  Talk to Expert
                </Link>
              </div>
            </div>
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 animate-float-orb" />
            <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/5 animate-float-orb-alt" />
          </div>
        </div>
      </section>

      {/* Background Check Highlight */}
      <section className="px-6 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-charcoal text-white px-6 sm:px-8 py-12 sm:py-16 md:px-16">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12">
              <div className="max-w-xl text-center md:text-left">
                <h2 className="text-3xl sm:text-4xl font-black mb-5 sm:mb-6">Background Check Services</h2>
                <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8 leading-relaxed">
                  Verify the integrity, credibility, and compliance status of individuals and entities before you commit.
                  Our background checks support risk-based due diligence for safer hiring, onboarding, and partnerships.
                </p>
                <ul className="space-y-3 sm:space-y-4 text-left inline-block">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">check_circle</span> Identity, employment, and reference verification
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined">check_circle</span> Sanctions and watchlist screening (OFAC, UN, NIGSAC, others)
                  </li>
                </ul>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/consulting"
                  className="inline-block bg-white text-charcoal px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-slate-100 transition-colors"
                >
                  Request a Check
                </Link>
              </div>
            </div>
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-2xl animate-soft-glow" />
            <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/5 animate-float-orb-alt" />
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="px-6 py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal dark:text-white">Our Engagement Process</h2>
            <p className="mt-3 sm:mt-4 text-charcoal/60 dark:text-slate-400">A structured path to regulatory excellence.</p>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden relative pl-2">
            <div className="absolute left-[27px] top-3 bottom-3 w-px bg-primary/25" aria-hidden />
            <ol className="space-y-6">
              {engagementSteps.map(({ num, title, desc }) => (
                <li key={num} className="relative flex gap-4">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-black text-sm">
                    {num}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-bold text-charcoal dark:text-white mb-1">{title}</h3>
                    <p className="text-sm text-charcoal/60 dark:text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Desktop: connected steps */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden />
              <ol className="grid grid-cols-5 gap-4 lg:gap-6">
                {engagementSteps.map(({ num, title, desc }) => (
                  <li key={num} className="relative flex flex-col items-center text-center group">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 text-primary shadow-lg shadow-primary/10 border border-primary/20 dark:border-slate-600 font-black text-sm group-hover:-translate-y-1 group-hover:shadow-primary/25 transition-all">
                      {num}
                    </div>
                    <h3 className="font-bold text-charcoal dark:text-white mb-2">{title}</h3>
                    <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed max-w-[160px]">{desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 bg-charcoal dark:bg-slate-950 text-white text-center">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-primary/30 blur-3xl animate-float-orb" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-float-orb-alt" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full border border-white/5 animate-soft-glow" />
          <div className="absolute inset-0 grid-overlay opacity-30" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 sm:mb-8 leading-tight">
            Move from compliance intention to compliance <span className="text-primary">structure</span>.
          </h2>
          <p className="text-base sm:text-xl text-white/60 mb-8 sm:mb-12 max-w-2xl mx-auto">
            Stop treating compliance as a hurdle. Start leveraging it as a competitive advantage.
          </p>
          <Link
            to="/consulting"
            className="inline-block bg-primary px-10 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl text-white shadow-xl shadow-primary/30 hover:scale-[1.03] hover:bg-primary/90 transition-all"
          >
            Start Your Assessment
          </Link>
        </div>
      </section>
    </main>
  );
}
