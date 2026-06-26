import { useState } from 'react'
import { ArrowUpRight, ExternalLink, Play, Volume2, VolumeX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { metrics } from '@/utils/content'
import apexLogo from '@/hooks/ChatGPT Image 18 de jun. de 2026, 22_49_10.png'

const heroVideoUrl =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'
const youtubeMusicId = '_IBmrnolHTw'
const youtubeMusicUrl = `https://www.youtube.com/embed/${youtubeMusicId}?autoplay=1&loop=1&playlist=${youtubeMusicId}&controls=1&mute=0&playsinline=1`
const youtubeWatchUrl = `https://www.youtube.com/watch?v=${youtubeMusicId}`

export default function HeroSection() {
  const [musicEnabled, setMusicEnabled] = useState(false)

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

      <div className="mx-auto max-w-[96rem]">
        <div className="relative z-10 w-full py-10 sm:py-14 lg:min-h-[calc(100vh-112px)] lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.7fr)] lg:items-center">
            <div className="max-w-[48rem] text-center lg:text-left">
              <Badge className="bg-white/10 text-[var(--color-accent-soft)]">ApexCode Solution</Badge>

              <h1 className="mx-auto mt-6 max-w-[14ch] font-display text-[2.8rem] leading-[0.92] tracking-[-0.05em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.24)] sm:text-[4rem] lg:mx-0 lg:text-[5.2rem]">
                Interfaces que valorizam a marca e sistemas que passam confianca real.
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/92 sm:text-lg lg:mx-0">
                Desenvolvemos sites institucionais, sistemas sob medida e experiencias digitais com
                acabamento premium, leitura clara e navegacao responsiva para desktop, tablet e
                celular.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <Badge variant="muted" className="bg-white/10 text-white/78">
                  React + Tailwind + GSAP
                </Badge>
                <Badge variant="muted" className="bg-white/10 text-white/78">
                  UI moderna para empresa
                </Badge>
              </div>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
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
              </div>

              <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <Button
                  type="button"
                  variant={musicEnabled ? 'ghost' : 'primary'}
                  size="lg"
                  className={musicEnabled ? 'liquid-glass border-white/15' : ''}
                  onClick={() => setMusicEnabled((current) => !current)}
                >
                  {musicEnabled ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  {musicEnabled ? 'Pausar trilha' : 'Tocar musica'}
                </Button>
                <Button asChild variant="ghost" size="lg" className="border-white/12">
                  <a href={youtubeWatchUrl} target="_blank" rel="noreferrer">
                    Abrir no YouTube
                    <ExternalLink size={16} />
                  </a>
                </Button>
              </div>

              <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-white/72 lg:mx-0">
                O YouTube bloqueia o som automatico em muitos navegadores. Clique em "Tocar musica"
                para iniciar a trilha da pagina.
              </p>

              {musicEnabled && (
                <div className="liquid-glass mx-auto mt-5 w-full max-w-md overflow-hidden rounded-[24px] border-white/15 lg:mx-0">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-left">
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--color-accent-soft)]">
                      Trilha da pagina
                    </p>
                    <a
                      href={youtubeWatchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-white/72 transition hover:text-white"
                    >
                      Abrir no YouTube
                    </a>
                  </div>
                  <iframe
                    title="Player da trilha ApexCode Solution"
                    src={youtubeMusicUrl}
                    allow="autoplay; encrypted-media"
                    className="block h-[110px] w-full"
                  />
                </div>
              )}
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute inset-0 m-auto h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(255,214,10,0.24),transparent_68%)] blur-3xl sm:h-[300px] sm:w-[300px]" />
              <img
                src={apexLogo}
                alt="Logo ApexCode Solution"
                className="relative z-10 w-full max-w-[220px] object-contain drop-shadow-[0_24px_60px_rgba(244,196,0,0.3)] sm:max-w-[280px] lg:max-w-[320px]"
              />
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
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
          </div>
        </div>
      </div>
    </section>
  )
}
