'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Stethoscope,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Heart,
  Activity,
  Sparkles,
  Shield,
  Flower2,
  Sun,
  Star,
  Leaf,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Quote,
  ArrowRight,
} from 'lucide-react'
import { useScrollAnimate } from '@/hooks/use-scroll-animate'

// ─── Theme Colors ───────────────────────────────────────────────────────────
const PRIMARY = '#be185d'
const ACCENT = '#ec4899'
const DARK = '#1a2744'
const LIGHT_BG = '#fdf2f8'
const CARD_BG = '#ffffff'

// ─── Data ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '#gyn-home' },
  { label: 'About', href: '#gyn-about' },
  { label: 'Treatments', href: '#gyn-treatments' },
  { label: 'Doctors', href: '#gyn-doctors' },
  { label: 'Contact', href: '#gyn-contact' },
]

const HERO_SLIDES = [
  {
    image: '/gyn-hero1.png',
    title: 'Sahjanand Hospital — Gynecology & Obstetrics',
    subtitle: 'Comprehensive Women\'s Healthcare in Rajula',
  },
  {
    image: '/gyn-hero2.png',
    title: 'Expert Pregnancy Care',
    subtitle: 'Safe Deliveries by Experienced Obstetricians',
  },
  {
    image: '/gyn-hero3.png',
    title: 'Advanced Maternity Facilities',
    subtitle: 'Modern Equipment for Every Stage of Pregnancy',
  },
  {
    image: '/gyn-hero4.png',
    title: 'Women\'s Wellness Programs',
    subtitle: 'Personalized Care for Every Woman',
  },
]

const FEATURE_BOXES = [
  {
    icon: Stethoscope,
    title: 'Our Gynecologists',
    description: 'Highly qualified specialists with decades of experience in women\'s health.',
    href: '#gyn-doctors',
  },
  {
    icon: Heart,
    title: 'Maternity Ward',
    description: 'Modern, comfortable maternity ward with 24/7 monitoring and care.',
    href: '#gyn-about',
  },
  {
    icon: Building2,
    title: 'Lab & Diagnostics',
    description: 'Advanced diagnostic lab for accurate and timely test results.',
    href: '#gyn-contact',
  },
]

const TREATMENTS = [
  {
    icon: Heart,
    title: 'Pregnancy Care',
    description:
      'Comprehensive prenatal care including regular checkups, ultrasound monitoring, and nutritional guidance throughout your pregnancy journey.',
  },
  {
    icon: Shield,
    title: 'Antenatal Checkups',
    description:
      'Regular monitoring and screening to ensure the health of mother and baby, with timely interventions when needed.',
  },
  {
    icon: Activity,
    title: 'High-Risk Pregnancy',
    description:
      'Specialized care for complex pregnancies including gestational diabetes, preeclampsia, and multiple pregnancies.',
  },
  {
    icon: Sparkles,
    title: 'Normal Delivery',
    description:
      'Supportive natural birth experience with experienced obstetricians, pain management options, and personalized birth plans.',
  },
  {
    icon: Star,
    title: 'Cesarean Section',
    description:
      'Safe and expert C-section delivery with advanced surgical techniques, minimal recovery time, and compassionate post-operative care.',
  },
  {
    icon: Flower2,
    title: 'Infertility Consultation',
    description:
      'Comprehensive fertility evaluation and treatment including ovulation induction, IUI, and referrals for advanced procedures.',
  },
  {
    icon: Sun,
    title: 'Menstrual Disorders',
    description:
      'Diagnosis and treatment of irregular periods, heavy bleeding, PCOS, endometriosis, and other menstrual health concerns.',
  },
  {
    icon: Leaf,
    title: 'PCOS/PCOD Treatment',
    description:
      'Holistic management of PCOS including hormonal therapy, lifestyle modifications, and long-term health monitoring.',
  },
  {
    icon: Heart,
    title: 'Menopause Care',
    description:
      'Specialized support during menopause with hormone therapy, bone health management, and emotional wellness programs.',
  },
  {
    icon: Shield,
    title: 'Family Planning',
    description:
      'Counseling and procedures for family planning including IUD insertion, contraceptive advice, and reproductive health education.',
  },
]

