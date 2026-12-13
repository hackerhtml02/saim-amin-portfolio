import { useState } from 'react'
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Download,
  Upload,
  RotateCcw,
  Lock,
  Unlock,
  Sun,
  Moon,
  CheckCircle2,
  Film,
  Share2,
  User,
  Briefcase,
  Shield,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { saveMediaFile, deleteMediaFile } from '../utils/mediaDb'

const TABS = [
  { id: 'general', label: 'Profile & Hero', icon: User },
  { id: 'contact', label: 'Contact & Socials', icon: Share2 },
  { id: 'videos', label: 'Videos & Categories', icon: Film },
  { id: 'services', label: 'Services & Reviews', icon: Briefcase },
  { id: 'settings', label: 'Security & Backup', icon: Shield },
]

function FieldLabel({ children }) {
  return (
    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-strong)] uppercase">
      {children}
    </label>
  )
}

function TextInput({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={`min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] ${className}`}
    />
  )
}

function TextArea({ className = '', ...props }) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] ${className}`}
    />
  )
}

export default function AdminPanel({ onClose, theme, onToggleTheme }) {
  const {
    data,
    updateGeneral,
    updateContact,
    setCategories,
    setPortfolio,
    setServices,
    updateRoot,
    resetToDefaults,
    importData,
  } = useSiteData()

  const [unlocked, setUnlocked] = useState(() => !data.adminPin)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [activeTab, setActiveTab] = useState('contact')
  const [toast, setToast] = useState('')

  // New social form
  const [newSocial, setNewSocial] = useState({ platform: '', username: '', url: '' })

  // New category input
  const [newCategory, setNewCategory] = useState('')

  // New video form
  const [newVideo, setNewVideo] = useState({
    title: '',
    category: data.categories[0] || 'VIDEO EDITING',
    orientation: 'landscape',
    duration: '0:30',
    video: '',
    poster: '',
    description: '',
  })
  const [uploadingVideo, setUploadingVideo] = useState(false)

  // New service form
  const [newService, setNewService] = useState({
    title: '',
    short: '',
    details: '',
    deliverables: '',
  })

  // New testimonial form
  const [newTestimonial, setNewTestimonial] = useState({
    quote: '',
    author: '',
    role: '',
  })

  // PIN change state
  const [newPin, setNewPin] = useState(data.adminPin || '')

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handlePinSubmit = (e) => {
    e.preventDefault()
    if (pinInput === data.adminPin) {
      setUnlocked(true)
      setPinError('')
    } else {
      setPinError('Incorrect PIN. Default PIN is 1234.')
    }
  }

  // Social helpers
  const handleSocialChange = (id, field, value) => {
    updateContact({
      socials: data.contact.socials.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    })
  }

  const handleAddSocial = (e) => {
    e.preventDefault()
    if (!newSocial.platform.trim()) return
    const item = {
      id: `social-${Date.now()}`,
      platform: newSocial.platform.trim(),
      username: newSocial.username.trim(),
      url: newSocial.url.trim(),
      enabled: true,
    }
    updateContact({ socials: [...data.contact.socials, item] })
    setNewSocial({ platform: '', username: '', url: '' })
    notify(`${item.platform} added`)
  }

  const handleRemoveSocial = (id) => {
    updateContact({ socials: data.contact.socials.filter((s) => s.id !== id) })
    notify('Social channel removed')
  }

  // Category helpers
  const handleAddCategory = (e) => {
    e.preventDefault()
    const clean = newCategory.trim().toUpperCase()
    if (!clean || clean === 'ALL' || data.categories.includes(clean)) return
    setCategories([...data.categories, clean])
    setNewCategory('')
    notify(`Category "${clean}" added`)
  }

  const handleRemoveCategory = (cat) => {
    setCategories(data.categories.filter((c) => c !== cat))
    notify(`Category "${cat}" removed`)
  }

  // Video upload & management helpers
  const handleUploadFileToDb = async (file, prefix) => {
    if (!file) return ''
    const id = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    return saveMediaFile(id, file)
  }

  const handleAddVideo = (e) => {
    e.preventDefault()
    if (!newVideo.title.trim() || !newVideo.video.trim()) {
      notify('Please provide a video title and video file/URL')
      return
    }
    const nextNum = String(data.portfolio.length + 1).padStart(2, '0')
    const item = {
      id: Date.now(),
      number: nextNum,
      title: newVideo.title.trim(),
      category: newVideo.category || data.categories[0] || 'VIDEO EDITING',
      tags: [newVideo.category],
      video: newVideo.video.trim(),
      poster: newVideo.poster.trim(),
      aspectRatio: newVideo.orientation === 'portrait' ? '4/5' : '16/9',
      orientation: newVideo.orientation,
      duration: newVideo.duration.trim() || '0:30',
      description: newVideo.description.trim() || 'Creative video project by Saim Amin.',
      featured: true,
    }
    setPortfolio([...data.portfolio, item])
    setNewVideo({
      title: '',
      category: data.categories[0] || 'VIDEO EDITING',
      orientation: 'landscape',
      duration: '0:30',
      video: '',
      poster: '',
      description: '',
    })
    notify('Video sample added to portfolio')
  }

  const handleUpdateVideo = (id, field, value) => {
    setPortfolio(
      data.portfolio.map((item) => {
        if (item.id !== id) return item
        if (field === 'orientation') {
          return {
            ...item,
            orientation: value,
            aspectRatio: value === 'portrait' ? '4/5' : '16/9',
          }
        }
        return { ...item, [field]: value }
      })
    )
  }

  const handleRemoveVideo = async (item) => {
    await deleteMediaFile(item.video)
    await deleteMediaFile(item.poster)
    const updated = data.portfolio
      .filter((v) => v.id !== item.id)
      .map((v, idx) => ({ ...v, number: String(idx + 1).padStart(2, '0') }))
    setPortfolio(updated)
    notify('Video sample removed')
  }

  const handleMoveVideo = (index, dir) => {
    const nextIdx = index + dir
    if (nextIdx < 0 || nextIdx >= data.portfolio.length) return
    const copy = [...data.portfolio]
    const [moved] = copy.splice(index, 1)
    copy.splice(nextIdx, 0, moved)
    setPortfolio(copy.map((v, idx) => ({ ...v, number: String(idx + 1).padStart(2, '0') })))
  }

  // Export / Import JSON
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'saim-amin-portfolio-config.json'
    a.click()
    URL.revokeObjectURL(url)
    notify('Configuration exported')
  }

  const handleImportJson = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result)
        importData(parsed)
        notify('Configuration imported successfully')
      } catch {
        notify('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--ink)]">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Lock className="h-5 w-5 text-[var(--accent-text)]" />
              <h1 className="font-display text-xl font-semibold">ADMIN ACCESS</h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer text-xs font-medium tracking-[0.14em] text-[var(--muted)] uppercase hover:text-[var(--ink)]"
            >
              BACK TO SITE
            </button>
          </div>

          <p className="mb-5 text-sm text-[var(--muted-strong)]">
            Enter your admin PIN to manage videos, social links, contact info, and site content.
            <span className="mt-1 block text-xs text-[var(--muted)]">
              Default PIN: <strong className="text-[var(--ink)]">1234</strong>
            </span>
          </p>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <TextInput
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value)
                setPinError('')
              }}
              placeholder="Enter PIN (e.g. 1234)"
              autoFocus
            />
            {pinError && <p className="text-xs text-red-500">{pinError}</p>}
            <button
              type="submit"
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[var(--accent-ink)] uppercase"
            >
              <Unlock className="h-4 w-4" />
              <span>UNLOCK ADMIN PANEL</span>
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:border-[var(--accent-text)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">VIEW PORTFOLIO</span>
              <span className="sm:hidden">SITE</span>
            </button>
            <div>
              <h1 className="font-display text-sm font-bold tracking-tight sm:text-base">
                SAIM AMIN — ADMIN PANEL
              </h1>
              <p className="hidden text-[11px] text-[var(--muted)] sm:block">
                Changes save automatically and update your live portfolio instantly.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {toast && (
              <span className="hidden items-center gap-1.5 rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-medium text-[var(--accent-text)] md:inline-flex">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-text)]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2.5 sm:px-6 lg:px-8">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--muted-strong)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </header>

      {toast && (
        <div className="mx-auto mt-3 max-w-7xl px-4 md:hidden">
          <div className="flex items-center gap-2 rounded-lg bg-[var(--accent)]/15 px-3.5 py-2 text-xs font-medium text-[var(--accent-text)]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* TAB 1: PROFILE & HERO */}
        {activeTab === 'general' && (
          <div className="space-y-8">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">Brand &amp; Hero Section</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>Brand / Display Name</FieldLabel>
                  <TextInput
                    value={data.general.name}
                    onChange={(e) => updateGeneral({ name: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Professional Title</FieldLabel>
                  <TextInput
                    value={data.general.role}
                    onChange={(e) => updateGeneral({ role: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Hero Headline Line 1</FieldLabel>
                  <TextInput
                    value={data.general.heroLine1}
                    onChange={(e) => updateGeneral({ heroLine1: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Hero Headline Line 2</FieldLabel>
                  <TextInput
                    value={data.general.heroLine2}
                    onChange={(e) => updateGeneral({ heroLine2: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>Hero Description</FieldLabel>
                  <TextArea
                    rows={3}
                    value={data.general.heroDescription}
                    onChange={(e) => updateGeneral({ heroDescription: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Primary Button Label</FieldLabel>
                  <TextInput
                    value={data.general.primaryCta}
                    onChange={(e) => updateGeneral({ primaryCta: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Secondary Button Label</FieldLabel>
                  <TextInput
                    value={data.general.secondaryCta}
                    onChange={(e) => updateGeneral({ secondaryCta: e.target.value })}
                  />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <input
                    id="avail-toggle"
                    type="checkbox"
                    checked={data.general.availabilityActive}
                    onChange={(e) => updateGeneral({ availabilityActive: e.target.checked })}
                    className="h-4 w-4 accent-[#C8FF00]"
                  />
                  <label htmlFor="avail-toggle" className="text-sm font-medium">
                    Show Availability Badge
                  </label>
                </div>
                <div>
                  <FieldLabel>Availability Badge Text</FieldLabel>
                  <TextInput
                    value={data.general.availabilityLabel}
                    onChange={(e) => updateGeneral({ availabilityLabel: e.target.value })}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">Showreel &amp; About Section</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>Showreel Heading</FieldLabel>
                  <TextInput
                    value={data.general.showreelTitle}
                    onChange={(e) => updateGeneral({ showreelTitle: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Showreel Video Path / URL</FieldLabel>
                  <TextInput
                    value={data.general.showreelVideo}
                    onChange={(e) => updateGeneral({ showreelVideo: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>Showreel Description</FieldLabel>
                  <TextInput
                    value={data.general.showreelDescription}
                    onChange={(e) => updateGeneral({ showreelDescription: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>About Heading</FieldLabel>
                  <TextInput
                    value={data.general.aboutHeading}
                    onChange={(e) => updateGeneral({ aboutHeading: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>About Bio</FieldLabel>
                  <TextArea
                    rows={3}
                    value={data.general.aboutBio}
                    onChange={(e) => updateGeneral({ aboutBio: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Editing Philosophy</FieldLabel>
                  <TextArea
                    rows={3}
                    value={data.general.aboutPhilosophy}
                    onChange={(e) => updateGeneral({ aboutPhilosophy: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Creative Approach</FieldLabel>
                  <TextArea
                    rows={3}
                    value={data.general.aboutApproach}
                    onChange={(e) => updateGeneral({ aboutApproach: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>Profile Portrait (Paste Image URL or Upload File)</FieldLabel>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <TextInput
                      placeholder="https://... or /images/portrait.jpg"
                      value={data.general.aboutPortrait}
                      onChange={(e) => updateGeneral({ aboutPortrait: e.target.value })}
                    />
                    <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--pill-bg)] px-4 text-xs font-semibold uppercase">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0]
                          if (!f) return
                          const idbUrl = await handleUploadFileToDb(f, 'portrait')
                          updateGeneral({ aboutPortrait: idbUrl })
                          notify('Portrait updated')
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: CONTACT & SOCIALS */}
        {activeTab === 'contact' && (
          <div className="space-y-8">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">
                WhatsApp, Phone &amp; Email
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>WhatsApp / Phone Number</FieldLabel>
                  <TextInput
                    value={data.contact.whatsappNumber}
                    onChange={(e) => {
                      const num = e.target.value
                      const digits = num.replace(/[^\d]/g, '')
                      updateContact({
                        whatsappNumber: num,
                        whatsappUrl: digits ? `https://wa.me/${digits}` : data.contact.whatsappUrl,
                      })
                    }}
                    placeholder="+92 371 4399846"
                  />
                </div>
                <div>
                  <FieldLabel>WhatsApp Direct URL</FieldLabel>
                  <TextInput
                    value={data.contact.whatsappUrl}
                    onChange={(e) => updateContact({ whatsappUrl: e.target.value })}
                    placeholder="https://wa.me/923714399846"
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>Default Prefilled WhatsApp Message</FieldLabel>
                  <TextArea
                    rows={2}
                    value={data.contact.defaultWhatsappMessage}
                    onChange={(e) => updateContact({ defaultWhatsappMessage: e.target.value })}
                  />
                </div>
                <div>
                  <FieldLabel>Email Address</FieldLabel>
                  <TextInput
                    type="email"
                    value={data.contact.email}
                    onChange={(e) => updateContact({ email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={data.contact.showEmail}
                      onChange={(e) => updateContact({ showEmail: e.target.checked })}
                      className="h-4 w-4 accent-[#C8FF00]"
                    />
                    <span>Show Email in Contact Section</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Social Media Manager */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-2 font-display text-lg font-semibold">Social Media Channels</h2>
              <p className="mb-6 text-xs text-[var(--muted)]">
                Edit your Facebook, Instagram, YouTube usernames/links, remove any platform, or add
                new social channels (TikTok, LinkedIn, Behance, X, etc.).
              </p>

              <div className="space-y-4">
                {data.contact.socials.map((social) => (
                  <div
                    key={social.id}
                    className="grid grid-cols-1 items-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <FieldLabel>Platform</FieldLabel>
                      <TextInput
                        value={social.platform}
                        onChange={(e) =>
                          handleSocialChange(social.id, 'platform', e.target.value)
                        }
                        placeholder="Instagram"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <FieldLabel>Username / Handle</FieldLabel>
                      <TextInput
                        value={social.username}
                        onChange={(e) =>
                          handleSocialChange(social.id, 'username', e.target.value)
                        }
                        placeholder="@username"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <FieldLabel>Profile URL (Optional)</FieldLabel>
                      <TextInput
                        value={social.url}
                        onChange={(e) => handleSocialChange(social.id, 'url', e.target.value)}
                        placeholder="https://instagram.com/..."
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                      <label className="flex cursor-pointer items-center gap-1.5 text-xs">
                        <input
                          type="checkbox"
                          checked={social.enabled !== false}
                          onChange={(e) =>
                            handleSocialChange(social.id, 'enabled', e.target.checked)
                          }
                          className="h-4 w-4 accent-[#C8FF00]"
                        />
                        <span>Visible</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => handleRemoveSocial(social.id)}
                        aria-label={`Remove ${social.platform}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-500 transition-colors hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Social Platform */}
              <form
                onSubmit={handleAddSocial}
                className="mt-6 grid grid-cols-1 items-end gap-3 rounded-xl border border-dashed border-[var(--border-strong)] p-4 sm:grid-cols-12"
              >
                <div className="sm:col-span-3">
                  <FieldLabel>New Platform *</FieldLabel>
                  <TextInput
                    value={newSocial.platform}
                    onChange={(e) => setNewSocial({ ...newSocial, platform: e.target.value })}
                    placeholder="e.g. TikTok, LinkedIn"
                  />
                </div>
                <div className="sm:col-span-3">
                  <FieldLabel>Username</FieldLabel>
                  <TextInput
                    value={newSocial.username}
                    onChange={(e) => setNewSocial({ ...newSocial, username: e.target.value })}
                    placeholder="@saimamin"
                  />
                </div>
                <div className="sm:col-span-4">
                  <FieldLabel>Profile URL</FieldLabel>
                  <TextInput
                    value={newSocial.url}
                    onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-xs font-bold tracking-[0.12em] text-[var(--accent-ink)] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    <span>ADD</span>
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {/* TAB 3: VIDEOS & CATEGORIES */}
        {activeTab === 'videos' && (
          <div className="space-y-8">
            {/* Categories Manager */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-4 font-display text-lg font-semibold">Portfolio Categories</h2>
              <div className="mb-5 flex flex-wrap gap-2">
                {data.categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em]"
                  >
                    <span>{cat}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat)}
                      aria-label={`Remove category ${cat}`}
                      className="cursor-pointer text-[var(--muted)] hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <form onSubmit={handleAddCategory} className="flex max-w-md gap-2">
                <TextInput
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category (e.g. REELS, YOUTUBE)"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-xs font-bold tracking-[0.12em] text-[var(--accent-ink)] uppercase"
                >
                  <Plus className="h-4 w-4" />
                  <span>ADD</span>
                </button>
              </form>
            </section>

            {/* Add New Video Sample */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">Add New Video Sample</h2>
              <form onSubmit={handleAddVideo} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>Project Title *</FieldLabel>
                  <TextInput
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                    placeholder="e.g. Luxury Watch Commercial"
                  />
                </div>
                <div>
                  <FieldLabel>Category</FieldLabel>
                  <select
                    value={newVideo.category}
                    onChange={(e) => setNewVideo({ ...newVideo, category: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none"
                  >
                    {data.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <FieldLabel>Orientation / Aspect Ratio</FieldLabel>
                  <select
                    value={newVideo.orientation}
                    onChange={(e) => setNewVideo({ ...newVideo, orientation: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none"
                  >
                    <option value="landscape">16:9 Landscape</option>
                    <option value="portrait">4:5 Portrait (Reels / Social)</option>
                  </select>
                </div>
                <div>
                  <FieldLabel>Duration</FieldLabel>
                  <TextInput
                    value={newVideo.duration}
                    onChange={(e) => setNewVideo({ ...newVideo, duration: e.target.value })}
                    placeholder="0:35"
                  />
                </div>
                <div>
                  <FieldLabel>Video URL or Upload MP4 *</FieldLabel>
                  <div className="flex gap-2">
                    <TextInput
                      value={newVideo.video}
                      onChange={(e) => setNewVideo({ ...newVideo, video: e.target.value })}
                      placeholder="/videos/my-video.mp4 or upload"
                    />
                    <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--pill-bg)] px-3 text-xs font-semibold uppercase">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingVideo ? '...' : 'MP4'}</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0]
                          if (!f) return
                          setUploadingVideo(true)
                          const idbUrl = await handleUploadFileToDb(f, 'video')
                          setNewVideo((prev) => ({ ...prev, video: idbUrl }))
                          setUploadingVideo(false)
                          notify('Video file ready')
                        }}
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <FieldLabel>Thumbnail / Poster (URL or Upload)</FieldLabel>
                  <div className="flex gap-2">
                    <TextInput
                      value={newVideo.poster}
                      onChange={(e) => setNewVideo({ ...newVideo, poster: e.target.value })}
                      placeholder="/thumbnails/thumb.jpg (optional)"
                    />
                    <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--pill-bg)] px-3 text-xs font-semibold uppercase">
                      <Upload className="h-3.5 w-3.5" />
                      <span>IMG</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0]
                          if (!f) return
                          const idbUrl = await handleUploadFileToDb(f, 'poster')
                          setNewVideo((prev) => ({ ...prev, poster: idbUrl }))
                          notify('Thumbnail attached')
                        }}
                      />
                    </label>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>Description</FieldLabel>
                  <TextArea
                    rows={2}
                    value={newVideo.description}
                    onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                    placeholder="Short description of the edit, pacing, or ad concept..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-xs font-bold tracking-[0.14em] text-[var(--accent-ink)] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    <span>ADD VIDEO TO PORTFOLIO</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Existing Video Samples */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">
                Manage Existing Videos ({data.portfolio.length})
              </h2>
              <div className="space-y-4">
                {data.portfolio.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold tracking-[0.18em] text-[var(--accent-text)]">
                        PROJECT {item.number}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleMoveVideo(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move up"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveVideo(idx, 1)}
                          disabled={idx === data.portfolio.length - 1}
                          aria-label="Move down"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveVideo(item)}
                          aria-label={`Delete ${item.title}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                      <div className="sm:col-span-2">
                        <FieldLabel>Title</FieldLabel>
                        <TextInput
                          value={item.title}
                          onChange={(e) => handleUpdateVideo(item.id, 'title', e.target.value)}
                        />
                      </div>
                      <div>
                        <FieldLabel>Category</FieldLabel>
                        <select
                          value={item.category}
                          onChange={(e) => handleUpdateVideo(item.id, 'category', e.target.value)}
                          className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] outline-none"
                        >
                          {data.categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <FieldLabel>Aspect</FieldLabel>
                        <select
                          value={item.orientation}
                          onChange={(e) =>
                            handleUpdateVideo(item.id, 'orientation', e.target.value)
                          }
                          className="min-h-[42px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)] outline-none"
                        >
                          <option value="landscape">16:9 Landscape</option>
                          <option value="portrait">4:5 Portrait</option>
                        </select>
                      </div>
                      <div className="sm:col-span-4">
                        <FieldLabel>Description</FieldLabel>
                        <TextInput
                          value={item.description}
                          onChange={(e) =>
                            handleUpdateVideo(item.id, 'description', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: SERVICES & TESTIMONIALS */}
        {activeTab === 'services' && (
          <div className="space-y-8">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-5 font-display text-lg font-semibold">
                Services ({data.services.length})
              </h2>
              <div className="space-y-4">
                {data.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-4">
                      <FieldLabel>{srv.id} — Title</FieldLabel>
                      <TextInput
                        value={srv.title}
                        onChange={(e) =>
                          setServices(
                            data.services.map((s) =>
                              s.id === srv.id ? { ...s, title: e.target.value } : s
                            )
                          )
                        }
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <FieldLabel>Short Summary</FieldLabel>
                      <TextInput
                        value={srv.short}
                        onChange={(e) =>
                          setServices(
                            data.services.map((s) =>
                              s.id === srv.id ? { ...s, short: e.target.value } : s
                            )
                          )
                        }
                      />
                    </div>
                    <div className="flex items-end justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          setServices(
                            data.services
                              .filter((s) => s.id !== srv.id)
                              .map((s, i) => ({ ...s, id: String(i + 1).padStart(2, '0') }))
                          )
                          notify('Service removed')
                        }}
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!newService.title.trim()) return
                  const nextId = String(data.services.length + 1).padStart(2, '0')
                  setServices([
                    ...data.services,
                    {
                      id: nextId,
                      title: newService.title.trim().toUpperCase(),
                      short: newService.short.trim() || 'Custom creative service.',
                      details: newService.details.trim() || newService.short.trim(),
                      deliverables: newService.deliverables
                        .split(',')
                        .map((x) => x.trim())
                        .filter(Boolean),
                      iconName: 'Film',
                    },
                  ])
                  setNewService({ title: '', short: '', details: '', deliverables: '' })
                  notify('Service added')
                }}
                className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-dashed border-[var(--border-strong)] p-4 sm:grid-cols-2"
              >
                <div>
                  <FieldLabel>New Service Title *</FieldLabel>
                  <TextInput
                    value={newService.title}
                    onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                    placeholder="e.g. YOUTUBE PACKAGING"
                  />
                </div>
                <div>
                  <FieldLabel>Short Summary</FieldLabel>
                  <TextInput
                    value={newService.short}
                    onChange={(e) => setNewService({ ...newService, short: e.target.value })}
                    placeholder="Concise one-line description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 text-xs font-bold tracking-[0.12em] text-[var(--accent-ink)] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    <span>ADD SERVICE</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Testimonials */}
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-lg font-semibold">Client Testimonials</h2>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={data.showTestimonials}
                    onChange={(e) => updateRoot({ showTestimonials: e.target.checked })}
                    className="h-4 w-4 accent-[#C8FF00]"
                  />
                  <span>Show Testimonials on Portfolio</span>
                </label>
              </div>

              <div className="space-y-3">
                {data.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm text-[var(--ink)]">&ldquo;{t.quote}&rdquo;</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {t.author} — {t.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateRoot({
                          testimonials: data.testimonials.filter((x) => x.id !== t.id),
                        })
                      }
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!newTestimonial.quote.trim() || !newTestimonial.author.trim()) return
                  updateRoot({
                    testimonials: [
                      ...data.testimonials,
                      {
                        id: Date.now(),
                        quote: newTestimonial.quote.trim(),
                        author: newTestimonial.author.trim(),
                        role: newTestimonial.role.trim() || 'Client',
                      },
                    ],
                  })
                  setNewTestimonial({ quote: '', author: '', role: '' })
                  notify('Testimonial added')
                }}
                className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-dashed border-[var(--border-strong)] p-4 sm:grid-cols-2"
              >
                <div className="sm:col-span-2">
                  <FieldLabel>Client Quote *</FieldLabel>
                  <TextInput
                    value={newTestimonial.quote}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, quote: e.target.value })
                    }
                    placeholder="What the client said..."
                  />
                </div>
                <div>
                  <FieldLabel>Client Name *</FieldLabel>
                  <TextInput
                    value={newTestimonial.author}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, author: e.target.value })
                    }
                    placeholder="Client Name"
                  />
                </div>
                <div>
                  <FieldLabel>Role / Brand</FieldLabel>
                  <TextInput
                    value={newTestimonial.role}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, role: e.target.value })
                    }
                    placeholder="Brand / Company"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 text-xs font-bold tracking-[0.12em] text-[var(--accent-ink)] uppercase"
                  >
                    <Plus className="h-4 w-4" />
                    <span>ADD TESTIMONIAL</span>
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {/* TAB 5: SECURITY & BACKUP */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-2 font-display text-lg font-semibold">Admin PIN Protection</h2>
              <p className="mb-5 text-xs text-[var(--muted)]">
                Set a PIN to protect this admin panel (leave blank to disable PIN lock).
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  updateRoot({ adminPin: newPin.trim() })
                  notify(newPin.trim() ? 'Admin PIN updated' : 'Admin PIN disabled')
                }}
                className="flex max-w-sm gap-2"
              >
                <TextInput
                  type="text"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="Enter new PIN (e.g. 1234)"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-xs font-bold tracking-[0.12em] text-[var(--accent-ink)] uppercase"
                >
                  <Save className="h-4 w-4" />
                  <span>SAVE PIN</span>
                </button>
              </form>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <h2 className="mb-2 font-display text-lg font-semibold">Backup, Import &amp; Reset</h2>
              <p className="mb-6 text-xs text-[var(--muted)]">
                Export your entire portfolio configuration as a JSON file to keep a backup or
                restore it anytime.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--pill-bg)] px-4 text-xs font-semibold tracking-[0.12em] uppercase hover:border-[var(--accent-text)]"
                >
                  <Download className="h-4 w-4" />
                  <span>EXPORT JSON BACKUP</span>
                </button>

                <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--pill-bg)] px-4 text-xs font-semibold tracking-[0.12em] uppercase hover:border-[var(--accent-text)]">
                  <Upload className="h-4 w-4" />
                  <span>IMPORT JSON</span>
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={handleImportJson}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    resetToDefaults()
                    notify('Portfolio reset to original defaults')
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold tracking-[0.12em] text-red-500 uppercase hover:bg-red-500/20"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>RESET ALL TO DEFAULTS</span>
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
