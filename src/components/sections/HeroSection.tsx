import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Play, Volume2, VolumeX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { metrics } from '@/utils/content'
import apexLogo from '@/hooks/ChatGPT Image 18 de jun. de 2026, 22_49_10.png'

const heroVideoUrl =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'
const youtubeMusicId = '_IBmrnolHTw'
const youtubeMusicUrl = `https://www.youtube.com/embed/${youtubeMusicId}?autoplay=1&loop=1&playlist=${youtubeMusicId}&controls=0&mute=0&playsinline=1`
const youtubeWatchUrl = `https://www.youtube.com/watch?v=${youtubeMusicId}`

export default function HeroSection() {
  const [musicEnabled, setMusicEnabled] = useState(true)

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden px-4 pb-16 pt-6 sm:px-6 lg:min-h-[calc(100vh-88px)] lg:px-8 lg:pb-24 xl:px-10"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(12,20,34,0.42),rgba(12,20,34,0.18)_28%,rgba(10,18,30,0.28)_60%,rgba(10,16,26,0.42)_100%)]" />
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover brightness-[0.76] saturate-[1.08]"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={heroVideoUrl} type="video/mp4" />
      </video>

      {musicEnabled && (
        <iframe
          key="youtube-music"
          title="Trilha da pagina ApexCode Solution"
          src={youtubeMusicUrl}
          allow="autoplay; encrypted-media"
          className="absolute left-0 top-0 h-0 w-0 opacity-0 pointer-events-none"
        />
      )}

      <div className="mx-auto flex min-h-[calc(100vh-112px)] max-w-[96rem] items-center justify-center">
        <div className="relative z-10 w-full py-16 text-center sm:py-20 lg:py-24">
          <motion.div
            className="mx-auto w-fit max-w-full"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <img
              src={apexLogo}
              alt="Logo ApexCode Solution"
              className="mx-auto w-full max-w-[180px] object-contain drop-shadow-[0_24px_60px_rgba(244,196,0,0.28)] sm:max-w-[220px]"
            />
          </motion.div>

          <motion.p
            className="mt-8 text-[11px] uppercase tracking-[0.38em] text-[var(--color-accent-soft)] sm:text-sm"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          >
            ApexCode Solution
          </motion.p>

          <motion.h1
            className="mx-auto mt-6 max-w-[15ch] font-display text-[3.2rem] leading-[0.92] tracking-[-0.05em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:text-[4.8rem] lg:text-[6.25rem]"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            Interfaces que valorizam a marca e sistemas que passam confianca real.
          </motion.h1>

          <motion.p
            className="mx-auto mt-7 max-w-3xl text-base leading-8 text-white/92 sm:text-lg"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            Desenvolvemos sites institucionais, sistemas sob medida e experiencias digitais com
            acabamento premium, leitura clara e navegacao responsiva para desktop, tablet e
            celular.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          >
            <Badge className="bg-white/10 text-[var(--color-accent-soft)]">Shadcn UI style</Badge>
            <Badge variant="muted" className="bg-white/10 text-white/78">
              React + Tailwind + GSAP
            </Badge>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          >
            <Button asChild size="lg">
              <a href="#contato">
                Solicitar projeto
                <ArrowUpRight size={16} />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="liquid-glass border-white/15">
              <a href="#portfolio">
                Ver projetos
                <Play size={16} />
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="liquid-glass border-white/15"
              onClick={() => setMusicEnabled((current) => !current)}
            >
              {musicEnabled ? <VolumeX size={16} /> : <Volume2 size={16} />}
              {musicEnabled ? 'Pausar trilha' : 'Ativar trilha'}
            </Button>
            <Button asChild variant="ghost" size="lg" className="border-white/12">
              <a href={youtubeWatchUrl} target="_blank" rel="noreferrer">
                Abrir no YouTube
                <ExternalLink size={16} />
              </a>
            </Button>
          </motion.div>

          <motion.p
            className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-white/72"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          >
            A trilha tenta iniciar automaticamente via YouTube, mas alguns navegadores podem exigir
            um clique em "Ativar trilha".
          </motion.p>

          <motion.div
            className="mt-12 grid gap-4 sm:grid-cols-3"
            data-hero-item
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          >
            {metrics.map((metric) => (
              <Card
                key={metric.value}
                className="liquid-glass rounded-[28px] border-white/15 bg-white/[0.05]"
              >
                <CardContent className="p-5 text-left sm:p-6">
                  <p className="font-display text-4xl text-white sm:text-5xl">{metric.value}</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">{metric.label}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
