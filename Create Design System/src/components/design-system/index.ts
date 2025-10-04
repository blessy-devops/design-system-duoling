// Design System Components
export { Button } from './Button';
export { SelectionCard } from './SelectionCard';
export { ProgressBar } from './ProgressBar';
export { Typography } from './Typography';
export { NavigationHeader } from './NavigationHeader';
export { Separator } from './Separator';
export { SpeechBubble } from './SpeechBubble';
export { Container, Stack, Page, Content, BottomSection } from './Layout';
export { Avatar } from './Avatar';
export { ProfileCard } from './ProfileCard';
export { StatCard } from './StatCard';
export { ActionButton } from './ActionButton';
export { MetricCard } from './MetricCard';
export { CompletionCard } from './CompletionCard';
export { StatusBar } from './StatusBar';
export { BottomNavigation } from './BottomNavigation';
export { Badge } from './Badge';
export { Input } from './Input';
export { IconCard } from './IconCard';

// Design Tokens
export const designTokens = {
  colors: {
    primary: {
      main: '#58cc02',
      dark: '#5aa703',
      light: '#7cd835',
    },
    accent: {
      main: '#1cb0f6',
      light: '#77d0fa',
      background: '#d2effd',
      blue: '#1cb0f7',
      blueDark: '#1898d8',
    },
    neutral: {
      900: '#4b4b4b',
      800: '#3c3c3c',
      700: '#6b6b6b',
      600: '#474b4f',
      500: '#8b8b8b',
      400: '#afafaf',
      300: '#ababab',
      200: '#ebebeb',
      100: '#e7e5e5',
      50: '#f7f7f7',
    },
    background: {
      main: '#ffffff',
      secondary: '#f7f7f7',
      blue: '#ddf4ff',
    },
    text: {
      primary: '#4b4b4b',
      secondary: '#6b6b6b',
      muted: '#afafaf',
      accent: '#1cb0f6',
      subtitle: '#74787b',
    },
    status: {
      success: '#58cc02',
      warning: '#ffc800',
      error: '#ff4b4b',
      info: '#1cb0f6',
    }
  },
  
  spacing: {
    xs: '4px',    // 1
    sm: '8px',    // 2
    md: '16px',   // 4
    lg: '24px',   // 6
    xl: '32px',   // 8
    '2xl': '48px', // 12
    '3xl': '64px', // 16
  },
  
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    full: '9999px',
  },
  
  shadows: {
    button: {
      primary: '0px 4px 0px 0px #5aa703',
      secondary: '0px 2px 0px 0px #ebebeb',
      blue: '0px 4px 0px 0px #1898d8',
    },
    card: '0px 2px 0px 0px #ebebeb',
    input: '0px 2px 0px 0px #e5e5e5',
  },
  
  typography: {
    fontFamily: {
      display: ['Nunito', 'sans-serif'],
      body: ['Nunito', 'sans-serif'],
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '22px',
      '3xl': '24px',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      black: 900,
    }
  },
  
  components: {
    avatar: {
      sizes: {
        xs: '24px',
        sm: '32px', 
        md: '48px',
        lg: '64px',
        xl: '96px',
      }
    },
    card: {
      padding: {
        sm: '12px',
        md: '16px',
        lg: '20px',
      }
    }
  }
} as const;
// Prosperidade Components
export { MissionCard } from './MissionCard';
export { WisdomCard } from './WisdomCard';
export { DayHeader } from './DayHeader';

// Prosperidade Design Tokens
export const prosperidadeTokens = {
  colors: {
    background: {
      primary: '#151f32',
      secondary: '#1a2742',
      tertiary: '#223052',
      input: '#1e2936',
    },
    prosperity: {
      gold: '#f4a261',
      green: '#2a9d8f',
      blue: '#4a90e2',
      orange: '#e76f51',
      purple: '#7b68ee',
    },
    status: {
      success: '#2a9d8f',
      warning: '#e76f51',
      error: '#d62828',
    },
    text: {
      primary: '#e8eaed',
      secondary: '#9aa0a6',
      muted: '#5f6368',
      white: '#ffffff',
    },
    border: '#2d3748',
    hover: '#2a3f5f',
  },
  
  missionTypes: {
    financeira: {
      color: '#2a9d8f',
      icon: '💰',
      label: 'Financeira',
    },
    profissional: {
      color: '#4a90e2',
      icon: '💼',
      label: 'Profissional',
    },
    pessoal: {
      color: '#7b68ee',
      icon: '🌟',
      label: 'Pessoal',
    },
    afiliado: {
      color: '#f4a261',
      icon: '🤝',
      label: 'Afiliado',
    },
  },
} as const;
