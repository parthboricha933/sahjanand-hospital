'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Activity,
  Sparkles,
  Shield,
  Heart,
  Star,
  Sun,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Quote,
  ArrowRight,
  Bone,
} from 'lucide-react'
import { useScrollAnimate } from '@/hooks/use-scroll-animate'

// ─── Theme Colors ───────────────────────────────────────────────────────────
const PRIMARY = '#1e40af'
const ACCENT = '#38bdf8'
const DARK = '#1a2744'
const LIGHT_BG = '#eff6ff'
const CARD_BG = '#ffffff'

// ─── Data ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '#ortho-home' },
  { label: 'About', href: '#ortho-about' },
  { label: 'Services', href: '#ortho-services' },
  { label: 'Doctors', href: '#ortho-doctors' },
  { label: 'Contact', href: '#ortho-contact' },
]

const HERO_SLIDES = [
  {
    image: '/ortho-hero1.png',
    title: 'Sahjanand Hospital — Orthopedics & Bone Care',
    subtitle: 'Expert Bone & Joint Treatment',
  },
  {
    image: '/ortho-hero2.png',
    title: 'Complete Fracture Management',
    subtitle: 'Advanced Arthritis & Sports Injury Care',
  },
]

const SERVICES = [
  {
    icon: Activity,
    title: 'Bone & Joint Care',
    description:
      'Comprehensive diagnosis and treatment for all bone and joint conditions including osteoarthritis, rheumatoid arthritis, and degenerative joint diseases.',
  },
  {
    icon: Shield,
    title: 'Fracture Management',
    description:
      'Expert treatment for simple and complex fractures using both conservative and surgical methods including plating, nailing, and screw fixation.',
  },
  {
    icon: Heart,
    title: 'Arthritis Treatment',
    description:
      'Multidisciplinary approach to arthritis management with medication, physiotherapy, lifestyle modifications, and surgical interventions when needed.',
  },
  {
    icon: Sparkles,
    title: 'Sports Injury Treatment',
    description:
      'Specialized care for athletes and active individuals including ligament tears, tendon injuries, dislocations, and rehabilitation programs.',
  },
  {
    icon: Star,
    title: 'Joint Replacement',
    description:
      'Total and partial knee and hip replacement surgeries using the latest implants and minimally invasive surgical techniques for faster recovery.',
  },
  {
    icon: Sun,
    title: 'Physiotherapy Support',
    description:
      'Comprehensive physiotherapy and rehabilitation services to aid recovery, restore mobility, and prevent future injuries.',
  },
]

const DOCTORS = [
  {
    name: 'Dr. Arjun Desai',
    qualification: 'MS Orthopedics',
    experience: '18+ Years',
    specialization: 'Joint Replacement',
    description: 'Renowned orthopedic surgeon specializing in complex joint replacements, trauma surgery, and sports medicine with hundreds of successful surgeries.',
    image: '/ortho-hero1.png',
  },
  {
    name: 'Dr. Mehul Bhatt',
    qualification: 'D.Ortho',
    experience: '12+ Years',
    specialization: 'Sports Medicine',
    description: 'Expert in sports injuries, arthroscopic surgery, and rehabilitation protocols. Dedicated to helping athletes return to peak performance.',
    image: '/ortho-hero2.png',
  },
]

