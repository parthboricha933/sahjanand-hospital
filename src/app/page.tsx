'use client'

import { useState, useEffect, useCallback } from 'react'
import { Hospital, Heart, Bone, Leaf } from 'lucide-react'
import { AyurvedaSite } from '@/components/ayurveda-site'
import { GynecologySite } from '@/components/gynecology-site'
import { OrthopedicsSite } from '@/components/orthopedics-site'

type Department = 'gynecology' | 'orthopedics' | 'ayurveda'

const DEPARTMENTS: { key: Department; label: string; icon: typeof Hospital }[] = [
  { key: 'gynecology', label: 'Gynecology', icon: Heart },
  { key: 'orthopedics', label: 'Orthopedics', icon: Bone },
  { key: 'ayurveda', label: 'Ayurveda', icon: Leaf },
]

export default function Home() {
  const [activeDepartment, setActiveDepartment] = useState<Department>('gynecology')
  const [transitioning, setTransitioning] = useState(false)

  const switchDepartment = useCallback((dept: Department) => {
    if (dept === activeDepartment || transitioning) return
    setTransitioning(true)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setTimeout(() => {
      setActiveDepartment(dept)
      setTimeout(() => {
        setTransitioning(false)
      }, 50)
    }, 400)
  }, [activeDepartment, transitioning])

  // Trigger stripe loading bar
  useEffect(() => {
    const timer = setTimeout(() => {
      const stripe = document.querySelector('.stripe-loading-indicator') as HTMLElement | null
      if (stripe) stripe.classList.add('loaded')
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: 'var(--font-lato)' }}>
      {/* Stripe Loading Bar */}
      <div className="stripe-loading-indicator">
        <div className="stripe" />
        <div className="stripe-loaded" />
      </div>

      {/* Department Switcher */}
      <div className="dept-switcher">
        <div className="dept-switcher-inner">
          {/* Hospital Logo in switcher */}
          <div className="flex items-center gap-2 mr-4 pr-4 border-r border-white/20 flex-shrink-0">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: '#0ea5e9' }}>
              <Hospital className="w-4 h-4" style={{ color: '#ffffff' }} />
            </div>
            <span className="text-white font-bold text-xs sm:text-sm hidden sm:block" style={{ fontFamily: 'var(--font-playfair)', whiteSpace: 'nowrap' }}>
              Sahjanand Hospital
            </span>
          </div>

          {/* Department Tabs */}
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.key}
              data-dept={dept.key}
              className={`dept-tab ${activeDepartment === dept.key ? 'active' : ''}`}
              onClick={() => switchDepartment(dept.key)}
            >
              <span className="flex items-center gap-1.5">
                <dept.icon className="w-3.5 h-3.5" />
                <span>{dept.label}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Department Content */}
      <div className={`dept-content ${transitioning ? 'entering' : 'active'}`} style={{ marginTop: '44px' }}>
        {activeDepartment === 'gynecology' && <GynecologySite />}
        {activeDepartment === 'orthopedics' && <OrthopedicsSite />}
        {activeDepartment === 'ayurveda' && <AyurvedaSite />}
      </div>
    </div>
  )
}