const STATS = [
  { number: '3000+', label: 'Deliveries' },
  { number: '10+', label: 'Specialist Doctors' },
  { number: '15+', label: 'Years' },
  { number: '24/7', label: 'Emergency' },
]

const DOCTORS = [
  {
    name: 'Dr. Aisha Patel',
    qualification: 'MS Obstetrics & Gynecology',
    experience: '20+ Years',
    specialization: 'Maternal-Fetal Medicine',
    description: 'Expert in high-risk pregnancies, fetal medicine, and advanced laparoscopic procedures with a compassionate approach to women\'s health.',
    image: '/gyn-hero1.png',
  },
  {
    name: 'Dr. Kavita Shah',
    qualification: 'DGO, DNB Obstetrics',
    experience: '15+ Years',
    specialization: 'High-Risk Pregnancy',
    description: 'Specialized in managing complex pregnancies, infertility treatments, and minimally invasive gynecological surgeries.',
    image: '/gyn-hero2.png',
  },
  {
    name: 'Dr. Nandini Mehta',
    qualification: 'MS Gynecology',
    experience: '12+ Years',
    specialization: 'Infertility & Laparoscopy',
    description: 'Skilled in reproductive endocrinology, laparoscopic surgeries, and comprehensive women\'s wellness care.',
    image: '/gyn-hero4.png',
  },
]

const TESTIMONIALS = [
  {
    quote: 'Dr. Aisha Patel made my pregnancy journey so comfortable and safe. Her expertise and care during my high-risk pregnancy gave me the confidence to welcome my baby into the world. Truly grateful!',
    name: 'Priti Joshi',
    location: 'Rajula, Gujarat',
    rating: 5,
  },
  {
    quote: 'The maternity ward at Sahjanand Hospital is world-class. From the nurses to the doctors, everyone was incredibly caring. My delivery experience was smooth and memorable.',
    name: 'Ritu Sharma',
    location: 'Bhavnagar, Gujarat',
    rating: 5,
  },
  {
    quote: 'After years of struggling with infertility, Dr. Nandini Mehta\'s treatment plan worked miracles. We are now blessed with a beautiful baby. Thank you Sahjanand Hospital!',
    name: 'Anjali Desai',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
  },
  {
    quote: 'The PCOS treatment here changed my life. Dr. Kavita\'s holistic approach helped me manage my symptoms and regain my confidence. Highly recommend this hospital.',
    name: 'Meera Patel',
    location: 'Surat, Gujarat',
    rating: 5,
  },
  {
    quote: 'I had a wonderful experience with my cesarean delivery. The doctors explained everything clearly and the post-operative care was exceptional. The staff is very supportive.',
    name: 'Swati Trivedi',
    location: 'Diu, Gujarat',
    rating: 5,
  },
]

