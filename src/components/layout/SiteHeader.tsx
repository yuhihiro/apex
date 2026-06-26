import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { navigationItems } from '@/utils/content'
import apexLogo from '@/hooks/ChatGPT Image 18 de jun. de 2026, 22_49_10.png'

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/12 bg-[rgba(15,24,37,0.72)] backdrop-blur-2xl"
      data-reveal
    >
      <div className="mx-auto max-w-[96rem] px-4 py-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between gap-4">
          <a className="flex min-w-0 items-center gap-3" href="#inicio">
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(255,214,10,0.22)] bg-[linear-gradient(180deg,rgba(255,214,10,0.14),rgba(255,214,10,0.05))] shadow-[0_14px_40px_rgba(244,196,0,0.14)] sm:h-16 sm:w-16">
              <img
                src={apexLogo}
                alt="Logo ApexCode Solution"
                className="h-full w-full object-cover drop-shadow-[0_8px_24px_rgba(244,196,0,0.18)]"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-[1.15rem] font-semibold tracking-[0.01em] text-white sm:text-[1.3rem]">
                ApexCode
              </p>
              <p className="text-[10px] uppercase tracking-[0.34em] text-[var(--color-accent-soft)] sm:text-[11px]">
                Solution
              </p>
            </div>
          </a>

          <motion.nav
            className="hidden items-center gap-7 md:flex"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {navigationItems.map((item, index) => (
              <a
                key={item}
                className={`relative pb-1 text-[0.95rem] transition ${
                  index === 0
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[var(--color-accent)] after:content-[""]'
                    : 'text-white/72 hover:text-white'
                }`}
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </motion.nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="secondary" className="hidden border-white/12 bg-white/5 lg:inline-flex">
              <a href="#contato">
                Falar com a Apex
                <ArrowUpRight size={16} />
              </a>
            </Button>

            <button
              type="button"
              aria-label="Abrir menu"
              className="liquid-glass inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--color-accent)] md:hidden"
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="liquid-glass mt-4 grid gap-3 rounded-[28px] p-4 md:hidden">
            {navigationItems.map((item) => (
              <a
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/84 transition hover:bg-white/10"
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <Button asChild className="mt-2 justify-center">
              <a href="#contato">
                Falar com a Apex
                <ArrowUpRight size={16} />
              </a>
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
