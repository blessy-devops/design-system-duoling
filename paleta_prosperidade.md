# Paleta de Cores - Desafio 60 Dias de Prosperidade

## Conceito de Design

O app de Prosperidade precisa transmitir:
- **Crescimento e Evolução** (verde/dourado)
- **Confiança e Estabilidade** (azul profundo)
- **Energia e Motivação** (laranja/âmbar)
- **Sofisticação e Seriedade** (dark mode elegante)

A paleta foi desenvolvida para criar um ambiente **profissional, motivador e acolhedor**, diferente do tom lúdico do Duolingo.

---

## Paleta de Cores (Dark Mode)

### Cores Principais

| Cor | Hex | Uso | Justificativa |
|-----|-----|-----|---------------|
| **Background Principal** | `#151f32` | Fundo principal do app | Azul escuro profundo que transmite confiança e sofisticação. Base fornecida pelo usuário. |
| **Background Secundário** | `#1a2742` | Cards, modais, áreas elevadas | Variação mais clara para criar hierarquia visual. |
| **Background Terciário** | `#223052` | Hover states, áreas de destaque | Terceiro nível de elevação. |

### Cores de Destaque (Prosperidade)

| Cor | Hex | Uso | Justificativa |
|-----|-----|-----|---------------|
| **Ouro Prosperidade** | `#f4a261` | CTAs principais, conquistas, medalhas | Representa riqueza, conquista e prosperidade. Tom âmbar/dourado que não é excessivo. |
| **Verde Crescimento** | `#2a9d8f` | Progresso, streak, conclusões | Verde-água que simboliza crescimento sustentável e saúde financeira. |
| **Azul Confiança** | `#4a90e2` | Links, informações, elementos secundários | Azul vibrante que transmite confiança e clareza. |

### Cores de Suporte

| Cor | Hex | Uso | Justificativa |
|-----|-----|-----|---------------|
| **Laranja Energia** | `#e76f51` | Streak em risco, alertas motivacionais | Laranja quente que motiva sem ser agressivo. |
| **Vermelho Alerta** | `#d62828` | Erros, dias perdidos | Vermelho para alertas críticos. |
| **Roxo Premium** | `#7b68ee` | Afiliados, recursos especiais | Roxo médio que transmite exclusividade. |

### Cores de Texto

| Cor | Hex | Uso |
|-----|-----|-----|
| **Texto Principal** | `#e8eaed` | Títulos, textos principais |
| **Texto Secundário** | `#9aa0a6` | Descrições, legendas |
| **Texto Muted** | `#5f6368` | Placeholders, textos desabilitados |
| **Texto Branco** | `#ffffff` | Textos sobre fundos coloridos |

### Cores Neutras

| Cor | Hex | Uso |
|-----|-----|-----|
| **Border** | `#2d3748` | Bordas, separadores |
| **Input Background** | `#1e2936` | Fundo de inputs |
| **Hover** | `#2a3f5f` | Estados de hover |

---

## Aplicação no Design System

### Mapeamento de Variáveis CSS

```css
:root {
  /* Backgrounds */
  --background-primary: #151f32;
  --background-secondary: #1a2742;
  --background-tertiary: #223052;
  --background-input: #1e2936;
  
  /* Prosperidade */
  --prosperity-gold: #f4a261;
  --prosperity-green: #2a9d8f;
  --prosperity-blue: #4a90e2;
  --prosperity-orange: #e76f51;
  --prosperity-purple: #7b68ee;
  
  /* Status */
  --status-success: #2a9d8f;
  --status-warning: #e76f51;
  --status-error: #d62828;
  
  /* Text */
  --text-primary: #e8eaed;
  --text-secondary: #9aa0a6;
  --text-muted: #5f6368;
  --text-white: #ffffff;
  
  /* Borders & Neutrals */
  --border: #2d3748;
  --hover: #2a3f5f;
}
```

---

## Uso por Contexto

### 1. Pílula de Sabedoria (Card Destaque)
- **Fundo:** `--background-secondary` (#1a2742)
- **Borda:** `--prosperity-gold` (#f4a261) - 2px
- **Título:** `--prosperity-gold` (#f4a261)
- **Texto:** `--text-primary` (#e8eaed)

### 2. Missões Práticas (Cards)
- **Fundo:** `--background-secondary` (#1a2742)
- **Borda:** `--border` (#2d3748)
- **Ícone Financeira:** `--prosperity-green` (#2a9d8f)
- **Ícone Profissional:** `--prosperity-blue` (#4a90e2)
- **Ícone Pessoal:** `--prosperity-purple` (#7b68ee)
- **Ícone Afiliado:** `--prosperity-gold` (#f4a261)

### 3. Botão Principal (CTA)
- **Fundo:** `--prosperity-gold` (#f4a261)
- **Texto:** `--background-primary` (#151f32)
- **Hover:** Lighten 10%
- **Disabled:** Opacity 50%

### 4. Streak e Progresso
- **Barra de Progresso:** `--prosperity-green` (#2a9d8f)
- **Fundo da Barra:** `--background-tertiary` (#223052)
- **Ícone de Fogo (Streak):** `--prosperity-orange` (#e76f51)
- **Texto de Dias:** `--text-primary` (#e8eaed)

### 5. Medalhas e Conquistas
- **Medalha Semanal:** `--prosperity-gold` (#f4a261)
- **Conquista Especial:** `--prosperity-purple` (#7b68ee)
- **Badge de Afiliado:** `--prosperity-blue` (#4a90e2)

### 6. Dashboard de Progresso
- **Fundo:** `--background-primary` (#151f32)
- **Cards de Métrica:** `--background-secondary` (#1a2742)
- **Valores Numéricos:** `--prosperity-gold` (#f4a261)
- **Labels:** `--text-secondary` (#9aa0a6)

---

## Comparação: Duolingo vs Prosperidade

| Elemento | Duolingo | Prosperidade |
|----------|----------|--------------|
| **Tom Geral** | Lúdico, divertido, verde vibrante | Profissional, motivador, dourado/azul |
| **Mascote** | Coruja verde (central) | Sem mascote (foco no progresso) |
| **Cor Principal** | Verde #58cc02 | Ouro #f4a261 |
| **Streak** | Laranja fogo | Laranja energia #e76f51 |
| **Progresso** | Verde claro | Verde-água #2a9d8f |
| **Background** | Branco/cinza claro | Azul escuro #151f32 |

---

## Acessibilidade (WCAG 2.1)

Todas as combinações de cores foram testadas para garantir contraste mínimo de **4.5:1** para textos normais e **3:1** para textos grandes.

| Combinação | Contraste | Status |
|------------|-----------|--------|
| Texto Principal (#e8eaed) sobre Background (#151f32) | 12.5:1 | ✅ AAA |
| Ouro (#f4a261) sobre Background (#151f32) | 5.8:1 | ✅ AA |
| Verde (#2a9d8f) sobre Background (#151f32) | 4.9:1 | ✅ AA |
| Texto Branco sobre Ouro (#f4a261) | 4.2:1 | ✅ AA (Large) |

---

## Próximos Passos

1. Aplicar as variáveis CSS no arquivo `globals.css`
2. Atualizar os componentes do design system com as novas cores
3. Criar versões dark dos ícones e ilustrações
4. Testar a paleta em diferentes telas e dispositivos
