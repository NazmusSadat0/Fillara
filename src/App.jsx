import React, { useState } from 'react';
import {
  TrendingDown,
  PhoneCall,
  CalendarX,
  Sparkles,
  CalendarCheck,
  Bell,
  Check,
  Plus,
  X,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const FAQS = [
  {
    q: 'Do I need to change my practice management software?',
    a: 'No. Fillara AI works alongside your existing systems — Dentrix, Eaglesoft, Jane App and others.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most practices are live within 7 days.',
  },
  {
    q: 'Will patients know this is automated?',
    a: "Messages are personalized and feel completely natural. Most patients think it's your team reaching out.",
  },
  {
    q: 'Is this HIPAA compliant?',
    a: 'Yes. All patient data and outreach workflows are built with HIPAA compliance and strict privacy safeguards.',
  },
  {
    q: "What if patients don't respond?",
    a: 'Our sequences handle non-responders with follow-up timing logic built in.',
  },
  {
    q: 'How much does it cost?',
    a: "Pricing depends on your practice size. Book a free call and we'll give you a custom quote.",
  },
];

function ToothLogo({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className}>
      <rect width="36" height="36" rx="9" fill="#0e2a35" />
      <path
        d="M12.5 10C10 10 8.5 12.2 8.8 15.2C9.2 18.8 10.6 25.5 13 25.8C14.6 26 15.6 22.8 18 22.8C20.4 22.8 21.4 26 23 25.8C25.4 25.5 26.8 18.8 27.2 15.2C27.5 12.2 26 10 23.5 10C21.5 10 20.1 11.2 18 11.2C15.9 11.2 14.5 10 12.5 10Z"
        stroke="#00d2b4"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 17.5H14.5L16.2 14.5L18.5 20L20.5 17.5H25"
        stroke="#00d2b4"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EcgDivider() {
  return (
    <div className="w-full overflow-hidden py-6 opacity-70">
      <svg
        viewBox="0 0 1200 60"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-12"
      >
        <path
          d="M0 30 H240 L260 10 L280 50 L300 30 H1200"
          stroke="#00d2b4"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    problem: '',
  });

  const openModal = () => {
    setSubmitted(false);
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="home" className="min-h-screen bg-[#0b1623] text-white antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#0b1623]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <ToothLogo />
            <span>
              Fillara.<span className="text-[#00d2b4]">AI</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#how-it-works" className="hover:text-white transition">
              How It Works
            </a>
            <a href="#results" className="hover:text-white transition">
              Results
            </a>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a href="#faq" className="hover:text-white transition">
              FAQ
            </a>
          </nav>

          <button
            onClick={openModal}
            className="bg-[#00d2b4] hover:bg-[#00bfa3] text-[#071a1a] font-semibold text-sm px-5 py-2.5 rounded-lg transition cursor-pointer"
          >
            Book a Call
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-8 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0e2a35] border border-[#00d2b4]/25 text-[#00d2b4] text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d2b4]" />
            AI Automation for Dental Practices
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6">
            Your dental practice has dormant patients worth thousands.{' '}
            <span className="text-[#00d2b4]">
              We bring them back — automatically.
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Fillara AI builds done-for-you patient reactivation and appointment
            booking systems for dental practices. No new software to learn. No
            extra work for your team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={openModal}
              className="w-full sm:w-auto bg-[#00d2b4] hover:bg-[#00bfa3] text-[#071a1a] font-semibold px-7 py-3.5 rounded-lg transition cursor-pointer"
            >
              Book a Free Strategy Call
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-7 py-3.5 rounded-lg transition"
            >
              See How It Works
            </a>
          </div>

          {/* Hero Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto pt-4 pb-8">
            <div>
              <div className="text-3xl font-bold text-[#00d2b4]">15–40</div>
              <div className="text-xs text-slate-400 mt-1">
                Patients Reactivated / Month
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00d2b4]">Up to 60%</div>
              <div className="text-xs text-slate-400 mt-1">Fewer No-Shows</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00d2b4]">7 Days</div>
              <div className="text-xs text-slate-400 mt-1">
                From Start to Live
              </div>
            </div>
          </div>
        </div>

        <EcgDivider />
      </section>

      {/* Problem Section */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 leading-tight">
            The hidden revenue problem
            <br />
            every dental practice has.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                icon: TrendingDown,
                text: "Hundreds of patients on your list who haven't returned in 6–18 months.",
              },
              {
                icon: PhoneCall,
                text: 'Your front desk is too busy to manually follow up with every overdue patient.',
              },
              {
                icon: CalendarX,
                text: "Patients forget, cancel, and don't rebook — and nobody chases them.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#101e2e] border border-white/10 rounded-xl p-7 text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0e2a35] flex items-center justify-center text-[#00d2b4] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#0e222e] border border-[#00d2b4]/25 rounded-xl p-6 text-center">
            <p className="text-base sm:text-lg font-medium text-white">
              The average dental practice loses{' '}
              <span className="text-[#00d2b4] font-bold">
                $50,000–$150,000 per year
              </span>{' '}
              in reactivatable patient revenue. We fix that.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-[#f8fbfb] text-[#0d1b2a] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#00a890] mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-14 leading-tight">
            Three steps. Zero lift from
            <br />
            your team.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-10">
            {[
              {
                step: '01',
                title: 'We Identify',
                desc: 'We analyze your patient list and find dormant patients (6–18 months inactive).',
              },
              {
                step: '02',
                title: 'AI Reaches Out',
                desc: 'Our AI sends personalized WhatsApp messages that feel human, not robotic.',
              },
              {
                step: '03',
                title: 'They Book',
                desc: 'Patients click, confirm, and book directly — your calendar fills automatically.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100"
              >
                <div className="text-2xl font-extrabold text-[#00c4a7] mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-slate-500">
            You don&apos;t touch a thing.{' '}
            <span className="font-semibold text-[#0d1b2a]">
              We build it, run it, and optimize it for you.
            </span>
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-[#0b1623] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#00d2b4] mb-3">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              What we build for you.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Patient Reactivation System',
                points: [
                  'AI-powered WhatsApp outreach to dormant patients',
                  'Personalized, multi-step follow-up sequences',
                  'Tracks responses and books appointments automatically',
                ],
              },
              {
                icon: CalendarCheck,
                title: 'Appointment Booking Chatbot',
                points: [
                  '24/7 WhatsApp or website chatbot',
                  'Books, confirms, and reschedules without human input',
                  'Handles FAQs, directions, and pre-visit instructions',
                ],
              },
              {
                icon: Bell,
                title: 'No-Show Reduction System',
                points: [
                  'Automated reminders (24hr and 2hr before)',
                  'Easy one-tap rescheduling',
                  'Reduces cancellations and keeps chairs full',
                ],
              },
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#101e2e] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#0e2a35] flex items-center justify-center text-[#00d2b4] mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold mb-4">{service.title}</h3>
                    <ul className="space-y-3 mb-8">
                      {service.points.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00d2b4] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={openModal}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00d2b4] hover:text-[#33e2c8] transition cursor-pointer w-fit"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="bg-[#eaf7f5] text-[#0d1b2a] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#00a890] mb-3">
            Results
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-14 leading-tight">
            What dental practices see in
            <br />
            the first 30 days.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { stat: '15–40', label: 'Dormant patients reactivated per month' },
              { stat: '60%', label: 'Reduction in no-shows' },
              { stat: '3–5x', label: 'ROI on automation investment' },
              { stat: '7 days', label: 'Average time to go live' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-[#00d2b4]/15"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#00b89e] mb-2">
                  {item.stat}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 max-w-xl mx-auto">
            These results are based on industry benchmarks for dental practices
            using automated patient reactivation systems.
          </p>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="bg-white text-[#0d1b2a] py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Illustration Card */}
          <div className="bg-[#eaf7f5] rounded-3xl aspect-square max-w-md w-full mx-auto flex items-center justify-center p-10">
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full">
              <path
                d="M82 65C64 65 53 80 56 102C59 128 70 176 88 178C100 179 107 154 120 154C133 154 140 179 152 178C170 176 181 128 184 102C187 80 176 65 158 65C144 65 134 74 120 74C106 74 96 65 82 65Z"
                fill="#ffffff"
                stroke="#0d1b2a"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Sparkles */}
              <circle cx="98" cy="104" r="3" fill="#00c4a7" />
              <circle cx="144" cy="96" r="2.5" fill="#00c4a7" />
              <path
                d="M178 66L181 73L188 76L181 79L178 86L175 79L168 76L175 73L178 66Z"
                fill="#00c4a7"
              />
              {/* ECG Line */}
              <path
                d="M20 165H85L98 140L112 185L125 165H220"
                stroke="#00c4a7"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Checklist */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-[#00a890] mb-3">
              Who It&apos;s For
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 leading-tight">
              Built for practices like yours.
            </h2>

            <ul className="space-y-4">
              {[
                'Solo or multi-dentist practices with 500+ patient records',
                'Practices losing patients to competitors without knowing why',
                'Front desks too overwhelmed to do manual follow-ups',
                'Dentists who want consistent bookings without more marketing spend',
                'Practices already using Dentrix, Eaglesoft, or Jane App',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-[#e0f7f4] text-[#00a890] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#f8fbfb] text-[#0d1b2a] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#00a890] mb-3">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Common questions.
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#0d1b2a]">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#e6f7f5] text-[#00a890] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-[#0b1623] py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-5">
            Ready to fill your schedule
            <br />
            <span className="text-[#00d2b4]">without lifting a finger?</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
            Book a free 20-minute strategy call. We&apos;ll show you exactly how
            many dormant patients you have and what a reactivation system would
            look like for your practice.
          </p>
          <button
            onClick={openModal}
            className="bg-[#00d2b4] hover:bg-[#00bfa3] text-[#071a1a] font-semibold px-8 py-4 rounded-lg transition cursor-pointer mb-4"
          >
            Book Your Free Call
          </button>
          <p className="text-xs text-slate-500">
            No pressure. No sales pitch. Just a clear plan.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#09121d] border-t border-white/10 pt-14 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 font-bold text-lg mb-3">
                <ToothLogo />
                <span>Fillara AI</span>
              </div>
              <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                Turn your silent patient list into a fully booked schedule — on
                autopilot.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#home" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    onClick={openModal}
                    className="hover:text-white transition cursor-pointer"
                  >
                    Book a Call
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4">Get in touch</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="mailto:nazmus@nazmussadat.com"
                    className="hover:text-white transition"
                  >
                    nazmus@nazmussadat.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801813874734"
                    className="hover:text-white transition"
                  >
                    +880 1813 874734
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <span>© 2025 Fillara AI. All rights reserved.</span>
            <span>Built for dental practices that want fuller schedules.</span>
          </div>
        </div>
      </footer>

      {/* Strategy Call Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white text-[#0d1b2a] rounded-2xl max-w-md w-full p-7 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#00b89e] mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Request received!</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Thanks, {formData.fullName || 'there'}. We&apos;ll reach out
                  within 24 hours to schedule your strategy call.
                </p>
                <button
                  onClick={() => setModalOpen(false)}
                  className="bg-[#00d2b4] hover:bg-[#00bfa3] text-[#071a1a] font-semibold px-6 py-2.5 rounded-lg cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-1">
                  Book your free strategy call
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Tell us about your practice and we&apos;ll be in touch within
                  24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Jane Smith"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#00b89e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@practice.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#00b89e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone (with country code)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+14155551234"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#00b89e]"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">
                      Include your country code, starting with +.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      What&apos;s your biggest problem right now?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. We have hundreds of dormant patients and no time to follow up..."
                      value={formData.problem}
                      onChange={(e) =>
                        setFormData({ ...formData, problem: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#00b89e] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00d2b4] hover:bg-[#00bfa3] text-[#071a1a] font-semibold py-3 rounded-lg transition cursor-pointer"
                  >
                    Submit
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}