const TESTIMONIALS = [
  {
    quote: 'Dr. Desai performed my knee replacement surgery and the results have been amazing. I can walk pain-free after years of suffering. The entire team was supportive throughout.',
    name: 'Ramesh Patel',
    location: 'Rajula, Gujarat',
    rating: 5,
  },
  {
    quote: 'After a severe fracture from a road accident, Dr. Bhatt\'s expert surgical skills saved my leg. The physiotherapy support was excellent. I\'m back to normal life now.',
    name: 'Suresh Mehta',
    location: 'Bhavnagar, Gujarat',
    rating: 5,
  },
  {
    quote: 'I had been suffering from arthritis for years. The treatment plan at Sahjanand Hospital combined medication and physiotherapy perfectly. Great improvement in my mobility.',
    name: 'Kantaben Shah',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
  },
  {
    quote: 'As a cricket player, my shoulder injury was devastating. Dr. Bhatt\'s sports medicine expertise got me back on the field in just 3 months. Exceptional care!',
    name: 'Vijay Jadeja',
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
      <header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        style={{ backgroundColor: scrolled ? DARK : 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a
            href="#ortho-home"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#ortho-home')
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
                Orthopedics
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="px-3 py-2 text-sm font-medium text-white/85 hover:text-[#38bdf8] transition-colors duration-200 rounded-md hover:bg-white/10"
                style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#ortho-contact')}
              className="ml-2 px-5 py-2 text-sm font-bold rounded transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: ACCENT, color: '#1e40af', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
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
              Sahjanand Orthopedics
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
                className="text-left text-lg font-medium text-white/90 hover:text-[#38bdf8] transition-colors py-3"
                style={{ background: 'none', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#ortho-contact')}
              className="mt-4 px-6 py-3 text-base font-bold rounded w-full"
              style={{ backgroundColor: ACCENT, color: '#1e40af', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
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
    <section id="ortho-home" className="hero-slider">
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
                <a href="#ortho-contact" className="btn-cta-ortho" style={{ textDecoration: 'none' }}>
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
            className={`hero-dot hero-dot-ortho ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#ortho-about" style={{ color: 'rgba(255,255,255,0.7)' }}>
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  )
}

function AboutSection() {
  const { ref, isVisible } = useScrollAnimate(0.15)
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimate(0.15)
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimate(0.15)

  return (
    <section id="ortho-about" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            About Us
          </span>
          <h2 className="section-heading-ortho text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Orthopedics & Bone Care
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div ref={leftRef} className={`scroll-animate-left ${leftVisible ? 'animate-in' : ''}`}>
            <div className="about-decorative-ortho relative">
              <img
                src="/ortho-hero1.png"
                alt="Orthopedics Department"
                className="w-full rounded-lg shadow-2xl relative z-10"
                style={{ maxHeight: '480px', objectFit: 'cover' }}
              />
              <div className="absolute -bottom-6 -right-6 z-20 p-5 rounded-lg shadow-xl hidden sm:block" style={{ backgroundColor: PRIMARY }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(56,189,248,0.15)' }}>
                    <Bone className="w-6 h-6" style={{ color: ACCENT }} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold" style={{ color: ACCENT, fontFamily: 'var(--font-playfair)' }}>18+</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-lato)' }}>Years of Service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div ref={rightRef} className={`scroll-animate-right ${rightVisible ? 'animate-in' : ''}`}>
            <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
              Expert Bone Care
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-2 mb-6" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
              Advanced Orthopedic Treatment
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              The Orthopedics Department at Sahjanand Hospital provides comprehensive musculoskeletal care.
              Our team of experienced orthopedic surgeons specializes in treating fractures, joint disorders,
              sports injuries, and degenerative conditions.
            </p>
            <p className="text-base leading-relaxed mb-6" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              Equipped with advanced diagnostic imaging, modern operation theaters, and a dedicated
              physiotherapy unit, we ensure that every patient receives personalized treatment plans
              designed for the best possible outcomes and fastest recovery.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { number: '5000+', label: 'Surgeries' },
                { number: '2000+', label: 'Fractures Treated' },
                { number: '98%', label: 'Success Rate' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-lg" style={{ backgroundColor: 'rgba(30,64,175,0.05)' }}>
                  <p className="text-xl sm:text-2xl font-bold" style={{ color: PRIMARY, fontFamily: 'var(--font-playfair)' }}>{stat.number}</p>
                  <p className="text-xs mt-1" style={{ color: '#777777', fontFamily: 'var(--font-lato)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
            <a href="#ortho-services" className="btn-cta-ortho inline-flex items-center gap-2" style={{ textDecoration: 'none' }}>
              View Services <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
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
    <section ref={sectionRef as React.RefObject<HTMLElement>} id="ortho-services" className="parallax-section py-24 sm:py-32">
      <div className="parallax-bg" style={{ backgroundColor: PRIMARY }}>
        <div className="leaf-pattern-ortho" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: ACCENT, fontFamily: 'var(--font-lato)' }}>
            Our Services
          </span>
          <h2 className="section-heading-ortho text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
            Orthopedic Services
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-lato)' }}>
            Specialized orthopedic treatments to restore mobility and improve your quality of life.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className={`treatment-card scroll-animate stagger-${(i % 4) + 1} ${isVisible ? 'animate-in' : ''} bg-white rounded-lg p-6 sm:p-8 text-center shadow-lg`}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: 'rgba(30,64,175,0.08)' }}>
                <service.icon className="w-8 h-8" style={{ color: PRIMARY }} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: PRIMARY }}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
                {service.description}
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
    <section id="ortho-doctors" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: LIGHT_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            Our Doctors
          </span>
          <h2 className="section-heading-ortho text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Expert Orthopedic Surgeons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {DOCTORS.map((doctor, i) => (
            <div
              key={i}
              className={`scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} group overflow-hidden rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl`}
              style={{ backgroundColor: CARD_BG }}
            >
              <div className="relative overflow-hidden" style={{ height: '240px' }}>
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to top, rgba(30,64,175,0.8), transparent)' }} />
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
                  href="#ortho-contact"
                  className="btn-cta-ortho text-sm inline-block px-4 py-2"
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
    <section ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: DARK }}>
      <div className="leaf-pattern-ortho" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: ACCENT, fontFamily: 'var(--font-lato)' }}>
            Testimonials
          </span>
          <h2 className="section-heading-ortho text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>
            Patient Stories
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
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: ACCENT, color: '#1e40af', fontFamily: 'var(--font-playfair)' }}>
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
              className={`testimonial-dot testimonial-dot-ortho ${i === currentIndex ? 'active' : ''}`}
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
    <section id="ortho-contact" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: LIGHT_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: PRIMARY, fontFamily: 'var(--font-lato)' }}>
            Contact Us
          </span>
          <h2 className="section-heading-ortho text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-playfair)', color: DARK }}>
            Get in Touch
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
            Schedule a consultation with our orthopedic specialists. We are here to help you regain your mobility.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`scroll-animate-left ${isVisible ? 'animate-in' : ''}`}>
            <div className="space-y-6">
              {[
                { icon: MapPin, title: 'Hospital Address', lines: ['Sahjanand Multi-Speciality Hospital', 'Main Road, Rajula', 'Amreli District, Gujarat 365560'] },
                { icon: Phone, title: 'Phone', lines: ['097230 12935'] },
                { icon: Mail, title: 'Email', lines: ['rajeshbaldaniya111@gmail.com'] },
                { icon: MessageCircle, title: 'WhatsApp', lines: ['+91 81407 67134'] },
                { icon: Clock, title: 'Working Hours', lines: ['Monday - Saturday: 9:00 AM - 8:00 PM', 'Sunday: 10:00 AM - 4:00 PM'] },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(30,64,175,0.08)' }}>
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
            </div>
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
                Book an Appointment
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
                  <option value="joint">Bone & Joint Care</option>
                  <option value="fracture">Fracture Management</option>
                  <option value="arthritis">Arthritis Treatment</option>
                  <option value="sports">Sports Injury</option>
                  <option value="replacement">Joint Replacement</option>
                  <option value="physio">Physiotherapy</option>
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
              <img
                src="/logo.png"
                alt="Sahjanand Hospital logo"
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>Sahjanand</span>
                <span className="text-xs tracking-widest uppercase leading-tight" style={{ color: ACCENT, letterSpacing: '2px' }}>Orthopedics</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
              Expert bone and joint care at Sahjanand Hospital, Rajula. Restoring mobility and improving lives through advanced orthopedic treatments.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}>Quick Links</h4>
            <ul className="space-y-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm transition-colors duration-200 hover:text-[#38bdf8]" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontFamily: 'var(--font-lato)' }}>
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
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map((social, i) => (
                <a key={i} href="#" className="footer-social-icon footer-social-icon-ortho" aria-label={social.label} onClick={(e) => e.preventDefault()}>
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
            Restoring Mobility, Rebuilding Lives
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Exported Orthopedics Site Component ──────────────────────────────────────

export function OrthopedicsSite() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
        <AboutSection />
        <ServicesSection />
        <DoctorsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
