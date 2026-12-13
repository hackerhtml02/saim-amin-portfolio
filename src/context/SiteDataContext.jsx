import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { portfolioItems, PORTFOLIO_CATEGORIES } from '../data/portfolio'
import {
  SITE_CONFIG,
  servicesList,
  SHOW_TESTIMONIALS,
  demoTestimonials,
} from '../data/services'

const STORAGE_KEY = 'saim-amin-cms-v1'

export function getDefaultCmsData() {
  return {
    general: {
      name: SITE_CONFIG.name,
      role: SITE_CONFIG.role,
      availabilityActive: SITE_CONFIG.availability.active,
      availabilityLabel: SITE_CONFIG.availability.label,
      heroLine1: 'TURNING IDEAS INTO',
      heroLine2: 'VISUAL EXPERIENCES.',
      heroDescription:
        'I create powerful visual stories, engaging advertisements, and cinematic content that helps brands capture attention and connect with their audience.',
      primaryCta: 'EXPLORE MY WORK',
      secondaryCta: "LET'S WORK TOGETHER",
      showreelTitle: 'MY WORLD OF VISUALS.',
      showreelDescription:
        'A collection of creative visuals, edits, advertisements, and cinematic stories.',
      showreelVideo: '/videos/video-04.mp4',
      showreelPoster: '/thumbnails/video-04.jpg',
      aboutHeading: "BEHIND EVERY FRAME, THERE'S A STORY.",
      aboutBio:
        "I'm passionate about transforming raw footage and creative ideas into engaging visual experiences. From cinematic edits to attention-grabbing advertisements, my focus is on creating content that communicates a message and leaves an impression.",
      aboutPhilosophy:
        'Pacing, rhythm, and sound design are what turn clips into emotion. Every cut should earn its place on the timeline and move the viewer forward.',
      aboutApproach:
        'Whether crafting a product advertisement or a short-form reel, I combine clear visual hierarchy, modern motion graphics, and intentional color tone.',
      aboutPortrait: '',
    },
    contact: {
      whatsappNumber: SITE_CONFIG.whatsappNumber,
      whatsappUrl: SITE_CONFIG.whatsappUrl,
      defaultWhatsappMessage: SITE_CONFIG.defaultWhatsappMessage,
      email: SITE_CONFIG.contact.email,
      showEmail: true,
      socials: [
        {
          id: 'social-ig',
          platform: 'Instagram',
          username: '@saimamin.edits',
          url: '',
          enabled: true,
        },
        {
          id: 'social-yt',
          platform: 'YouTube',
          username: 'Saim Amin Studio',
          url: '',
          enabled: true,
        },
        {
          id: 'social-fb',
          platform: 'Facebook',
          username: 'Saim Amin Creative',
          url: '',
          enabled: true,
        },
      ],
    },
    categories: PORTFOLIO_CATEGORIES.filter((c) => c !== 'ALL'),
    portfolio: portfolioItems,
    services: servicesList,
    showTestimonials: SHOW_TESTIMONIALS,
    testimonials: demoTestimonials,
    adminPin: '1234',
  }
}

function loadCmsData() {
  const defaults = getDefaultCmsData()
  if (typeof window === 'undefined') return defaults
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      ...defaults,
      ...parsed,
      general: { ...defaults.general, ...(parsed.general || {}) },
      contact: { ...defaults.contact, ...(parsed.contact || {}) },
    }
  } catch {
    return defaults
  }
}

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(loadCmsData)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // ignore quota errors
    }
  }, [data])

  const updateGeneral = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      general: { ...prev.general, ...patch },
    }))
  }, [])

  const updateContact = useCallback((patch) => {
    setData((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...patch },
    }))
  }, [])

  const setCategories = useCallback((updater) => {
    setData((prev) => ({
      ...prev,
      categories: typeof updater === 'function' ? updater(prev.categories) : updater,
    }))
  }, [])

  const setPortfolio = useCallback((updater) => {
    setData((prev) => ({
      ...prev,
      portfolio: typeof updater === 'function' ? updater(prev.portfolio) : updater,
    }))
  }, [])

  const setServices = useCallback((updater) => {
    setData((prev) => ({
      ...prev,
      services: typeof updater === 'function' ? updater(prev.services) : updater,
    }))
  }, [])

  const updateRoot = useCallback((patch) => {
    setData((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetToDefaults = useCallback(() => {
    const defaults = getDefaultCmsData()
    setData(defaults)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  const importData = useCallback((jsonObj) => {
    const defaults = getDefaultCmsData()
    setData({
      ...defaults,
      ...jsonObj,
      general: { ...defaults.general, ...(jsonObj.general || {}) },
      contact: { ...defaults.contact, ...(jsonObj.contact || {}) },
    })
  }, [])

  return (
    <SiteDataContext.Provider
      value={{
        data,
        updateGeneral,
        updateContact,
        setCategories,
        setPortfolio,
        setServices,
        updateRoot,
        resetToDefaults,
        importData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider')
  }
  return ctx
}
