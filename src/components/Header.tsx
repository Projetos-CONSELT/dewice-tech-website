import React, { useState, useEffect, useCallback, useRef } from 'react'
import { DEFAULT_WHATSAPP_URL, LINKEDIN_URL } from '../config'

interface NavItem {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Case de Sucesso', href: '#case-de-sucesso' },
  { label: 'Contato', href: '#contato' },
]

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const isProgrammaticScroll = useRef(false)
  const scrollReleaseTimer = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleScrollEnd = () => {
      isProgrammaticScroll.current = false
      if (scrollReleaseTimer.current !== null) {
        window.clearTimeout(scrollReleaseTimer.current)
        scrollReleaseTimer.current = null
      }
    }

    window.addEventListener('scrollend', handleScrollEnd)
    return () => {
      window.removeEventListener('scrollend', handleScrollEnd)
      if (scrollReleaseTimer.current !== null) {
        window.clearTimeout(scrollReleaseTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return

        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visibleSection) setActiveSection(`#${visibleSection.target.id}`)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = useCallback(
    (href: string) => {
      setIsMobileMenuOpen(false)
      setActiveSection(href)
      isProgrammaticScroll.current = true
      if (scrollReleaseTimer.current !== null) {
        window.clearTimeout(scrollReleaseTimer.current)
      }
      scrollReleaseTimer.current = window.setTimeout(() => {
        isProgrammaticScroll.current = false
        scrollReleaseTimer.current = null
      }, 2000)

      const performScroll = () => {
        if (href === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }

        const target = document.querySelector(href)
        if (target) {
          const header = document.querySelector('header')
          const headerHeight = header?.getBoundingClientRect().height ?? 80
          const targetPosition =
            target.getBoundingClientRect().top + window.scrollY - headerHeight - 12
          window.scrollTo({ top: targetPosition, behavior: 'smooth' })
        }
      }

      if (isMobileMenuOpen) {
        requestAnimationFrame(() => requestAnimationFrame(performScroll))
      } else {
        performScroll()
      }
    },
    [isMobileMenuOpen]
  )

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 border-b border-slate-200 font-sans transition-all duration-300 ${
        isScrolled ? 'is-scrolled py-3' : 'py-3 sm:py-4'
      }`}
    >
      <div className="site-header-inner mx-auto w-full px-4 sm:px-6 lg:px-4">
        <div className="relative flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
          {/* 1. Logotipo à esquerda */}
          <div className="absolute left-[47%] flex -translate-x-1/2 items-center justify-start md:static md:translate-x-[8.5rem]">
            <button
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-3 transition-transform duration-300 hover:scale-105 active:scale-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A00000] rounded-lg text-left"
              aria-label="Dewice Tech - Voltar ao início"
            >
              <img
                src="/logo-dewice-transparente.png"
                alt="Dewice Tech Automação Industrial"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </button>
          </div>

          {/* 2. Menu de navegação central (desktop) */}
          <nav
            aria-label="Menu principal"
            className="hidden md:flex items-center gap-5 lg:gap-8 justify-self-center"
          >
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={activeSection === item.href ? 'location' : undefined}
                className={`relative cursor-pointer py-1 text-[13px] font-bold uppercase tracking-wider transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-[#A00000] after:transition-transform after:duration-300 ${
                  activeSection === item.href
                    ? 'text-[#001A5C] after:scale-x-100'
                    : 'text-[#001A5C] after:scale-x-0 hover:text-[#001A5C] hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* 3. Ações / Redes Sociais e Contato à direita (desktop) */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5 justify-self-end">
            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Dewice Tech"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4 fill-current text-[#0A66C2]" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fale conosco via WhatsApp"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4 fill-current text-[#25D366]" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>

          {/* 4. Botão Hamburguer (mobile) */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-lg bg-white text-[#25D366] flex items-center justify-center shadow-md active:scale-95"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg bg-[#001A5C]/5 border border-[#001A5C]/20 text-[#001A5C] hover:text-[#001A5C] hover:bg-[#001A5C]/10 focus:outline-none focus:ring-2 focus:ring-[#A00000]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 5. Menu Mobile Drawer / Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-4 pb-6 border-t border-[#A00000]/30 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav aria-label="Menu principal" className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={activeSection === item.href ? 'location' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-bold uppercase tracking-wider transition-all ${
                    activeSection === item.href
                      ? 'bg-[#001A5C]/10 text-[#001A5C]'
                      : 'text-[#001A5C] hover:bg-[#001A5C]/10 hover:text-[#001A5C]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col gap-3">
              <div className="flex items-center gap-3 px-1">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn da Dewice Tech"
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0A66C2] hover:bg-slate-100 transition-all"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>

                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#25D366] shadow-sm hover:bg-slate-100 transition-all"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
