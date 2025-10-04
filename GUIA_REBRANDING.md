# Guia de Rebranding: Duolingo → Prosperidade

Este documento fornece um passo a passo completo para aplicar o rebranding do design system do Duolingo para o app **Desafio 60 Dias de Prosperidade**.

---

## 1. Substituir Arquivo de Estilos Globais

### Passo 1.1: Backup do arquivo original
```bash
cd "Create Design System/src/styles"
mv globals.css globals-duolingo-backup.css
```

### Passo 1.2: Aplicar novo arquivo
```bash
mv globals-prosperidade.css globals.css
```

**Resultado:** O app agora usa a paleta de cores de Prosperidade em dark mode.

---

## 2. Atualizar Componentes Principais

### 2.1. Button Component

**Arquivo:** `src/components/design-system/Button.tsx`

**Mudanças:**
- Botão primário agora usa `--prosperity-gold` (#f4a261)
- Botão secundário usa `--prosperity-green` (#2a9d8f)
- Ajustar hover states para dark mode

**Antes:**
```tsx
const variantStyles = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600',
  // ...
}
```

**Depois:**
```tsx
const variantStyles = {
  primary: 'bg-prosperity-gold text-[#151f32] hover:opacity-90 font-bold',
  secondary: 'bg-prosperity-green text-white hover:opacity-90',
  outline: 'border-2 border-prosperity-gold text-prosperity-gold hover:bg-prosperity-gold hover:text-[#151f32]',
  // ...
}
```

### 2.2. ProgressBar Component

**Arquivo:** `src/components/design-system/ProgressBar.tsx`

**Mudanças:**
- Barra de progresso usa `--prosperity-green`
- Fundo usa `--background-tertiary`

**Depois:**
```tsx
<div className="w-full bg-[#223052] rounded-full h-3 overflow-hidden">
  <div 
    className="bg-prosperity-green h-full transition-all duration-300 ease-out"
    style={{ width: `${progress}%` }}
  />
</div>
```

### 2.3. MetricCard Component

**Arquivo:** `src/components/design-system/MetricCard.tsx`

**Mudanças:**
- Background usa `--background-secondary`
- Valores numéricos em `--prosperity-gold`
- Labels em `--text-secondary`

**Depois:**
```tsx
<div className="bg-[#1a2742] rounded-xl p-4 border border-[#2d3748]">
  <div className="flex items-center gap-3">
    <div className="text-prosperity-orange">{icon}</div>
    <div>
      <div className="text-2xl font-black text-prosperity-gold">{value}</div>
      <div className="text-sm text-[#9aa0a6]">{label}</div>
    </div>
  </div>
</div>
```

### 2.4. Badge Component

**Arquivo:** `src/components/design-system/Badge.tsx`

**Mudanças:**
- Medalhas usam cores de Prosperidade
- Adicionar variantes para afiliado, financeira, profissional, pessoal

**Depois:**
```tsx
const variantStyles = {
  default: 'bg-[#223052] text-[#e8eaed]',
  success: 'bg-prosperity-green text-white',
  warning: 'bg-prosperity-orange text-white',
  gold: 'bg-prosperity-gold text-[#151f32]',
  purple: 'bg-prosperity-purple text-white',
  // Novos para Prosperidade
  financeira: 'bg-prosperity-green text-white',
  profissional: 'bg-prosperity-blue text-white',
  pessoal: 'bg-prosperity-purple text-white',
  afiliado: 'bg-prosperity-gold text-[#151f32]',
}
```

---

## 3. Criar Novos Componentes para Prosperidade

### 3.1. MissionCard Component

**Arquivo:** `src/components/design-system/MissionCard.tsx`

```tsx
import React from 'react';
import { Check } from 'lucide-react';

interface MissionCardProps {
  type: 'financeira' | 'profissional' | 'pessoal' | 'afiliado';
  title: string;
  description: string;
  completed?: boolean;
  onToggle?: () => void;
}

const typeConfig = {
  financeira: {
    color: 'prosperity-green',
    icon: '💰',
  },
  profissional: {
    color: 'prosperity-blue',
    icon: '💼',
  },
  pessoal: {
    color: 'prosperity-purple',
    icon: '🌟',
  },
  afiliado: {
    color: 'prosperity-gold',
    icon: '🤝',
  },
};

export const MissionCard: React.FC<MissionCardProps> = ({
  type,
  title,
  description,
  completed = false,
  onToggle,
}) => {
  const config = typeConfig[type];
  
  return (
    <div 
      className={`bg-[#1a2742] rounded-xl p-4 border-2 transition-all cursor-pointer ${
        completed 
          ? `border-${config.color} opacity-75` 
          : 'border-[#2d3748] hover:border-[#2a3f5f]'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <div className={`text-2xl flex-shrink-0 ${completed ? 'grayscale' : ''}`}>
          {config.icon}
        </div>
        
        <div className="flex-1">
          <h4 className={`font-bold mb-1 ${completed ? 'line-through text-[#9aa0a6]' : 'text-[#e8eaed]'}`}>
            {title}
          </h4>
          <p className="text-sm text-[#9aa0a6] leading-relaxed">
            {description}
          </p>
        </div>
        
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
          completed 
            ? `bg-${config.color} border-${config.color}` 
            : 'border-[#2d3748]'
        }`}>
          {completed && <Check className="w-4 h-4 text-white" />}
        </div>
      </div>
    </div>
  );
};
```

### 3.2. WisdomCard Component (Pílula de Sabedoria)

**Arquivo:** `src/components/design-system/WisdomCard.tsx`

```tsx
import React from 'react';
import { Sparkles } from 'lucide-react';

interface WisdomCardProps {
  titulo: string;
  texto: string;
  reflexao: string;
  acao: string;
  completed?: boolean;
  onToggle?: () => void;
}

export const WisdomCard: React.FC<WisdomCardProps> = ({
  titulo,
  texto,
  reflexao,
  acao,
  completed = false,
  onToggle,
}) => {
  return (
    <div 
      className={`bg-[#1a2742] rounded-xl p-5 border-2 border-prosperity-gold transition-all cursor-pointer ${
        completed ? 'opacity-75' : ''
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-prosperity-gold rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-[#151f32]" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold text-prosperity-gold uppercase tracking-wide mb-1">
            Pílula de Sabedoria
          </div>
          <h3 className="text-lg font-black text-prosperity-gold">
            {titulo}
          </h3>
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <p className="text-[#e8eaed] font-medium italic">
            "{texto}"
          </p>
        </div>
        
        <div className="bg-[#151f32] rounded-lg p-3">
          <p className="text-sm text-[#9aa0a6] leading-relaxed">
            {reflexao}
          </p>
        </div>
        
        <div className="bg-prosperity-gold/10 border border-prosperity-gold/30 rounded-lg p-3">
          <div className="text-xs font-bold text-prosperity-gold uppercase tracking-wide mb-1">
            Ação de Hoje
          </div>
          <p className="text-sm text-[#e8eaed]">
            {acao}
          </p>
        </div>
      </div>
    </div>
  );
};
```

### 3.3. DayHeader Component

**Arquivo:** `src/components/design-system/DayHeader.tsx`

```tsx
import React from 'react';
import { Calendar, Flame } from 'lucide-react';

interface DayHeaderProps {
  currentDay: number;
  totalDays: number;
  streak: number;
  weekTheme?: string;
}

export const DayHeader: React.FC<DayHeaderProps> = ({
  currentDay,
  totalDays,
  streak,
  weekTheme,
}) => {
  return (
    <div className="bg-[#1a2742] rounded-xl p-4 border border-[#2d3748]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-prosperity-blue" />
          <div>
            <div className="text-xs text-[#9aa0a6] uppercase tracking-wide">
              Dia {currentDay} de {totalDays}
            </div>
            {weekTheme && (
              <div className="text-sm font-bold text-[#e8eaed]">
                {weekTheme}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-prosperity-orange/10 px-3 py-1.5 rounded-full">
          <Flame className="w-4 h-4 text-prosperity-orange" />
          <span className="text-sm font-bold text-prosperity-orange">
            {streak} dias
          </span>
        </div>
      </div>
      
      <div className="w-full bg-[#223052] rounded-full h-2 overflow-hidden">
        <div 
          className="bg-prosperity-green h-full transition-all duration-500"
          style={{ width: `${(currentDay / totalDays) * 100}%` }}
        />
      </div>
    </div>
  );
};
```

---

## 4. Atualizar App.tsx para Demonstração

**Arquivo:** `src/App.tsx`

Adicionar uma nova view para demonstrar os componentes de Prosperidade:

```tsx
const renderProsperidadeDemo = () => (
  <Page>
    <Content>
      <Container size="md">
        <Stack spacing="lg">
          <DayHeader 
            currentDay={15}
            totalDays={60}
            streak={6}
            weekTheme="Finanças Básicas I"
          />
          
          <WisdomCard
            titulo="Planos firmes trazem segurança"
            texto="Planejar evita desperdício e ansiedade."
            reflexao="Plano simples > ansiedade difusa."
            acao="Liste 3 tarefas de amanhã (tempo estimado por item)."
          />
          
          <div className="space-y-3">
            <MissionCard
              type="financeira"
              title="Raio-X Financeiro"
              description="Anote todos os gastos de hoje. Do cafézinho ao app de transporte."
            />
            
            <MissionCard
              type="profissional"
              title="Seu Arsenal de Talentos"
              description="Liste 3 habilidades que você tem e que já ajudaram alguém."
              completed
            />
            
            <MissionCard
              type="pessoal"
              title="Comece pelo Básico: Hidrate-se"
              description="Seu corpo é seu principal ativo. Beba 2 copos d'água agora."
            />
          </div>
        </Stack>
      </Container>
    </Content>
    
    <BottomSection>
      <Container size="md">
        <Button variant="primary" size="lg" className="w-full">
          Concluir Dia 15
        </Button>
      </Container>
    </BottomSection>
  </Page>
);
```

---

## 5. Exportar Novos Componentes

**Arquivo:** `src/components/design-system/index.ts`

Adicionar:
```tsx
export { MissionCard } from './MissionCard';
export { WisdomCard } from './WisdomCard';
export { DayHeader } from './DayHeader';
```

---

## 6. Testar o Rebranding

### 6.1. Instalar dependências
```bash
cd "Create Design System"
npm install
```

### 6.2. Rodar o servidor de desenvolvimento
```bash
npm run dev
```

### 6.3. Verificar
- [ ] Background é #151f32 (azul escuro)
- [ ] Botões primários são dourados (#f4a261)
- [ ] Progresso é verde-água (#2a9d8f)
- [ ] Todos os textos são legíveis
- [ ] Contraste está adequado

---

## 7. Próximos Passos

1. **Criar mais componentes específicos:**
   - `AffiliateCard` (para missões de afiliado)
   - `StreakCounter` (contador de dias consecutivos)
   - `MedalDisplay` (exibição de medalhas semanais)
   - `FeedbackModal` (modal de feedback da IA)

2. **Adicionar animações:**
   - Transições suaves ao completar missões
   - Confetti ao completar um dia
   - Animação de medalha ao completar uma semana

3. **Criar telas completas:**
   - Tela de Onboarding
   - Tela de Progresso (Dashboard)
   - Tela de Afiliados
   - Tela de Configurações

4. **Integrar com backend:**
   - Conectar com APIs do Supabase
   - Implementar autenticação
   - Sincronizar progresso

---

## 8. Checklist de Rebranding

- [ ] Substituir globals.css
- [ ] Atualizar Button component
- [ ] Atualizar ProgressBar component
- [ ] Atualizar MetricCard component
- [ ] Atualizar Badge component
- [ ] Criar MissionCard component
- [ ] Criar WisdomCard component
- [ ] Criar DayHeader component
- [ ] Atualizar App.tsx com demo
- [ ] Testar em diferentes resoluções
- [ ] Validar acessibilidade (contraste)
- [ ] Documentar novos componentes
- [ ] Fazer commit das mudanças

---

**Pronto!** Com este guia, o design system do Duolingo está completamente rebrandado para o app de Prosperidade, mantendo a estrutura de componentes mas com uma identidade visual única e profissional.
