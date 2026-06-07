'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Stethoscope,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  Leaf,
  Heart,
  Activity,
  Sparkles,
  Shield,
  Flower2,
  Sun,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Quote,
  Star,
  ArrowRight,
} from 'lucide-react'

// ─── Data ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
]

const HERO_SLIDES = [
  {
    image: '/hero1.png',
    title: 'Welcome to Sahjanand Ayurvedic Hospital',
    subtitle: 'Authentic Ayurvedic Healing in Rajula, Gujarat',
  },
  {
    image: '/hero2.png',
    title: 'Traditional Panchakarma Treatments',
    subtitle: 'Ancient Wisdom for Modern Wellness',
  },
  {
    image: '/hero3.png',
    title: 'Expert Ayurvedic Physicians',
    subtitle: 'Personalized Care for Your Well-being',
  },
  {
    image: '/hero4.png',
    title: 'Holistic Health & Wellness',
    subtitle: 'Experience the Power of Nature\'s Healing',
  },
]

const FEATURE_BOXES = [
  {
    icon: Stethoscope,
    title: 'Our Doctors',
    description: 'Experienced Ayurvedic physicians dedicated to your health and well-being.',
    href: '#doctors',
  },
  {
    icon: Building2,
    title: 'Our Facilities',
    description: 'State-of-the-art facilities designed for traditional Ayurvedic treatments.',
    href: '#facilities',
  },
  {
    icon: MapPin,
    title: 'Our Location',
    description: 'Conveniently located in Rajula, Gujarat. Visit us for a consultation.',
    href: '#contact',
  },
]

const TREATMENTS = [
  {
    icon: Heart,
    title: 'Pain Management',
    description:
      'Effective Ayurvedic therapies for chronic pain, arthritis, joint pain, and musculoskeletal disorders using herbal oils and specialized techniques.',
  },
  {
    icon: Leaf,
    title: 'Panchakarma Therapy',
    description:
      'The five-fold purification therapy that detoxifies the body, restores balance, and rejuvenates the system through ancient Ayurvedic procedures.',
  },
  {
    icon: Shield,
    title: 'Stress Management',
    description:
      'Holistic approaches including Shirodhara, Abhyanga, and meditation to alleviate stress, anxiety, and promote mental well-being.',
  },
  {
    icon: Sparkles,
    title: 'Rejuvenation Therapy',
    description:
      'Rasayana treatments that boost immunity, slow aging, enhance vitality, and restore the body\'s natural energy and glow.',
  },
]

const TESTIMONIALS = [
  {
    quote:
      'The Panchakarma treatment at Sahjanand Hospital was truly transformative. After years of chronic joint pain, I experienced remarkable relief within just a few sessions. The doctors and staff are incredibly compassionate and professional.',
    name: 'Rajesh Patel',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
  },
  {
    quote:
      'I found relief from chronic back pain after just two weeks of treatment. The Ayurvedic approach here is truly holistic — they treated not just my symptoms but my overall health. I highly recommend this hospital to everyone.',
    name: 'Meena Shah',
    location: 'Rajula, Gujarat',
    rating: 5,
  },
  {
    quote:
      'The doctors here are very knowledgeable and caring. They took the time to understand my condition and created a personalized treatment plan. The stress management program has done wonders for my mental health.',
    name: 'Amit Joshi',
    location: 'Bhavnagar, Gujarat',
    rating: 5,
  },
  {
    quote:
      'Wonderful experience! The hospital environment is peaceful and healing. The Rejuvenation Therapy made me feel years younger. The herbal medicines prescribed were very effective and had no side effects.',
    name: 'Priya Desai',
    location: 'Surat, Gujarat',
    rating: 5,
  },
  {
    quote:
      'My family has been visiting Sahjanand Hospital for three generations. The authentic Ayurvedic treatments and genuine care they provide is unmatched. Dr. Sahjanand\'s team is the best in the region.',
    name: 'Vikram Mehta',
    location: 'Diu, Gujarat',
    rating: 5,
  },
  {
    quote:
      'After trying modern medicine without results for my skin condition, I turned to Ayurveda at Sahjanand Hospital. Within a month, the difference was visible. Truly grateful for this ancient healing tradition.',
    name: 'Neha Trivedi',
    location: 'Junagadh, Gujarat',
    rating: 5,
  },
]

