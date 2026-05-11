import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// ── helpers ────────────────────────────────────────────────────────────────

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

// ── sub-components ─────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why' },
    { label: 'List Property', href: '#list-property' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ]
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 shadow-md"
      style={{ background: '#0B3D91' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 no-underline">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
            style={{ background: '#F4B400', color: '#0B3D91' }}
          >
            AE
          </div>
          <span
            className="font-bold text-white text-base sm:text-lg tracking-wide"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            ABUHUMAID
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/90 hover:text-white text-sm font-medium transition-colors no-underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/2349018883988"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all no-underline"
            style={{ background: '#F4B400', color: '#0B3D91' }}
          >
            WhatsApp Us
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3" style={{ background: '#0B3D91' }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white/90 hover:text-white text-sm font-medium no-underline py-1 border-b border-white/10"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/2349018883988"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-4 py-2 rounded-full text-sm font-semibold text-center no-underline"
            style={{ background: '#F4B400', color: '#0B3D91' }}
          >
            WhatsApp Us
          </a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background: 'linear-gradient(135deg, #0B3D91 0%, #0a2d6b 40%, #071e4a 100%)',
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-20 right-0 w-80 h-80 rounded-full opacity-10"
        style={{ background: '#F4B400', transform: 'translate(30%, -20%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: '#F4B400', transform: 'translate(-30%, 30%)' }}
      />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F4B400' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          style={{ background: 'rgba(244,180,0,0.15)', color: '#F4B400', border: '1px solid rgba(244,180,0,0.3)' }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: '#F4B400' }}
          />
          Based in Kano · Serving All Nigeria
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          ABUHUMAID
          <br />
          <span style={{ color: '#F4B400' }}>ENTERPRISES</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Trusted Multi-Service Business in Nigeria
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/2349018883988"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 no-underline shadow-lg"
            style={{ background: '#25D366', color: '#fff' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Contact on WhatsApp
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 no-underline border-2"
            style={{ borderColor: '#F4B400', color: '#F4B400' }}
          >
            View Services
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: '7+', label: 'Business Lines' },
            { val: '500+', label: 'Satisfied Clients' },
            { val: '5+', label: 'States Served' },
            { val: '10+', label: 'Years Experience' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-3xl font-extrabold"
                style={{ color: '#F4B400', fontFamily: 'Poppins, sans-serif' }}
              >
                {s.val}
              </div>
              <div className="text-white/60 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs">
        <span>Scroll</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="animate-bounce"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 px-6" style={{ background: '#f8f9fc' }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            About Us
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight"
            style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
          >
            Building Trust Across <br />
            <span style={{ color: '#F4B400' }}>Every Sector</span> We Serve
          </h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            ABUHUMAID Enterprises is a premier multi-service business headquartered in Kano, Nigeria. Founded on the principles of integrity, excellence, and reliability, we deliver a wide spectrum of services to individuals, businesses, and institutions across the country.
          </p>
          <p className="text-gray-600 leading-relaxed mb-5">
            From verified real estate deals and quality automobile sales to cosmetics, medical consumables, importation, and petrochemicals — we are your one-stop partner for trusted transactions in Nigeria's evolving marketplace.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our deep roots in Northern Nigeria and our extensive network across Kano, Abuja, Lagos, and beyond allow us to deliver services with speed, transparency, and an unwavering commitment to client satisfaction.
          </p>
          <div className="flex gap-4">
            <a
              href="#services"
              className="px-6 py-3 rounded-full font-semibold text-sm no-underline transition-all hover:opacity-90"
              style={{ background: '#0B3D91', color: '#fff' }}
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-semibold text-sm no-underline transition-all border-2 hover:bg-gray-100"
              style={{ borderColor: '#0B3D91', color: '#0B3D91' }}
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="relative">
          <div
            className="rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #0B3D91, #071e4a)' }}
          >
            <div className="p-10 text-white">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🏘️', label: 'Real Estate' },
                  { icon: '🚗', label: 'Automobiles' },
                  { icon: '💄', label: 'Cosmetics' },
                  { icon: '🌍', label: 'Importation' },
                  { icon: '💊', label: 'Medical' },
                  { icon: '⚡', label: 'Petrochemicals' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(244,180,0,0.1)', border: '1px solid rgba(244,180,0,0.2)' }}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-medium text-white/90">{item.label}</span>
                  </div>
                ))}
              </div>
              <div
                className="mt-8 p-4 rounded-xl text-center"
                style={{ background: 'rgba(244,180,0,0.15)', border: '1px solid rgba(244,180,0,0.3)' }}
              >
                <div className="text-2xl font-bold" style={{ color: '#F4B400' }}>
                  Kano, Nigeria
                </div>
                <div className="text-white/70 text-sm mt-1">Headquarters & Serving All Nigeria</div>
              </div>
            </div>
          </div>
          {/* Floating badge */}
          <div
            className="absolute -bottom-4 -left-4 shadow-xl rounded-2xl px-5 py-3 text-sm font-bold"
            style={{ background: '#F4B400', color: '#0B3D91' }}
          >
            ✓ Trusted & Verified Deals
          </div>
        </div>
      </div>
    </section>
  )
}

const SERVICES = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Real Estate & Property',
    desc: 'Buy, sell, or lease land, houses, shops, and warehouses across Nigeria. We handle property listing, verification, and smooth transactions.',
    highlights: ['Property Verification', 'Land & Housing', 'Commercial Spaces'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Automobile Sales',
    desc: 'Quality new and used vehicles sourced locally and internationally. Cars, SUVs, trucks, and commercial vehicles available for individuals and businesses.',
    highlights: ['New & Used Vehicles', 'Local & Imported', 'All Vehicle Types'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Cosmetics Supply',
    desc: 'Premium beauty products, skincare, and cosmetics from trusted brands. We supply to retailers, salons, and individual buyers across Nigeria.',
    highlights: ['Beauty Products', 'Skincare Lines', 'Retail & Wholesale'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    title: 'Importation Services',
    desc: 'Reliable importation of goods from China, UAE, Europe, and beyond. We handle documentation, shipping, and customs clearance for your cargo.',
    highlights: ['Goods Sourcing', 'Customs Clearance', 'Door-to-Door Delivery'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 8h1a4 4 0 010 8h-1" />
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: 'Drugs & Medical Consumables',
    desc: 'Supply of pharmaceutical products, medical consumables, and health commodities to hospitals, clinics, pharmacies, and health facilities.',
    highlights: ['Pharmaceuticals', 'Medical Supplies', 'Health Consumables'],
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Petrochemical Supply',
    desc: 'Supply of petroleum products, chemicals, and industrial consumables to businesses and industries. Reliable sourcing and timely delivery nationwide.',
    highlights: ['Petroleum Products', 'Industrial Chemicals', 'Bulk Supply'],
  },
]

function Services() {
  return (
    <section id="services" className="py-20 px-6" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            What We Do
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold mb-4"
            style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
          >
            Our Core Services
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            From real estate to petrochemicals, ABUHUMAID Enterprises delivers trusted solutions across multiple industries in Nigeria.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((svc) => (
            <div
              key={svc.title}
              className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ border: '1px solid #e8ecf4', background: '#fff' }}
            >
              {/* Hover top border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: '#F4B400' }}
              />
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: 'rgba(11,61,145,0.07)', color: '#0B3D91' }}
              >
                {svc.icon}
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
              >
                {svc.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{svc.desc}</p>
              <ul className="flex flex-col gap-2">
                {svc.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: '#F4B400' }}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const reasons = [
    {
      icon: '✅',
      title: 'Genuine Products',
      desc: 'Every product and goods we supply is sourced from verified, reputable suppliers. No counterfeits — ever.',
    },
    {
      icon: '🏡',
      title: 'Verified Properties',
      desc: 'We conduct thorough documentation checks and site verification before listing any property for sale or lease.',
    },
    {
      icon: '🤝',
      title: 'Trusted Deals',
      desc: 'Our track record speaks for itself. Hundreds of satisfied clients across Nigeria trust ABUHUMAID for every deal.',
    },
    {
      icon: '⚡',
      title: 'Reliable Service',
      desc: 'Fast, responsive, and professional — we deliver on our promises, every time, across every service we offer.',
    },
  ]
  return (
    <section
      id="why"
      className="py-20 px-6"
      style={{ background: 'linear-gradient(135deg, #0B3D91 0%, #071e4a 100%)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            Why ABUHUMAID?
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Why Choose Us
          </h2>
          <p className="text-white/60 max-w-lg mx-auto text-base">
            We set the standard for trusted business dealings in Nigeria's competitive marketplace.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-2xl p-7 text-center transition-transform hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(244,180,0,0.2)' }}
            >
              <div className="text-5xl mb-4">{r.icon}</div>
              <h3
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {r.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PropertyForm() {
  const [fields, setFields] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    propertyType: '',
    location: '',
    description: '',
    priceRange: '',
    contactMethod: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/property-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({
        'form-name': 'property-listing',
        fullName: fields.fullName,
        phone: fields.phone,
        whatsapp: fields.whatsapp,
        propertyType: fields.propertyType,
        location: fields.location,
        description: fields.description,
        priceRange: fields.priceRange,
        contactMethod: fields.contactMethod,
      }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  const inputCls =
    'w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 transition-all'
  const inputStyle = { borderColor: '#dde2ef', focusRingColor: '#0B3D91' }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">✅</div>
        <h3
          className="text-2xl font-bold mb-3"
          style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
        >
          Submission Received!
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Thank you for submitting your property. ABUHUMAID Enterprises will contact you shortly.
        </p>
      </div>
    )
  }

  return (
    <section id="list-property" className="py-20 px-6" style={{ background: '#f8f9fc' }}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            Property Listing
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold mb-4"
            style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
          >
            List Your Property With ABUHUMAID
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Fill the form below and our property team will reach out to discuss your listing within 24 hours.
          </p>
        </div>

        <div
          className="rounded-3xl p-8 md:p-12 shadow-xl"
          style={{ background: '#fff', border: '1px solid #e8ecf4' }}
        >
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="property-listing" />
            {/* Honeypot */}
            <input type="text" name="bot-field" className="hidden" aria-hidden="true" />

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Full Name <span style={{ color: '#F4B400' }}>*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={fields.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span style={{ color: '#F4B400' }}>*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={fields.phone}
                  onChange={handleChange}
                  required
                  placeholder="+234 XXX XXX XXXX"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={fields.whatsapp}
                  onChange={handleChange}
                  placeholder="+234 XXX XXX XXXX"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Property Type <span style={{ color: '#F4B400' }}>*</span>
                </label>
                <select
                  name="propertyType"
                  value={fields.propertyType}
                  onChange={handleChange}
                  required
                  className={inputCls}
                  style={inputStyle}
                >
                  <option value="">Select type…</option>
                  <option value="Land">Land</option>
                  <option value="House">House</option>
                  <option value="Shop">Shop</option>
                  <option value="Warehouse">Warehouse</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Property Location <span style={{ color: '#F4B400' }}>*</span>
              </label>
              <input
                type="text"
                name="location"
                value={fields.location}
                onChange={handleChange}
                required
                placeholder="e.g. Nasarawa GRA, Kano"
                className={inputCls}
                style={inputStyle}
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Property Description <span style={{ color: '#F4B400' }}>*</span>
              </label>
              <textarea
                name="description"
                value={fields.description}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Describe the property — size, features, condition, title type…"
                className={inputCls}
                style={inputStyle}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Asking Price Range <span style={{ color: '#F4B400' }}>*</span>
                </label>
                <input
                  type="text"
                  name="priceRange"
                  value={fields.priceRange}
                  onChange={handleChange}
                  required
                  placeholder="e.g. ₦5M – ₦10M"
                  className={inputCls}
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Preferred Contact Method
                </label>
                <select
                  name="contactMethod"
                  value={fields.contactMethod}
                  onChange={handleChange}
                  className={inputCls}
                  style={inputStyle}
                >
                  <option value="">Select…</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Email">Email</option>
                  <option value="In Person">In Person</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Upload Property Images
              </label>
              <div
                className="border-2 border-dashed rounded-xl p-8 text-center text-sm text-gray-400"
                style={{ borderColor: '#dde2ef' }}
              >
                <svg
                  className="mx-auto mb-2 text-gray-300"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <p>Send property images via WhatsApp after submitting this form</p>
                <a
                  href="https://wa.me/2349018883988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs font-semibold no-underline"
                  style={{ color: '#25D366' }}
                >
                  +2349018883988
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl font-bold text-base transition-all hover:opacity-90 disabled:opacity-60"
              style={{ background: '#0B3D91', color: '#fff' }}
            >
              {loading ? 'Submitting…' : 'Submit Property Listing'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

const GALLERY_ITEMS = [
  { label: 'Modern Villa', category: 'Real Estate', bg: 'linear-gradient(135deg, #1a3a6b, #0B3D91)', emoji: '🏡' },
  { label: 'Commercial Land', category: 'Real Estate', bg: 'linear-gradient(135deg, #0B3D91, #1565C0)', emoji: '🏗️' },
  { label: 'Premium SUV', category: 'Automobiles', bg: 'linear-gradient(135deg, #222, #444)', emoji: '🚙' },
  { label: 'Luxury Sedan', category: 'Automobiles', bg: 'linear-gradient(135deg, #1a1a2e, #16213e)', emoji: '🚗' },
  { label: 'Beauty Products', category: 'Cosmetics', bg: 'linear-gradient(135deg, #c0392b, #e74c3c)', emoji: '💄' },
  { label: 'Skincare Range', category: 'Cosmetics', bg: 'linear-gradient(135deg, #8e44ad, #9b59b6)', emoji: '✨' },
  { label: 'Imported Goods', category: 'Importation', bg: 'linear-gradient(135deg, #27ae60, #2ecc71)', emoji: '📦' },
  { label: 'Petrochemicals', category: 'Petrochemicals', bg: 'linear-gradient(135deg, #e67e22, #f39c12)', emoji: '⚡' },
]

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const categories = ['All', 'Real Estate', 'Automobiles', 'Cosmetics', 'Importation', 'Petrochemicals']
  const filtered =
    activeFilter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === activeFilter)

  return (
    <section id="gallery" className="py-20 px-6" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            Portfolio
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold mb-4"
            style={{ color: '#0B3D91', fontFamily: 'Poppins, sans-serif' }}
          >
            Our Gallery
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base mb-8">
            A glimpse into our diverse portfolio of properties, vehicles, products, and services.
          </p>
          {/* Filter pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={
                  activeFilter === cat
                    ? { background: '#0B3D91', color: '#fff' }
                    : { background: '#f1f4fb', color: '#555' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.label}
              className="relative rounded-2xl overflow-hidden aspect-square flex items-end justify-start group cursor-pointer hover:scale-105 transition-transform duration-300"
              style={{ background: item.bg }}
            >
              <div className="absolute inset-0 flex items-center justify-center text-6xl">
                {item.emoji}
              </div>
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }}
              />
              <div className="relative z-10 p-4">
                <div className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {item.label}
                </div>
                <div
                  className="text-xs font-semibold mt-0.5 px-2 py-0.5 rounded-full inline-block"
                  style={{ background: 'rgba(244,180,0,0.3)', color: '#F4B400' }}
                >
                  {item.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/contact-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  const inputCls = 'w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 transition-all bg-white/10 text-white placeholder-white/40'

  return (
    <section
      id="contact"
      className="py-20 px-6"
      style={{ background: 'linear-gradient(135deg, #071e4a 0%, #0B3D91 100%)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="text-sm font-bold uppercase tracking-widest mb-3 block"
            style={{ color: '#F4B400' }}
          >
            Get In Touch
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Contact Us
          </h2>
          <p className="text-white/60 max-w-lg mx-auto text-base">
            Ready to do business? Reach out via any channel and our team will respond promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="flex flex-col gap-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.02 1.18 2 2 0 012 .02h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                ),
                label: 'Phone',
                value: '+2348069770711',
                href: 'tel:+2348069770711',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                ),
                label: 'WhatsApp',
                value: '+2349018883988',
                href: 'https://wa.me/2349018883988',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                label: 'Location',
                value: 'Kano, Nigeria',
                href: undefined,
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                ),
                label: 'Service Areas',
                value: 'Kano · Abuja · Lagos · Northern Nigeria',
                href: undefined,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background: '#F4B400', color: '#0B3D91' }}
                >
                  {item.icon}
                </div>
                <div>
                  <div className="text-white/50 text-xs font-semibold uppercase tracking-wide mb-1">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white font-semibold text-base no-underline hover:text-yellow-300 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-white font-semibold text-base">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div
            className="rounded-3xl p-8"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Message Received!
                </h3>
                <p className="text-white/60">We'll get back to you shortly.</p>
              </div>
            ) : (
              <>
                <h3
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Send Us a Message
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input type="hidden" name="form-name" value="contact" />
                  <input type="text" name="bot-field" className="hidden" aria-hidden="true" />
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-1.5">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      required
                      placeholder="Full name"
                      className={inputCls}
                      style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={fields.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className={inputCls}
                      style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={fields.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="How can we help you?"
                      className={inputCls}
                      style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="py-4 rounded-xl font-bold text-base transition-all hover:opacity-90 disabled:opacity-60 mt-2"
                    style={{ background: '#F4B400', color: '#0B3D91' }}
                  >
                    {loading ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: '#071e4a' }} className="py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
              style={{ background: '#F4B400', color: '#0B3D91' }}
            >
              AE
            </div>
            <div>
              <div
                className="text-white font-extrabold text-lg"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                ABUHUMAID ENTERPRISES
              </div>
              <div className="text-white/40 text-xs">Kano, Nigeria · Serving All Nigeria</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {['#about', '#services', '#why', '#list-property', '#gallery', '#contact'].map((href) => (
              <a
                key={href}
                href={href}
                className="text-white/50 hover:text-white no-underline transition-colors capitalize"
              >
                {href.replace('#', '').replace('-', ' ')}
              </a>
            ))}
          </div>

          <div className="flex gap-3">
            <a
              href="tel:+2348069770711"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all no-underline hover:opacity-80"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              title="Call us"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.02 1.18 2 2 0 012 .02h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
            </a>
            <a
              href="https://wa.me/2349018883988"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all no-underline hover:opacity-80"
              style={{ background: '#25D366' }}
              title="WhatsApp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="mt-8 pt-6 text-center text-xs text-white/30"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          © 2026 ABUHUMAID ENTERPRISES. All Rights Reserved. · Kano, Nigeria
        </div>
      </div>
    </footer>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/2349018883988"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl no-underline transition-transform hover:scale-110"
      style={{ background: '#25D366' }}
      title="Chat on WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {/* Pulse ring */}
      <span
        className="absolute w-full h-full rounded-full animate-ping opacity-30"
        style={{ background: '#25D366' }}
      />
    </a>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <PropertyForm />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