// ─── Components ─────────────────────────────────────────────────────────────

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const offset = scrolled ? 72 : 0
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Emergency Bar */}
      <div className="py-2 text-center text-xs sm:text-sm font-medium" style={{ backgroundColor: '#be185d', color: '#ffffff', fontFamily: 'var(--font-lato)' }}>
        📞 24/7 Emergency: <strong>097230 12935</strong> &nbsp;|&nbsp; 🏥 Sahjanand Multi-Speciality Hospital, Rajula
      </div>
      <header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        style={{ backgroundColor: scrolled ? DARK : 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a
            href="#gyn-home"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#gyn-home')
            }}
            className="flex items-center gap-3 no-underline"
          >
            <img
              src="/logo.png"
              alt="Sahjanand Hospital logo"
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
                Sahjanand
              </span>
              <span className="text-xs tracking-widest uppercase leading-tight" style={{ color: ACCENT, letterSpacing: '2px' }}>
                Gynecology & Obstetrics
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="px-3 py-2 text-sm font-medium text-white/85 hover:text-[#ec4899] transition-colors duration-200 rounded-md hover:bg-white/10"
                style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#gyn-contact')}
              className="ml-2 px-5 py-2 text-sm font-bold rounded transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: ACCENT, color: '#ffffff', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
            >
              Book Appointment
            </button>
          </nav>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-white p-2"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`} style={{ background: 'rgba(26,39,68,0.95)' }}>
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-10">
            <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
              Sahjanand Gynecology
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-white p-2"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="text-left text-lg font-medium text-white/90 hover:text-[#ec4899] transition-colors py-3"
                style={{ background: 'none', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#gyn-contact')}
              className="mt-4 px-6 py-3 text-base font-bold rounded w-full"
              style={{ backgroundColor: ACCENT, color: '#ffffff', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
            >
              Book Appointment
            </button>
          </nav>
        </div>
      </div>
    </>
  )
}

function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
  }, [])

  useEffect(() => {
    startTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [startTimer])

  const goTo = (i: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setCurrent(i)
    startTimer()
  }

  return (
    <section id="gyn-home" className="hero-slider">
      {HERO_SLIDES.map((slide, i) => (
        <div key={i} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img src={slide.image} alt={slide.title} loading={i === 0 ? 'eager' : 'lazy'} />
          <div className="hero-slide-overlay" />
          <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
            <div className="text-center max-w-4xl">
              <h1
                className="hero-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
              >
                {slide.title}
              </h1>
              <p
                className="hero-text text-lg sm:text-xl md:text-2xl mb-8 font-light"
                style={{ color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--font-lato)' }}
              >
                {slide.subtitle}
              </p>
              <div className="hero-text">
                <a href="#gyn-contact" className="btn-cta-gyn" style={{ textDecoration: 'none' }}>
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`hero-dot hero-dot-gyn ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#gyn-features" style={{ color: 'rgba(255,255,255,0.7)' }}>
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  )
}

function FeatureBoxes() {
  const { ref, isVisible } = useScrollAnimate(0.2)

  return (
    <section
      ref={ref}
      id="gyn-features"
      className="relative py-0"
      style={{ backgroundColor: PRIMARY, marginTop: '-60px', zIndex: 10, position: 'relative' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:-mt-12">
          {FEATURE_BOXES.map((box, i) => (
            <a
              key={i}
              href={box.href}
              className={`feature-box scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} flex flex-col items-center text-center p-6 sm:p-8 rounded-lg cursor-pointer`}
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', textDecoration: 'none' }}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(236,72,153,0.15)' }}>
                <box.icon className="w-8 h-8" style={{ color: ACCENT }} />
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
                {box.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-lato)' }}>
                {box.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  const { ref, isVisible } = useScrollAnimate(0.2)

  return (
    <section ref={ref} className="py-16 sm:py-20" style={{ backgroundColor: LIGHT_BG }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className={`scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} text-center p-6 rounded-xl shadow-md`}
              style={{ backgroundColor: CARD_BG }}
            >
              <p className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: PRIMARY }}>
                {stat.number}
              </p>
              <p className="text-sm mt-2" style={{ color: '#777777', fontFamily: 'var(--font-lato)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  const { ref, isVisible } = useScrollAnimate(0.15)
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimate(0.15)

  const facilities = [
    'State-of-the-art Operation Theaters',
    'Neonatal Intensive Care Unit (NICU)',
    'Private Labour & Delivery Rooms',
    'Advanced Ultrasound & Imaging',
    '24/7 Blood Bank Access',
    'Dedicated Maternity Ward',
    'Fertility Treatment Lab',
    'Women\'s Wellness Center',
  ]

  return (
    <section id="gyn-about" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            About Us
          </span>
          <h2 className="section-heading-gyn text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Gynecology & Obstetrics Department
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="about-decorative-gyn relative mb-8">
              <img
                src="/gyn-hero2.png"
                alt="Maternity Ward"
                className="w-full rounded-lg shadow-2xl relative z-10"
                style={{ maxHeight: '400px', objectFit: 'cover' }}
              />
            </div>
            <div className={`scroll-animate ${isVisible ? 'animate-in' : ''} p-6 rounded-xl`}>
              <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: PRIMARY }}>
                Our Mission
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
                To provide compassionate, evidence-based women&apos;s healthcare through every stage of life — from adolescence to motherhood and beyond.
              </p>
            </div>
          </div>

          <div ref={rightRef} className={`scroll-animate-right ${rightVisible ? 'animate-in' : ''}`}>
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
              Comprehensive Care
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-2 mb-6" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
              Excellence in Women&apos;s Healthcare
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              The Gynecology & Obstetrics Department at Sahjanand Hospital offers comprehensive women&apos;s healthcare services.
              Our team of experienced obstetricians and gynecologists is dedicated to providing personalized care for every woman,
              from routine checkups to complex surgical procedures.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              We offer a full range of pregnancy care services, fertility treatments, minimally invasive surgeries,
              and women&apos;s wellness programs. Our modern facilities include advanced operation theaters,
              NICU, and comfortable maternity wards designed to make every patient feel safe and cared for.
            </p>

            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
              Our Facilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {facilities.map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: ACCENT }} />
                  <span className="text-sm" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>{f}</span>
                </div>
              ))}
            </div>

            <a href="#gyn-treatments" className="btn-cta-gyn inline-flex items-center gap-2" style={{ textDecoration: 'none' }}>
              View Treatments <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function TreatmentsSection() {
  const { isVisible } = useScrollAnimate(0.1)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const speed = 0.3
      const yPos = rect.top * speed
      const bg = section.querySelector('.parallax-bg') as HTMLElement
      if (bg) bg.style.transform = `translateY(${yPos}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} id="gyn-treatments" className="parallax-section py-24 sm:py-32">
      <div className="parallax-bg" style={{ backgroundColor: PRIMARY }}>
        <div className="leaf-pattern-gyn" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: ACCENT, fontFamily: 'var(--font-lato)' }}>
            Our Services
          </span>
          <h2 className="section-heading-gyn text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
            Treatments & Services
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-lato)' }}>
            Comprehensive range of gynecological and obstetric services designed to support women&apos;s health at every stage of life.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((treatment, i) => (
            <div
              key={i}
              className={`treatment-card scroll-animate stagger-${(i % 4) + 1} ${isVisible ? 'animate-in' : ''} bg-white rounded-lg p-6 sm:p-8 text-center shadow-lg`}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: 'rgba(190,24,93,0.08)' }}>
                <treatment.icon className="w-8 h-8" style={{ color: PRIMARY }} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: PRIMARY }}>
                {treatment.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
                {treatment.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DoctorsSection() {
  const { ref, isVisible } = useScrollAnimate(0.1)

  return (
    <section id="gyn-doctors" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: LIGHT_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            Our Doctors
          </span>
          <h2 className="section-heading-gyn text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Meet Our Specialists
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
            Our experienced gynecologists and obstetricians are dedicated to providing the highest quality women&apos;s healthcare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DOCTORS.map((doctor, i) => (
            <div
              key={i}
              className={`scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} group overflow-hidden rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl`}
              style={{ backgroundColor: CARD_BG }}
            >
              <div className="relative overflow-hidden" style={{ height: '240px' }}>
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to top, rgba(190,24,93,0.8), transparent)' }} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
                  {doctor.name}
                </h3>
                <p className="text-sm font-medium mb-1" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
                  {doctor.qualification}
                </p>
                <p className="text-xs mb-2" style={{ color: '#888888', fontFamily: 'var(--font-lato)' }}>
                  {doctor.experience} Experience
                </p>
                <p className="text-xs font-semibold mb-1" style={{ color: ACCENT, fontFamily: 'var(--font-lato)' }}>
                  Specialization: {doctor.specialization}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
                  {doctor.description}
                </p>
                <a
                  href="#gyn-contact"
                  className="btn-cta-gyn text-sm inline-block px-4 py-2"
                  style={{ textDecoration: 'none' }}
                >
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimate(0.1)
  const [currentIndex, setCurrentIndex] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const getVisibleCount = () => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 768) return 2
    return 1
  }

  const maxIndex = () => Math.max(0, TESTIMONIALS.length - getVisibleCount())

  const startAutoScroll = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const max = maxIndex()
        return prev >= max ? 0 : prev + 1
      })
    }, 4000)
  }, [])

  useEffect(() => {
    startAutoScroll()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [startAutoScroll])

  useEffect(() => {
    const onResize = () => {
      const max = maxIndex()
      if (currentIndex > max) setCurrentIndex(max)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [currentIndex])

  useEffect(() => {
    if (trackRef.current) {
      const cardWidth = 100 / getVisibleCount()
      trackRef.current.style.transform = `translateX(-${currentIndex * cardWidth}%)`
    }
  }, [currentIndex])

  return (
    <section id="gyn-testimonials" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: DARK }}>
      <div className="leaf-pattern-gyn" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: ACCENT, fontFamily: 'var(--font-lato)' }}>
            Testimonials
          </span>
          <h2 className="section-heading-gyn text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
            What Our Patients Say
          </h2>
        </div>

        <div className={`scroll-animate stagger-2 ${isVisible ? 'animate-in' : ''} overflow-hidden`}>
          <div ref={trackRef} className="testimonial-track">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="p-6 sm:p-8 rounded-xl mx-2" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <Quote className="w-8 h-8 mb-4" style={{ color: ACCENT }} />
                  <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-lato)' }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4" style={{ color: ACCENT, fill: ACCENT }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: ACCENT, color: '#ffffff', fontFamily: 'var(--font-playfair)' }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#ffffff', fontFamily: 'var(--font-lato)' }}>{t.name}</p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-lato)' }}>{t.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-10">
          {Array.from({ length: maxIndex() + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (timerRef.current) clearInterval(timerRef.current)
                setCurrentIndex(i)
                startAutoScroll()
              }}
              className={`testimonial-dot testimonial-dot-gyn ${i === currentIndex ? 'active' : ''}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const { ref, isVisible } = useScrollAnimate(0.1)

  return (
    <section id="gyn-contact" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: LIGHT_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            Contact Us
          </span>
          <h2 className="section-heading-gyn text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Book an Appointment
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
            Schedule your consultation with our experienced gynecologists. We are here for you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`scroll-animate-left ${isVisible ? 'animate-in' : ''}`}>
            <div className="space-y-6">
              {[
                { icon: MapPin, title: 'Hospital Address', lines: ['Sahjanand Multi-Speciality Hospital', 'Main Road, Rajula', 'Amreli District, Gujarat 365560'] },
                { icon: Phone, title: 'Phone', lines: ['097230 12935 (Emergency)', '097230 12935'] },
                { icon: Mail, title: 'Email', lines: ['rajeshbaldaniya111@gmail.com'] },
                { icon: MessageCircle, title: 'WhatsApp', lines: ['+91 81407 67134'] },
                { icon: Clock, title: 'Working Hours', lines: ['Monday - Saturday: 9:00 AM - 8:00 PM', 'Sunday: 10:00 AM - 4:00 PM', 'Emergency: 24/7'] },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(190,24,93,0.08)' }}>
                    <item.icon className="w-6 h-6" style={{ color: PRIMARY }} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>{item.title}</h4>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-sm" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
              <a
                href="https://wa.me/918140767134?text=Hello%20Sahjanand%20Hospital%2C%20I%20would%20like%20to%20book%20a%20gynecology%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: '#25D366', color: '#ffffff', textDecoration: 'none', fontFamily: 'var(--font-lato)' }}
              >
                💬 WhatsApp Us
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 rounded-xl overflow-hidden shadow-lg" style={{ height: '200px', backgroundColor: '#e5e7eb' }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2" style={{ color: PRIMARY }} />
                  <p className="text-sm font-medium" style={{ color: '#666', fontFamily: 'var(--font-lato)' }}>Google Maps Integration</p>
                  <p className="text-xs" style={{ color: '#999', fontFamily: 'var(--font-lato)' }}>Rajula, Gujarat</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`scroll-animate-right ${isVisible ? 'animate-in' : ''}`}>
            <div className="p-6 sm:p-8 rounded-xl shadow-lg" style={{ backgroundColor: CARD_BG }}>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
                Appointment Request
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                  style={{ border: '1px solid #ddd', backgroundColor: '#fafafa', fontFamily: 'var(--font-lato)' }}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                    style={{ border: '1px solid #ddd', backgroundColor: '#fafafa', fontFamily: 'var(--font-lato)' }}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                    style={{ border: '1px solid #ddd', backgroundColor: '#fafafa', fontFamily: 'var(--font-lato)' }}
                  />
                </div>
                <select
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                  style={{ border: '1px solid #ddd', backgroundColor: '#fafafa', fontFamily: 'var(--font-lato)', color: '#999' }}
                >
                  <option value="">Select Service</option>
                  <option value="pregnancy">Pregnancy Care</option>
                  <option value="antenatal">Antenatal Checkups</option>
                  <option value="delivery">Delivery</option>
                  <option value="infertility">Infertility Consultation</option>
                  <option value="pcos">PCOS/PCOD Treatment</option>
                  <option value="menopause">Menopause Care</option>
                  <option value="family">Family Planning</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="Your Message (optional)"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md resize-none"
                  style={{ border: '1px solid #ddd', backgroundColor: '#fafafa', fontFamily: 'var(--font-lato)' }}
                />
                <button
                  type="submit"
                  className="w-full py-3 font-bold rounded-lg transition-all duration-300 hover:shadow-lg"
                  style={{ backgroundColor: PRIMARY, color: '#ffffff', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)', fontSize: '1rem' }}
                >
                  Send Appointment Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ backgroundColor: DARK }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: ACCENT }}>
                <Heart className="w-5 h-5" style={{ color: '#ffffff' }} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
                  Sahjanand
                </span>
                <span className="text-xs tracking-widest uppercase leading-tight" style={{ color: ACCENT, letterSpacing: '2px' }}>
                  Gynecology
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
              Providing exceptional women&apos;s healthcare in Rajula, Gujarat. From pregnancy to wellness, we care for every woman.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>Quick Links</h4>
            <ul className="space-y-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm transition-colors duration-200 hover:text-[#ec4899]" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontFamily: 'var(--font-lato)' }}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: ACCENT }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>Main Road, Rajula, Gujarat 365560</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: ACCENT }} />
                <a href="tel:09723012935" className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)', textDecoration: 'none' }}>097230 12935</a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 flex-shrink-0" style={{ color: ACCENT }} />
                <a href="https://wa.me/918140767134" target="_blank" rel="noopener noreferrer" className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)', textDecoration: 'none' }}>+91 81407 67134</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: ACCENT }} />
                <a href="mailto:rajeshbaldaniya111@gmail.com" className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)', textDecoration: 'none' }}>rajeshbaldaniya111@gmail.com</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>Follow Us</h4>
            <div className="flex gap-3 mb-6">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map((social, i) => (
                <a key={i} href="#" className="footer-social-icon footer-social-icon-gyn" aria-label={social.label} onClick={(e) => e.preventDefault()}>
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="py-5" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-lato)' }}>
            © {new Date().getFullYear()} Sahjanand Multi-Speciality Hospital. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-lato)' }}>
            Caring for Women, Empowering Lives
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Exported Gynecology Site Component ──────────────────────────────────────

export function GynecologySite() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <FeatureBoxes />
        <StatsSection />
        <AboutSection />
        <TreatmentsSection />
        <DoctorsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
