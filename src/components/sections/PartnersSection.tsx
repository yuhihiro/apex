import { motion } from 'framer-motion'
import brasaoPatrocinio from '@/hooks/BRASAO.png'
import { ArrowUpRight, Landmark, ShieldCheck, Stethoscope } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { partnerCases } from '@/utils/content'

export default function PartnersSection() {
  const prefeitura = partnerCases[0]
  const secondaryPartners = partnerCases.slice(1)

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-20 xl:px-10">
      <div className="mx-auto max-w-[96rem] space-y-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-5" data-reveal>
            <Badge
              id="parceiros"
              className="text-xs text-[var(--color-accent)]"
            >
              Nossos parceiros
            </Badge>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.1rem]">
              Credibilidade visual para projetos institucionais e operacionais.
            </h2>

            <p className="max-w-xl text-sm leading-8 text-white/72 sm:text-base">
              Atuamos em contextos que exigem clareza de informacao, organizacao digital e
              apresentacao consistente. O visual precisa ser moderno, mas a leitura e a confianca
              precisam vir primeiro.
            </p>
          </div>

          <Card
            className="overflow-hidden rounded-[36px] border-[rgba(255,214,10,0.16)] bg-[linear-gradient(135deg,rgba(255,214,10,0.12),rgba(255,255,255,0.07)_46%,rgba(255,255,255,0.04))] sm:p-1"
            data-reveal
          >
            <CardContent className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[220px_1fr] lg:items-center">
              <div className="relative flex items-center justify-center rounded-[30px] border border-[rgba(255,214,10,0.12)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,248,248,0.92))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.24)]">
                <div className="absolute inset-x-6 bottom-3 h-6 rounded-full bg-[radial-gradient(circle,rgba(244,196,0,0.25),transparent_72%)] blur-xl" />
                <img
                  src={brasaoPatrocinio}
                  alt="Brasao da Prefeitura Municipal de Patrocinio"
                  className="relative z-10 max-h-52 w-full object-contain"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge>
                    <Landmark size={12} />
                    {prefeitura.label}
                  </Badge>
                  <Badge variant="muted">
                    Prefeitura Municipal de Patrocinio
                  </Badge>
                </div>

                <h3 className="max-w-2xl text-3xl font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-4xl">
                  {prefeitura.name}
                </h3>
                <p className="max-w-2xl text-sm leading-8 text-white/72 sm:text-base">
                  {prefeitura.description}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {secondaryPartners.map((partner) => (
            <motion.article
              key={partner.name}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              data-reveal
            >
              <Card className="h-full border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))]">
                <CardContent className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <Badge>
                      {partner.name === 'SEMDES' ? <ShieldCheck size={12} /> : <Stethoscope size={12} />}
                      {partner.label}
                    </Badge>

                    {partner.link && partner.cta && (
                      <Button asChild variant="ghost" size="sm">
                        <a href={partner.link} target="_blank" rel="noreferrer">
                          {partner.cta}
                          <ArrowUpRight size={14} />
                        </a>
                      </Button>
                    )}
                  </div>

                  <div>
                    <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white">{partner.name}</h3>
                    <p className="mt-4 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
                      {partner.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
