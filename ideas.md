# Brainstorm de Design - Portfólio Gustavo Pavanelli

## Contexto
Portfólio profissional para Analista de Infraestrutura de TI com Pós-graduação em Análise de Dados. Deve comunicar sofisticação, competência técnica e modernidade, sem poluição visual.

---

## Resposta 1: Minimalismo Corporativo Moderno (Probabilidade: 0.08)

### Design Movement
**Bauhaus Digital** - Funcionalismo puro com hierarquia clara e uso estratégico de espaço em branco.

### Core Principles
- Clareza absoluta: cada elemento tem propósito comunicativo
- Tipografia como protagonista: hierarquia visual através de tamanhos e pesos
- Espaço negativo generoso: respira e permite foco
- Monocromia com acentos: base neutra com cor estratégica para CTAs

### Color Philosophy
- **Paleta Base**: Preto (#1a1a1a), Cinza claro (#f5f5f5), Branco puro (#ffffff)
- **Acentos**: Azul profundo (#0052cc) para links e CTAs - transmite confiança e profissionalismo técnico
- **Raciocínio**: Reduz ruído visual, permite que o conteúdo técnico seja o foco principal

### Layout Paradigm
- Estrutura assimétrica com coluna principal (70%) + sidebar (30%)
- Seções separadas por espaço vertical generoso (gap: 6rem)
- Grid de 12 colunas com alinhamento à esquerda (não centrado)
- Cards com borders sutis, sem sombras pesadas

### Signature Elements
1. **Linhas horizontais delgadas** como divisores entre seções
2. **Badges tipográficas** (texto em caps pequeno) para categorizar skills
3. **Ícones geométricos minimalistas** em SVG (não preenchidos, apenas stroke)

### Interaction Philosophy
- Transições suaves (300ms) em hover
- Mudança de cor de texto em links (não fundo)
- Efeito de underline animado em CTAs
- Sem animações de entrada - carregamento direto

### Animation
- Fade-in suave ao scroll (opacity 0 → 1, 600ms)
- Hover em links: cor muda + underline expande (200ms)
- Hover em cards: border color muda + texto muda de cor

### Typography System
- **Display**: Playfair Display (serif, 700) - títulos principais
- **Headings**: Inter (sans-serif, 600) - subtítulos
- **Body**: Inter (sans-serif, 400) - texto corrido
- **Mono**: JetBrains Mono - código e tecnologias

---

## Resposta 2: Tech-Forward com Gradientes Subtis (Probabilidade: 0.07)

### Design Movement
**Glassmorphism Técnico** - Modernidade digital com transparências, gradientes suaves e profundidade.

### Core Principles
- Camadas visuais: fundo, cards com blur, conteúdo
- Gradientes direcionais (não radiais) para movimento visual
- Micro-interações que revelam informações
- Contraste inteligente: cores quentes (dados) vs frias (infraestrutura)

### Color Philosophy
- **Base**: Gradiente de fundo: azul escuro (#0f172a) → roxo escuro (#1e1b4b)
- **Acentos Quentes**: Laranja (#f97316) para projetos de dados
- **Acentos Frios**: Ciano (#06b6d4) para infraestrutura
- **Raciocínio**: Representa a dualidade do perfil (infra + dados) através da cor

### Layout Paradigm
- Hero section full-width com gradiente animado
- Cards em grid 2x2 para projetos (responsivo)
- Seção de skills com cards flutuantes (hover lift effect)
- Barra lateral com navegação fixa (sticky)

### Signature Elements
1. **Gradientes animados** que mudam de cor ao scroll
2. **Cards com backdrop-filter (blur)** - glassmorphism
3. **Ícones com gradientes** (não monocromáticos)

### Interaction Philosophy
- Hover lift: transform translateY(-8px)
- Cards revelam mais info ao hover (expand)
- Scroll parallax em hero section
- Animações de entrada: scale + fade

### Animation
- Entrada de cards: scale(0.8) → scale(1) + opacity
- Hover em skills: cor muda + ícone rotaciona 360°
- Scroll: parallax em hero (velocidade diferente)

### Typography System
- **Display**: Space Mono (mono, 700) - títulos (tech feel)
- **Headings**: Poppins (sans-serif, 600) - subtítulos
- **Body**: Poppins (sans-serif, 400) - texto corrido
- **Code**: Fira Code - snippets técnicos

---

## Resposta 3: Elegância Profunda com Tipografia Bold (Probabilidade: 0.06)

### Design Movement
**Modernismo Tipográfico** - Foco em tipografia expressiva, layouts assimétricos e uso de espaço dramático.

### Core Principles
- Tipografia como imagem: fontes grandes e ousadas
- Assimetria controlada: quebra a monotonia sem caos
- Profundidade através de sobreposição e z-index
- Paleta restrita: máximo 3 cores + preto/branco

### Color Philosophy
- **Primária**: Verde floresta (#1b4332) - crescimento, estabilidade
- **Secundária**: Bege quente (#f4e4c1) - sofisticação
- **Acentos**: Dourado (#d4a574) - destaque em CTAs
- **Raciocínio**: Verde transmite confiança em infraestrutura, bege/dourado traz elegância

### Layout Paradigm
- Títulos ocupam 50% da largura em tamanho grande
- Imagens/conteúdo em coluna adjacente
- Seções alternadas: texto esquerda → imagem direita
- Uso de overlays de cor semi-transparentes

### Signature Elements
1. **Tipografia em tamanhos extremos** (até 72px)
2. **Blocos de cor sólida** como backgrounds de seções
3. **Linhas diagonais** como separadores (clip-path)

### Interaction Philosophy
- Hover revela informações adicionais (fade-in)
- Cliques em skills mostram detalhes em modal
- Transições suaves mas perceptíveis (400ms)
- Sem animações de entrada - design estático elegante

### Animation
- Hover em CTAs: fundo muda cor + texto muda cor
- Hover em projetos: imagem zoom (1.05x)
- Scroll: fade-in de seções (opacity)

### Typography System
- **Display**: Cormorant Garamond (serif, 700) - títulos (elegância)
- **Headings**: Montserrat (sans-serif, 600) - subtítulos
- **Body**: Lato (sans-serif, 400) - texto corrido
- **Accent**: Playfair Display (serif, 400) - destaques

---

## Decisão Final

**Escolhido: Minimalismo Corporativo Moderno**

Esta abordagem é a mais apropriada porque:
1. **Clareza profissional**: Comunica competência sem ruído
2. **Foco no conteúdo**: Deixa o trabalho técnico em destaque
3. **Escalabilidade**: Funciona bem quando novos projetos forem adicionados
4. **Acessibilidade**: Alto contraste, tipografia clara
5. **Modernidade sem excesso**: Atende ao requisito de "sofisticado mas simples"

### Implementação
- Tipografia: Playfair Display (títulos) + Inter (corpo)
- Cores: Preto, cinza, branco + azul profundo (#0052cc)
- Layout: Assimétrico com coluna principal + sidebar
- Animações: Transições suaves, sem distração
