## 1. Desenho da Arquitetura
```mermaid
flowchart TD
    A["Usuario no navegador"] --> B["Aplicacao React com Vite"]
    B --> C["Camada de paginas"]
    C --> D["Componentes reutilizaveis"]
    D --> E["Animacoes GSAP e utilitarios de interface"]
    D --> F["Tailwind CSS e tokens visuais"]
```

## 2. Descricao da Tecnologia
- Frontend: React 18 + TypeScript + Vite
- Estilizacao: Tailwind CSS 3
- Animacao: GSAP com timelines para hero, reveals e transicoes de scroll
- Icones: lucide-react
- Gerenciamento de estado: zustand apenas se houver necessidade de estado global para navegacao ou interacao
- Estrategia de projeto: aplicacao frontend unica, sem backend, com foco em performance, impacto visual e componentizacao

## 3. Definicao de Rotas
| Rota | Finalidade |
|------|------------|
| / | Pagina principal do portifolio da ApexCode Solution |

## 4. Estrutura de Componentes
| Caminho Sugerido | Responsabilidade |
|------------------|------------------|
| `src/pages/Home.tsx` | Orquestra a pagina principal e a narrativa completa |
| `src/components/layout/SiteHeader.tsx` | Navegacao fixa e CTA superior |
| `src/components/sections/HeroSection.tsx` | Hero premium com identidade visual principal |
| `src/components/sections/TrustSection.tsx` | Numeros, selos e prova de credibilidade |
| `src/components/sections/ServicesSection.tsx` | Cards de servicos com microinteracoes |
| `src/components/sections/PortfolioSection.tsx` | Showcase de cases e mockups conceituais |
| `src/components/sections/ProcessSection.tsx` | Etapas do metodo de trabalho |
| `src/components/sections/TestimonialsSection.tsx` | Depoimentos e reforco de reputacao |
| `src/components/sections/ContactSection.tsx` | CTA final com chamada comercial |
| `src/components/layout/SiteFooter.tsx` | Rodape institucional |
| `src/hooks/useRevealAnimation.ts` | Hook reutilizavel para animacoes GSAP em scroll |
| `src/utils/content.ts` | Conteudo textual estruturado da marca |

## 5. Diretrizes de Implementacao
- Usar layout desktop-first com degradacao elegante para mobile.
- Criar tokens visuais via CSS variables para cores, sombras, blur e brilho.
- Centralizar a narrativa da marca em uma unica pagina com rolagem guiada.
- Aplicar GSAP em pontos de alto impacto: abertura do hero, entrada de secoes, cards e CTAs.
- Garantir acessibilidade sem sacrificar o refinamento visual: contraste suficiente, botoes claros e semantica HTML correta.
- Evitar dependencias desnecessarias; manter o projeto enxuto e focado.

## 6. Modelo de Dados
### 6.1 Fonte de Conteudo
- O conteudo sera estatico no frontend nesta primeira versao.
- Textos, metricas, servicos, depoimentos e projetos ficam em constantes tipadas para facilitar evolucao futura.

### 6.2 Estrutura Tipada
```ts
type ServiceItem = {
  title: string
  description: string
  highlight: string
}

type ProjectItem = {
  title: string
  category: string
  summary: string
  techStack: string[]
}

type TestimonialItem = {
  name: string
  role: string
  quote: string
}
```