// ─── Custom Hook: Intersection Observer ─────────────────────────────────────

function useScrollAnimate(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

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
        style={{ backgroundColor: scrolled ? '#1a4a2e' : 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#home')
            }}
            className="flex items-center gap-3 no-underline"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#c9a84c' }}
            >
              <Leaf className="w-5 h-5" style={{ color: '#1a4a2e' }} />
            </div>
            <div className="flex flex-col">
              <span
                className="text-lg font-bold leading-tight"
                style={{
                  fontFamily: 'var(--font-playfair)',
                  color: '#ffffff',
                }}
              >
                Sahjanand
              </span>
              <span
                className="text-xs tracking-widest uppercase leading-tight"
                style={{ color: '#c9a84c', letterSpacing: '2px' }}
              >
                Ayurvedic Hospital
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="px-3 py-2 text-sm font-medium text-white/85 hover:text-[#c9a84c] transition-colors duration-200 rounded-md hover:bg-white/10"
                style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-lato)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className="ml-2 px-5 py-2 text-sm font-bold rounded transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: '#c9a84c',
                color: '#1a4a2e',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-lato)',
              }}
            >
              Book Appointment
            </button>
          </nav>

          {/* Mobile Hamburger */}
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

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-10">
            <span
              className="text-xl font-bold"
              style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
            >
              Sahjanand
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
                className="text-left text-lg font-medium text-white/90 hover:text-[#c9a84c] transition-colors py-3 border-b border-white/10"
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-lato)',
                }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className="mt-4 px-6 py-3 text-base font-bold rounded w-full"
              style={{
                backgroundColor: '#c9a84c',
                color: '#1a4a2e',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-lato)',
              }}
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
    <section id="home" className="hero-slider">
      {HERO_SLIDES.map((slide, i) => (
        <div key={i} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img src={slide.image} alt={slide.title} loading={i === 0 ? 'eager' : 'lazy'} />
          <div className="hero-slide-overlay" />
          <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
            <div className="text-center max-w-4xl">
              <h1
                className="hero-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                style={{
                  fontFamily: 'var(--font-playfair)',
                  color: '#ffffff',
                  textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                }}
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
                <a href="#contact" className="btn-cta" style={{ textDecoration: 'none' }}>
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#features" style={{ color: 'rgba(255,255,255,0.7)' }}>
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
      id="features"
      className="relative py-0"
      style={{ backgroundColor: '#1a4a2e', marginTop: '-60px', zIndex: 10, position: 'relative' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:-mt-12">
          {FEATURE_BOXES.map((box, i) => (
            <a
              key={i}
              href={box.href}
              className={`feature-box scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} flex flex-col items-center text-center p-6 sm:p-8 rounded-lg cursor-pointer`}
              style={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                textDecoration: 'none',
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: 'rgba(201,168,76,0.15)' }}
              >
                <box.icon className="w-8 h-8" style={{ color: '#c9a84c' }} />
              </div>
              <h3
                className="text-xl font-semibold mb-2"
                style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
              >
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

function AboutSection() {
  const { ref, isVisible } = useScrollAnimate(0.15)
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimate(0.15)
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimate(0.15)

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 sm:py-28"
      style={{ backgroundColor: '#f5f5f0' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            About Us
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
          >
            Sahjanand Ayurvedic Hospital
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image / Decorative */}
          <div
            ref={leftRef}
            className={`scroll-animate-left ${leftVisible ? 'animate-in' : ''}`}
          >
            <div className="about-decorative relative">
              <img
                src="/hero1.png"
                alt="Sahjanand Ayurvedic Hospital"
                className="w-full rounded-lg shadow-2xl relative z-10"
                style={{ maxHeight: '480px', objectFit: 'cover' }}
              />
              {/* Floating stats card */}
              <div
                className="absolute -bottom-6 -right-6 z-20 p-5 rounded-lg shadow-xl hidden sm:block"
                style={{ backgroundColor: '#1a4a2e' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(201,168,76,0.15)' }}
                  >
                    <Activity className="w-6 h-6" style={{ color: '#c9a84c' }} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold" style={{ color: '#c9a84c', fontFamily: 'var(--font-playfair)' }}>
                      20+
                    </p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-lato)' }}>
                      Years of Service
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            ref={rightRef}
            className={`scroll-animate-right ${rightVisible ? 'animate-in' : ''}`}
          >
            <span
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
            >
              Healing with Nature
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold mt-2 mb-6"
              style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
            >
              Rooted in Tradition, Dedicated to Your Wellness
            </h3>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              Sahjanand Ayurvedic Hospital, located in the heart of Rajula, Gujarat, is a renowned center
              for authentic Ayurvedic healing. Established with the vision of bringing the ancient wisdom
              of Ayurveda to the modern world, our hospital has been serving the community for over two
              decades with unwavering dedication.
            </p>
            <p className="text-base leading-relaxed mb-6" style={{ color: '#555555', fontFamily: 'var(--font-lato)' }}>
              Our team of highly qualified Ayurvedic physicians specializes in Panchakarma therapy, pain
              management, stress relief, and rejuvenation treatments. We combine time-tested Ayurvedic
              principles with modern diagnostic approaches to deliver personalized treatment plans that
              address the root cause of ailments, not just the symptoms.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { number: '5000+', label: 'Patients Treated' },
                { number: '15+', label: 'Expert Doctors' },
                { number: '20+', label: 'Years Experience' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-4 rounded-lg"
                  style={{ backgroundColor: 'rgba(26,74,46,0.05)' }}
                >
                  <p className="text-xl sm:text-2xl font-bold" style={{ color: '#1a4a2e', fontFamily: 'var(--font-playfair)' }}>
                    {stat.number}
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#777777', fontFamily: 'var(--font-lato)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a href="#treatments" className="btn-cta inline-flex items-center gap-2" style={{ textDecoration: 'none' }}>
              Explore Treatments <ArrowRight className="w-4 h-4" />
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

  // Parallax effect
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const speed = 0.3
      const yPos = rect.top * speed
      const bg = section.querySelector('.parallax-bg') as HTMLElement
      if (bg) {
        bg.style.transform = `translateY(${yPos}px)`
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="treatments"
      className="parallax-section py-24 sm:py-32"
    >
      {/* Parallax background */}
      <div
        className="parallax-bg"
        style={{
          backgroundColor: '#1a4a2e',
        }}
      >
        <div className="leaf-pattern" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Our Treatments
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
          >
            Ayurvedic Healing Services
          </h2>
          <p
            className="mt-6 max-w-2xl mx-auto text-base"
            style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-lato)' }}
          >
            Discover our comprehensive range of authentic Ayurvedic treatments designed to restore balance,
            promote healing, and enhance your overall well-being.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TREATMENTS.map((treatment, i) => (
            <div
              key={i}
              className={`treatment-card scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} bg-white rounded-lg p-6 sm:p-8 text-center shadow-lg`}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: 'rgba(26,74,46,0.08)' }}
              >
                <treatment.icon className="w-8 h-8" style={{ color: '#1a4a2e' }} />
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
              >
                {treatment.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
                {treatment.description}
              </p>
              <button
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200 hover:gap-2"
                style={{ color: '#c9a84c', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DoctorsSection() {
  const { ref, isVisible } = useScrollAnimate(0.1)

  const doctors = [
    {
      name: 'Dr. Sahjanand Bhatt',
      specialization: 'Panchakarma Specialist',
      experience: '25+ Years',
      image: '/hero2.png',
    },
    {
      name: 'Dr. Ravi Sharma',
      specialization: 'Pain Management',
      experience: '18+ Years',
      image: '/hero3.png',
    },
    {
      name: 'Dr. Priya Patel',
      specialization: 'Rejuvenation Therapy',
      experience: '15+ Years',
      image: '/hero4.png',
    },
  ]

  return (
    <section id="doctors" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Our Doctors
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
          >
            Meet Our Expert Physicians
          </h2>
          <p
            className="mt-6 max-w-2xl mx-auto text-base"
            style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}
          >
            Our team of highly qualified and experienced Ayurvedic physicians are dedicated to providing the best possible care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, i) => (
            <div
              key={i}
              className={`scroll-animate stagger-${i + 1} ${isVisible ? 'animate-in' : ''} group text-center overflow-hidden rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl`}
              style={{ backgroundColor: '#f5f5f0' }}
            >
              <div className="relative overflow-hidden" style={{ height: '280px' }}>
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(26,74,46,0.8), transparent)' }}
                />
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-bold mb-1"
                  style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
                >
                  {doctor.name}
                </h3>
                <p className="text-sm font-medium mb-1" style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}>
                  {doctor.specialization}
                </p>
                <p className="text-sm" style={{ color: '#888888', fontFamily: 'var(--font-lato)' }}>
                  {doctor.experience} Experience
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FacilitiesSection() {
  const { ref, isVisible } = useScrollAnimate(0.1)

  const facilities = [
    { icon: Sun, name: 'Well-Equipped Treatment Rooms', desc: 'Modern facilities designed for authentic Ayurvedic procedures.' },
    { icon: Leaf, name: 'Herbal Garden & Pharmacy', desc: 'In-house cultivation and preparation of medicinal herbs.' },
    { icon: Heart, name: 'Yoga & Meditation Center', desc: 'Dedicated space for complementary wellness practices.' },
    { icon: Shield, name: 'Detoxification Center', desc: 'Specialized Panchakarma therapy rooms with trained staff.' },
    { icon: Activity, name: 'Diagnostic Laboratory', desc: 'Modern diagnostic tools for accurate health assessments.' },
    { icon: Flower2, name: 'Inpatient & Outpatient Wards', desc: 'Comfortable accommodation for extended treatment programs.' },
  ]

  return (
    <section id="facilities" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#f5f5f0' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Our Facilities
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
          >
            World-Class Ayurvedic Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, i) => (
            <div
              key={i}
              className={`scroll-animate stagger-${(i % 4) + 1} ${isVisible ? 'animate-in' : ''} flex items-start gap-4 p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
              style={{ backgroundColor: '#ffffff' }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(26,74,46,0.08)' }}
              >
                <facility.icon className="w-6 h-6" style={{ color: '#1a4a2e' }} />
              </div>
              <div>
                <h3
                  className="text-lg font-semibold mb-1"
                  style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
                >
                  {facility.name}
                </h3>
                <p className="text-sm" style={{ color: '#777777', fontFamily: 'var(--font-lato)' }}>
                  {facility.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection() {
  const { ref, isVisible } = useScrollAnimate(0.1)

  const images = [
    { src: '/hero1.png', caption: 'Hospital Entrance' },
    { src: '/hero2.png', caption: 'Treatment Room' },
    { src: '/hero3.png', caption: 'Panchakarma Therapy' },
    { src: '/hero4.png', caption: 'Herbal Garden' },
    { src: '/hero1.png', caption: 'Yoga Center' },
    { src: '/hero2.png', caption: 'Reception Area' },
  ]

  return (
    <section id="gallery" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Gallery
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
          >
            A Glimpse of Our Hospital
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`scroll-animate-scale stagger-${(i % 4) + 1} ${isVisible ? 'animate-in' : ''} group relative overflow-hidden rounded-lg cursor-pointer`}
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(26,74,46,0.8) 0%, transparent 60%)' }}
              >
                <p
                  className="p-4 text-sm font-medium"
                  style={{ color: '#ffffff', fontFamily: 'var(--font-lato)' }}
                >
                  {img.caption}
                </p>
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

  // Recalculate on resize
  useEffect(() => {
    const onResize = () => {
      const max = maxIndex()
      if (currentIndex > max) setCurrentIndex(max)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [currentIndex])

  // Track movement
  useEffect(() => {
    if (trackRef.current) {
      const cardWidth = 100 / getVisibleCount()
      trackRef.current.style.transform = `translateX(-${currentIndex * cardWidth}%)`
    }
  }, [currentIndex])

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-20 sm:py-28"
      style={{ backgroundColor: '#1a4a2e' }}
    >
      <div className="leaf-pattern" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Testimonials
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
          >
            What Our Patients Say
          </h2>
        </div>

        {/* Carousel */}
        <div className={`scroll-animate stagger-2 ${isVisible ? 'animate-in' : ''} overflow-hidden`}>
          <div ref={trackRef} className="testimonial-track">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div
                  className="p-6 sm:p-8 rounded-xl mx-2"
                  style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <Quote className="w-8 h-8 mb-4" style={{ color: '#c9a84c' }} />
                  <p
                    className="text-sm sm:text-base leading-relaxed mb-6"
                    style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-lato)' }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4" style={{ color: '#c9a84c', fill: '#c9a84c' }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ backgroundColor: '#c9a84c', color: '#1a4a2e', fontFamily: 'var(--font-playfair)' }}
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#ffffff', fontFamily: 'var(--font-lato)' }}>
                        {t.name}
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-lato)' }}>
                        {t.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {Array.from({ length: maxIndex() + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (timerRef.current) clearInterval(timerRef.current)
                setCurrentIndex(i)
                startAutoScroll()
              }}
              className={`testimonial-dot ${i === currentIndex ? 'active' : ''}`}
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
    <section id="contact" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#f5f5f0' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className={`text-center mb-16 scroll-animate ${isVisible ? 'animate-in' : ''}`}>
          <span
            className="text-sm font-bold uppercase tracking-widest"
            style={{ color: '#c9a84c', fontFamily: 'var(--font-lato)' }}
          >
            Contact Us
          </span>
          <h2
            className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
          >
            Get in Touch
          </h2>
          <p
            className="mt-6 max-w-2xl mx-auto text-base"
            style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}
          >
            Ready to begin your healing journey? Contact us to schedule an appointment or learn more about our treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`scroll-animate-left ${isVisible ? 'animate-in' : ''}`}>
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: 'Our Location',
                  lines: ['Sahjanand Ayurvedic Hospital', 'Main Road, Rajula', 'Amreli District, Gujarat 365560'],
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  lines: ['+91 98765 43210', '+91 02792 234567'],
                },
                {
                  icon: Mail,
                  title: 'Email',
                  lines: ['info@sahjanandhospital.com', 'appointments@sahjanandhospital.com'],
                },
                {
                  icon: Clock,
                  title: 'Working Hours',
                  lines: ['Monday - Saturday: 8:00 AM - 8:00 PM', 'Sunday: 9:00 AM - 2:00 PM'],
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(26,74,46,0.08)' }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: '#1a4a2e' }} />
                  </div>
                  <div>
                    <h4
                      className="text-lg font-semibold mb-1"
                      style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
                    >
                      {item.title}
                    </h4>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-sm" style={{ color: '#666666', fontFamily: 'var(--font-lato)' }}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className={`scroll-animate-right ${isVisible ? 'animate-in' : ''}`}>
            <div className="p-6 sm:p-8 rounded-xl shadow-lg" style={{ backgroundColor: '#ffffff' }}>
              <h3
                className="text-xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
              >
                Book an Appointment
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                    style={{
                      border: '1px solid #ddd',
                      backgroundColor: '#fafafa',
                      fontFamily: 'var(--font-lato)',
                    }}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                    style={{
                      border: '1px solid #ddd',
                      backgroundColor: '#fafafa',
                      fontFamily: 'var(--font-lato)',
                    }}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                  style={{
                    border: '1px solid #ddd',
                    backgroundColor: '#fafafa',
                    fontFamily: 'var(--font-lato)',
                  }}
                />
                <select
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md"
                  style={{
                    border: '1px solid #ddd',
                    backgroundColor: '#fafafa',
                    fontFamily: 'var(--font-lato)',
                    color: '#999',
                  }}
                >
                  <option value="">Select Treatment</option>
                  <option value="panchakarma">Panchakarma Therapy</option>
                  <option value="pain">Pain Management</option>
                  <option value="stress">Stress Management</option>
                  <option value="rejuvenation">Rejuvenation Therapy</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-shadow duration-200 focus:shadow-md resize-none"
                  style={{
                    border: '1px solid #ddd',
                    backgroundColor: '#fafafa',
                    fontFamily: 'var(--font-lato)',
                  }}
                />
                <button
                  type="submit"
                  className="w-full py-3 font-bold rounded-lg transition-all duration-300 hover:shadow-lg"
                  style={{
                    backgroundColor: '#c9a84c',
                    color: '#1a4a2e',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-lato)',
                    fontSize: '1rem',
                  }}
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
    <footer style={{ backgroundColor: '#1a4a2e' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#c9a84c' }}
              >
                <Leaf className="w-5 h-5" style={{ color: '#1a4a2e' }} />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg font-bold leading-tight"
                  style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
                >
                  Sahjanand
                </span>
                <span
                  className="text-xs tracking-widest uppercase leading-tight"
                  style={{ color: '#c9a84c', letterSpacing: '2px' }}
                >
                  Ayurvedic Hospital
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
              Providing authentic Ayurvedic healing and wellness services in Rajula, Gujarat for over two decades. Your health is our mission.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors duration-200 hover:text-[#c9a84c]"
                    style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontFamily: 'var(--font-lato)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
            >
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#c9a84c' }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
                  Main Road, Rajula, Amreli District, Gujarat 365560
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
                  +91 98765 43210
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-lato)' }}>
                  info@sahjanandhospital.com
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Social & Newsletter */}
          <div>
            <h4
              className="text-lg font-semibold mb-4"
              style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
            >
              Follow Us
            </h4>
            <div className="flex gap-3 mb-6">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="footer-social-icon"
                  aria-label={social.label}
                  onClick={(e) => e.preventDefault()}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <h4
              className="text-lg font-semibold mb-3"
              style={{ fontFamily: 'var(--font-playfair)', color: '#ffffff' }}
            >
              Newsletter
            </h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-lg text-sm outline-none"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-lato)',
                }}
              />
              <button
                className="px-4 py-2 rounded-r-lg font-medium text-sm"
                style={{
                  backgroundColor: '#c9a84c',
                  color: '#1a4a2e',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-lato)',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div
        className="py-5"
        style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-lato)' }}>
            © {new Date().getFullYear()} Sahjanand Ayurvedic Hospital, Rajula. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-lato)' }}>
            Healing with Nature&apos;s Wisdom
          </p>
        </div>
      </div>
    </footer>
  )
}

function CallToActionBanner() {
  const { ref, isVisible } = useScrollAnimate(0.2)

  return (
    <section
      ref={ref}
      className={`scroll-animate-scale ${isVisible ? 'animate-in' : ''} py-16 sm:py-20`}
      style={{ backgroundColor: '#c9a84c' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ fontFamily: 'var(--font-playfair)', color: '#1a4a2e' }}
        >
          Begin Your Healing Journey Today
        </h2>
        <p
          className="text-base sm:text-lg mb-8 max-w-2xl mx-auto"
          style={{ color: 'rgba(26,74,46,0.8)', fontFamily: 'var(--font-lato)' }}
        >
          Experience the transformative power of authentic Ayurvedic treatments at Sahjanand Hospital.
          Book your consultation now and take the first step towards holistic wellness.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-4 rounded-lg font-bold text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          style={{
            backgroundColor: '#1a4a2e',
            color: '#ffffff',
            textDecoration: 'none',
            fontFamily: 'var(--font-lato)',
          }}
        >
          Book Appointment Now
        </a>
      </div>
    </section>
  )
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function Home() {
  const [pageLoaded, setPageLoaded] = useState(false)

  useEffect(() => {
    // Trigger stripe loading bar completion after page renders
    const timer = setTimeout(() => {
      const stripe = document.querySelector('.stripe-loading-indicator') as HTMLElement | null
      if (stripe) {
        stripe.classList.add('loaded')
      }
      // Remove stripe bar from DOM after fade out
      setTimeout(() => {
        setPageLoaded(true)
      }, 800)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'var(--font-lato)' }}>
      {/* Stripe Loading Bar */}
      {!pageLoaded && (
        <div className="stripe-loading-indicator">
          <div className="stripe" />
          <div className="stripe-loaded" />
        </div>
      )}
      <Header />
      <main>
        <HeroSlider />
        <FeatureBoxes />
        <AboutSection />
        <TreatmentsSection />
        <DoctorsSection />
        <FacilitiesSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
        <CallToActionBanner />
      </main>
      <Footer />
    </div>
  )
}
