import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { projects, services } from '@/utils/content'

export default function ExperienceSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-20 xl:px-10">
      <div className="mx-auto max-w-[96rem] space-y-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="space-y-4" data-reveal>
            <p
              id="servicos"
              className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--color-accent)]"
            >
              O que a ApexCode entrega
            </p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.1rem]">
              Solucoes digitais com visual premium e estrutura pronta para operacao real.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4" data-reveal>
            <p className="text-base font-medium leading-8 text-white/78 sm:text-lg">
              Design, organizacao de interface e implementacao tecnica trabalham juntos para a sua
              empresa parecer mais forte e profissional.
            </p>
            <p className="text-sm leading-8 text-white/56 sm:text-base">
              O foco nao e apenas beleza. O projeto precisa apresentar melhor a marca, facilitar a
              leitura do conteudo e tornar a experiencia mais clara em desktop, tablet e celular.
            </p>
          </div>
        </div>

        <Tabs defaultValue={services[0].title} className="space-y-0" data-reveal>
          <TabsList>
            {services.map((service) => (
              <TabsTrigger key={service.title} value={service.title}>
                {service.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service, index) => (
            <TabsContent key={service.title} value={service.title}>
              <Card className="overflow-hidden border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                <CardContent className="grid gap-6 p-6 lg:grid-cols-[88px_1fr_auto] lg:items-center lg:px-8">
                  <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-accent-soft)] sm:text-4xl">
                    {String(index + 1).padStart(2, '0')}
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[2rem]">
                      {service.title}
                    </h3>
                    <p className="max-w-3xl text-sm leading-8 text-white/62 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <Badge variant="glow" className="justify-center border-white/10 bg-white/5 text-[11px] text-[var(--color-accent-soft)] lg:justify-start">
                    {service.highlight}
                    <ArrowUpRight size={14} />
                  </Badge>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]" id="portfolio">
          <Card className="panel-card relative overflow-hidden" data-reveal>
            <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(244,196,0,0.12),transparent_62%)]" />
            <CardContent className="relative grid gap-8 px-6 py-7 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:px-10 lg:py-10">
              <div className="space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
                  Projeto em destaque
                </p>
                <h3 className="max-w-sm text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-[3.2rem]">
                  {projects[0].title}
                </h3>
                <p className="max-w-xl text-sm leading-8 text-white/68 sm:text-base">
                  {projects[0].summary}
                </p>
                <Button asChild>
                  <a href="https://www.sestranpatrocinio.com.br/" target="_blank" rel="noreferrer">
                    Ver trabalho publicado
                    <ArrowUpRight size={16} />
                  </a>
                </Button>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-black/20 p-6">
                <div className="grid gap-3 sm:grid-cols-3">
                  {projects[0].techStack.map((item) => (
                    <Badge key={item} variant="muted" className="justify-center rounded-full px-4 py-3">
                      {item}
                    </Badge>
                  ))}
                </div>
                <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-white/44">
                  {projects[0].category}
                </p>
                <p className="mt-4 max-w-lg text-sm leading-8 text-white/62">
                  Estrutura visual clara, destaque para a informacao principal e uma navegacao
                  preparada para acesso rapido em desktop e celular.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-5">
            {projects.slice(1).map((project) => (
              <Card key={project.title} className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))]" data-reveal>
                <CardContent className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                    {project.category}
                  </p>
                  <h3 className="mt-4 text-[1.85rem] font-semibold tracking-[-0.03em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-white/62">{project.summary}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.map((item) => (
                      <Badge key={item} variant="muted">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
