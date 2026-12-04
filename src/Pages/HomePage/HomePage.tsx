import { Link, useLocation } from 'react-router-dom';

const COMPLIANCE_IMAGE = '/hero.png';

export function HomePage() {
  const location = useLocation();
  const adminDenied = (location.state as { adminDenied?: boolean })?.adminDenied;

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

  return (
    <main className="flex-1">
      {adminDenied && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 text-center py-2 px-4 text-sm font-medium">
          Admin access is restricted to authorized emails only.
        </div>
      )}

      {/* Hero Section */}
      <section className="relative px-6 pt-6 pb-16 lg:pt-8 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-[60%]">
              <h1 className="text-4xl sm:text-5xl font-black leading-[1.1] tracking-tight text-charcoal dark:text-white md:text-7xl">
                Build a stronger <span className="text-primary">compliance</span> function with clear structure.
              </h1>
              <p className="mt-8 max-w-xl text-lg text-charcoal/70 dark:text-slate-300 leading-relaxed">
                Strategic regulatory consulting for high-growth financial institutions and fintechs. We move beyond manual checks to integrated governance frameworks.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/consulting"
                  className="rounded-lg bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
                >
                  Request Consultation
                </Link>
                <Link
                  to="/training"
                  className="rounded-lg border border-charcoal/10 dark:border-slate-600 bg-white dark:bg-slate-800/80 px-8 py-4 text-base font-bold text-charcoal dark:text-white hover:bg-charcoal/5 dark:hover:bg-slate-700"
                >
                  Explore Training
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-[40%]">
              <div className="relative rounded-2xl bg-white dark:bg-slate-800/80 p-4 shadow-2xl border border-charcoal/5 dark:border-slate-700 mb-6 sm:mb-0">
                <img alt="Compliance Framework" className="rounded-lg w-full h-auto object-cover" src={COMPLIANCE_IMAGE} />
                <div className="absolute bottom-4 left-4 sm:-bottom-5 sm:-left-5 rounded-lg bg-primary px-5 py-4 text-white shadow-xl">
                  <p className="text-2xl sm:text-3xl font-bold">100%</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest opacity-80">Licensing Success</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling strip */}
      <div className="bg-charcoal text-white py-6 overflow-hidden">
        <div className="flex whitespace-nowrap gap-12 animate-infinite-scroll px-6">
          {[
            'Compliance Strategy',
            'Licensing Advisory',
            'Operational Risk',
            'Regulatory Audit',
            'Governance Framework',
          ].concat([
            'Compliance Strategy',
            'Licensing Advisory',
            'Operational Risk',
            'Regulatory Audit',
            'Governance Framework',
          ]).map((label, i) => (
            <div key={`${label}-${i}`} className="flex items-center gap-4 shrink-0 font-bold uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-primary scale-75">circle</span>
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Our Clients */}
      <section className="px-6 py-20 bg-white dark:bg-slate-800/40 border-b border-charcoal/5 dark:border-slate-700">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center gap-3 mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Trusted by</p>
            <h2 className="text-3xl font-bold text-charcoal dark:text-white md:text-4xl tracking-tight">Our Clients</h2>
            <div className="h-1 w-16 bg-primary rounded-full" />
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0 max-w-4xl mx-auto">
            <div className="flex-1 flex flex-col items-center gap-2 px-8">
              <p className="text-2xl md:text-3xl font-black tracking-tight text-charcoal dark:text-white text-center">
                Onepurze Payment
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary/80">
                WALLEX Payment
              </p>
            </div>
            <div className="hidden md:block w-px h-20 bg-charcoal/15 dark:bg-slate-600 shrink-0" aria-hidden />
            <div className="md:hidden w-16 h-px bg-charcoal/15 dark:bg-slate-600" aria-hidden />
            <div className="flex-1 flex flex-col items-center gap-2 px-8">
              <p className="text-2xl md:text-3xl font-black tracking-tight text-charcoal dark:text-white text-center">
                Lawpavilion
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary/80">
                Business Solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Strategy / Risk / Audit - 3 columns */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          <div className="group transition-all duration-300 hover:translate-y-[-2px]">
            <div className="h-1 w-12 bg-primary mb-6 transition-all duration-300 group-hover:w-full rounded-full" />
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">Regulatory Strategy</h3>
            <p className="text-charcoal/60 dark:text-slate-300 leading-relaxed">
              We align your business objectives with global regulatory expectations, ensuring a seamless path to market entry and sustained operation.
            </p>
          </div>
          <div className="group transition-all duration-300 hover:translate-y-[-2px]">
            <div className="h-1 w-12 bg-primary mb-6 transition-all duration-300 group-hover:w-full rounded-full" />
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">Risk Management</h3>
            <p className="text-charcoal/60 dark:text-slate-300 leading-relaxed">
              Identify, quantify, and mitigate systemic vulnerabilities before they impact your license or reputation.
            </p>
          </div>
          <div className="group transition-all duration-300 hover:translate-y-[-2px]">
            <div className="h-1 w-12 bg-primary mb-6 transition-all duration-300 group-hover:w-full rounded-full" />
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">Internal Audit</h3>
            <p className="text-charcoal/60 dark:text-slate-300 leading-relaxed">
              Rigorous third-party evaluations designed to satisfy regulators and provide internal stakeholders with absolute clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Core Deliverables - full list from old content, new design */}
      <section className="px-6 py-24 bg-white dark:bg-slate-800/40">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start gap-4 mb-16">
            <h2 className="text-3xl font-bold text-charcoal dark:text-white md:text-4xl tracking-tight">Core Deliverables</h2>
            <div className="h-1 w-20 bg-primary" />
            <p className="text-charcoal/60 dark:text-slate-400 max-w-2xl">We don&apos;t just advise; we build the infrastructure required to scale securely.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map(({ icon, title, desc }) => (
              <div key={title} className="group flex flex-col gap-4 border border-charcoal/5 dark:border-slate-700 p-8 rounded-xl hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-900/50">
                <span className="material-symbols-outlined text-primary text-4xl">{icon}</span>
                <h3 className="text-xl font-bold text-charcoal dark:text-white">{title}</h3>
                <p className="text-sm text-charcoal/60 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="bg-charcoal dark:bg-slate-800 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight mb-6">Compliance Department Framework</h2>
            <p className="text-lg text-white/60">Our proprietary model for building scalable, high-performance compliance units.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frameworkPillars.map(({ title, desc }) => (
              <div key={title} className="p-8 border-l-2 border-primary/60 bg-white/5">
                <h4 className="text-xl font-bold mb-4">{title}</h4>
                <p className="text-sm text-white/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing Advisory */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 md:px-16 text-white">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <h2 className="text-4xl font-black mb-6">Strategic Licensing Advisory</h2>
                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                  Dedicated licensing support to help you prepare, document, and structure your application properly from day one.
                </p>
                <ul className="space-y-4">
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
                  className="inline-block bg-white text-primary px-10 py-5 rounded-xl font-bold text-lg hover:bg-slate-100 dark:hover:bg-slate-200 transition-colors"
                >
                  Talk to Expert
                </Link>
              </div>
            </div>
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/5" />
          </div>
        </div>
      </section>

      {/* Background Check Highlight */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-charcoal text-white px-8 py-16 md:px-16">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                <h2 className="text-4xl font-black mb-6">Background Check Services</h2>
                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                  Verify the integrity, credibility, and compliance status of individuals and entities before you commit.
                  Our background checks support risk-based due diligence for safer hiring, onboarding, and partnerships.
                </p>
                <ul className="space-y-4">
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
                  className="inline-block bg-white text-charcoal px-10 py-5 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors"
                >
                  Request a Check
                </Link>
              </div>
            </div>
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/5" />
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="px-6 py-24 bg-background-light dark:bg-background-dark">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-charcoal dark:text-white">Our Engagement Process</h2>
            <p className="mt-4 text-charcoal/60 dark:text-slate-400">A structured path to regulatory excellence.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-bold text-xl">1</div>
              <h3 className="font-bold text-charcoal dark:text-white mb-2">Discovery</h3>
              <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed">In-depth assessment of current status.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-bold text-xl">2</div>
              <h3 className="font-bold text-charcoal dark:text-white mb-2">Gap Analysis</h3>
              <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed">Identifying regulatory shortfalls.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-bold text-xl">3</div>
              <h3 className="font-bold text-charcoal dark:text-white mb-2">Framework</h3>
              <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed">Custom solution architecture.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-bold text-xl">4</div>
              <h3 className="font-bold text-charcoal dark:text-white mb-2">Implementation</h3>
              <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed">Hands-on setup and training.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-lg border border-primary/20 dark:border-slate-600 font-bold text-xl">5</div>
              <h3 className="font-bold text-charcoal dark:text-white mb-2">Handover</h3>
              <p className="text-xs text-charcoal/60 dark:text-slate-400 leading-relaxed">Continuous support & monitoring.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-32 bg-charcoal dark:bg-slate-800 text-white text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Move from compliance intention to compliance <span className="text-primary">structure</span>.
          </h2>
          <p className="text-xl text-white/60 mb-12">Stop treating compliance as a hurdle. Start leveraging it as a competitive advantage.</p>
          <Link to="/consulting" className="inline-block bg-primary px-12 py-5 rounded-lg font-bold text-xl text-white hover:scale-105 transition-transform">
            Start Your Assessment
          </Link>
        </div>
      </section>
    </main>
  );
}
