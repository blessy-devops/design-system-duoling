import React, { useState } from 'react';
import { 
  Button, 
  SelectionCard, 
  ProgressBar, 
  Typography, 
  NavigationHeader,
  Separator,
  SpeechBubble,
  Container,
  Stack,
  Page,
  Content,
  BottomSection,
  ProfileCard,
  StatCard,
  ActionButton,
  MetricCard,
  CompletionCard,
  StatusBar,
  BottomNavigation,
  Badge,
  Input,
  IconCard,
  Avatar,
  designTokens
} from './components/design-system';
import { 
  UserPlus, 
  Share2, 
  Flame, 
  Trophy,
  Home,
  BookOpen,
  Users,
  Settings,
  Search
} from 'lucide-react';

// Import assets
import imgCover from "figma:asset/61fd80011ee201d3b8e020c6438aeda692adef3f.png";

// Mock data
const languages = [
  { id: 'spanish', name: 'Spanish', flag: '🇪🇸' },
  { id: 'french', name: 'French', flag: '🇫🇷' },
  { id: 'german', name: 'German', flag: '🇩🇪' },
  { id: 'italian', name: 'Italian', flag: '🇮🇹' },
  { id: 'portuguese', name: 'Portuguese', flag: '🇵🇹' },
  { id: 'japanese', name: 'Japanese', flag: '🇯🇵' },
  { id: 'chinese', name: 'Chinese', flag: '🇨🇳' },
];

const bottomNavItems = [
  { id: 'home', icon: <div className="w-6 h-6 bg-red-500 rounded-full" />, active: false },
  { id: 'courses', icon: <div className="w-6 h-6 bg-yellow-500 rounded-lg" />, active: false },
  { id: 'practice', icon: <div className="w-6 h-6 bg-green-500 rounded-full" />, active: false },
  { id: 'achievements', icon: <div className="w-6 h-6 bg-orange-500 rounded-lg" />, active: false },
  { id: 'profile', icon: <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-blue-400" />, active: true },
  { id: 'social', icon: <div className="w-6 h-6 bg-purple-400 rounded-full" />, active: false },
];

export default function App() {
  const [currentView, setCurrentView] = useState<'language' | 'profile'>('language');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('french');
  const [progress] = useState(15);

  const renderLanguageSelection = () => (
    <Page>
      <NavigationHeader 
        onBack={() => console.log('Navigate back')}
        progress={progress}
      />
      
      <Content>
        <Container size="md">
          <Stack spacing="lg">
            <div className="flex items-start gap-4 py-4">
              <div className="w-24 h-24 bg-green-400 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                🦉
              </div>
              
              <SpeechBubble className="flex-1">
                <Typography variant="body" weight="semibold" color="primary">
                  What would you like to learn?
                </Typography>
              </SpeechBubble>
            </div>
            
            <Separator />
            
            <div className="px-4">
              <Typography variant="heading" weight="black" color="primary">
                For English speakers
              </Typography>
            </div>
            
            <Stack spacing="xs">
              {languages.map((language) => (
                <div key={language.id} className="px-4">
                  <SelectionCard
                    selected={selectedLanguage === language.id}
                    onClick={() => setSelectedLanguage(language.id)}
                    icon={
                      <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                        {language.flag}
                      </div>
                    }
                    title={language.name}
                  />
                </div>
              ))}
            </Stack>
          </Stack>
        </Container>
      </Content>
      
      <BottomSection>
        <Container size="md">
          <Button 
            variant="primary" 
            size="lg" 
            className="w-full"
            onClick={() => setCurrentView('profile')}
          >
            Continue
          </Button>
        </Container>
      </BottomSection>
    </Page>
  );

  const renderProfileView = () => (
    <div className="min-h-screen bg-white flex flex-col max-w-sm mx-auto relative overflow-hidden">
      <StatusBar time="9:41" />
      
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Profile Card */}
        <ProfileCard
          coverImage={imgCover}
          name="Sam"
          username="Sam315105"
          joinDate="December 2024"
          onSettingsClick={() => console.log('Settings clicked')}
        />
        
        {/* Stats Section */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <StatCard
              icon={<span className="text-lg">🇫🇷</span>}
              value="+5"
              label="Courses"
              variant="icon"
            />
            
            <StatCard
              value="3"
              label="Following"
            />
            
            <StatCard
              value="2"
              label="Followers"
            />
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex gap-3">
            <ActionButton
              variant="secondary"
              icon={<UserPlus className="w-5 h-5" />}
              fullWidth
            >
              ADD FRIENDS
            </ActionButton>
            
            <ActionButton
              variant="icon"
              icon={<Share2 className="w-5 h-5" />}
            />
          </div>
        </div>
        
        {/* Completion Card */}
        <div className="px-4 py-4">
          <CompletionCard
            title="Finish your profile!"
            subtitle="1 STEP LEFT"
            buttonText="COMPLETE PROFILE"
            onButtonClick={() => console.log('Complete profile')}
            mascot={
              <div className="w-full h-full bg-green-400 rounded-2xl flex items-center justify-center">
                🦉
              </div>
            }
          />
        </div>
        
        {/* Overview Section */}
        <div className="px-4 py-4">
          <Typography variant="title" weight="black" className="mb-4 text-[#474b4f]">
            Overview
          </Typography>
          
          <div className="grid grid-cols-2 gap-3">
            <MetricCard
              icon={<Flame className="w-5 h-5 text-orange-500" />}
              value="6"
              label="Day streak"
            />
            
            <MetricCard
              icon={<Trophy className="w-4 h-5 text-yellow-500" />}
              value="1525"
              label="Total XP"
            />
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0">
        <BottomNavigation
          items={bottomNavItems}
          onItemClick={(id) => {
            if (id === 'home') setCurrentView('language');
            console.log('Nav clicked:', id);
          }}
        />
        
        {/* Home Indicator */}
        <div className="bg-white h-5 flex items-center justify-center">
          <div className="w-36 h-1 bg-black rounded-full" />
        </div>
      </div>
    </div>
  );

  const renderDesignSystemShowcase = () => (
    <div className="p-8 bg-gray-50 border-t max-w-4xl mx-auto">
      <Container>
        <Stack spacing="xl">
          <Typography variant="title" weight="black" as="h2">
            Complete Design System
          </Typography>
          
          {/* Buttons */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Buttons & Actions
            </Typography>
            <Stack spacing="md">
              <Stack direction="horizontal" spacing="md">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
              </Stack>
              
              <Stack direction="horizontal" spacing="md">
                <ActionButton variant="primary">Complete Profile</ActionButton>
                <ActionButton variant="secondary" icon={<UserPlus className="w-4 h-4" />}>
                  Add Friends
                </ActionButton>
                <ActionButton variant="icon" icon={<Share2 className="w-4 h-4" />} />
              </Stack>
            </Stack>
          </div>
          
          {/* Cards */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Cards & Components
            </Typography>
            <Stack spacing="md">
              <div className="flex gap-4 flex-wrap">
                <MetricCard
                  icon={<Flame className="w-5 h-5 text-orange-500" />}
                  value="6"
                  label="Day streak"
                />
                
                <MetricCard
                  icon={<Trophy className="w-4 h-5 text-yellow-500" />}
                  value="1525"
                  label="Total XP"
                />
              </div>
              
              <div className="max-w-sm">
                <CompletionCard
                  title="Finish your profile!"
                  subtitle="1 STEP LEFT"
                  buttonText="COMPLETE PROFILE"
                  mascot={<div className="w-16 h-12 bg-green-400 rounded-lg flex items-center justify-center text-xl">🦉</div>}
                />
              </div>
            </Stack>
          </div>
          
          {/* Avatars & Badges */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Avatars & Badges
            </Typography>
            <Stack spacing="md">
              <Stack direction="horizontal" spacing="md" align="center">
                <Avatar size="xs" alt="XS" />
                <Avatar size="sm" alt="SM" />
                <Avatar size="md" alt="MD" />
                <Avatar size="lg" alt="LG" />
                <Avatar size="xl" alt="XL" />
              </Stack>
              
              <Stack direction="horizontal" spacing="md" align="center">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="bronze">Bronze</Badge>
                <Badge variant="gold">Gold</Badge>
              </Stack>
            </Stack>
          </div>
          
          {/* Inputs */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Inputs & Forms
            </Typography>
            <Stack spacing="md">
              <Input placeholder="Default input..." />
              <Input 
                placeholder="Search..." 
                variant="search" 
                icon={<Search className="w-4 h-4" />}
              />
              <Input 
                placeholder="With error..." 
                error 
              />
            </Stack>
          </div>
          
          {/* Icon Cards */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Icon Cards & Navigation
            </Typography>
            <Stack direction="horizontal" spacing="md" align="center">
              <IconCard icon={<Home className="w-4 h-4" />} />
              <IconCard icon={<BookOpen className="w-4 h-4" />} selected />
              <IconCard icon={<Users className="w-4 h-4" />} variant="badge" />
              <IconCard icon={<Trophy className="w-4 h-4" />} variant="achievement" />
            </Stack>
          </div>
          
          {/* Progress */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Progress & Status
            </Typography>
            <Stack spacing="md">
              <ProgressBar progress={25} />
              <ProgressBar progress={50} />
              <ProgressBar progress={75} />
            </Stack>
          </div>
          
          {/* Typography */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Typography System
            </Typography>
            <Stack spacing="sm">
              <Typography variant="title" weight="black">Title Text (22px)</Typography>
              <Typography variant="heading" weight="bold">Heading Text (18px)</Typography>
              <Typography variant="body" weight="medium">Body Medium (16px)</Typography>
              <Typography variant="body" weight="normal">Body Normal (16px)</Typography>
              <Typography variant="caption" weight="normal" color="muted">Caption Text (14px)</Typography>
            </Stack>
          </div>
          
          {/* Colors */}
          <div>
            <Typography variant="heading" weight="bold" className="mb-4">
              Color System
            </Typography>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2"
                  style={{ backgroundColor: designTokens.colors.primary.main }}
                />
                <Typography variant="caption">Primary</Typography>
              </div>
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2"
                  style={{ backgroundColor: designTokens.colors.accent.main }}
                />
                <Typography variant="caption">Accent</Typography>
              </div>
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2"
                  style={{ backgroundColor: designTokens.colors.status.success }}
                />
                <Typography variant="caption">Success</Typography>
              </div>
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2"
                  style={{ backgroundColor: designTokens.colors.status.warning }}
                />
                <Typography variant="caption">Warning</Typography>
              </div>
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2 border"
                  style={{ backgroundColor: designTokens.colors.neutral[200] }}
                />
                <Typography variant="caption">Neutral</Typography>
              </div>
              <div className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg mx-auto mb-2 border"
                  style={{ backgroundColor: designTokens.colors.background.main }}
                />
                <Typography variant="caption">Background</Typography>
              </div>
            </div>
          </div>
        </Stack>
      </Container>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentView('language')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              currentView === 'language' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Language Selection
          </button>
          <button
            onClick={() => setCurrentView('profile')}
            className={`px-6 py-3 border-b-2 transition-colors ${
              currentView === 'profile' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Profile View
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex">
        <div className="flex-1 max-w-sm mx-auto">
          {currentView === 'language' ? renderLanguageSelection() : renderProfileView()}
        </div>
        
        <div className="flex-1">
          {renderDesignSystemShowcase()}
        </div>
      </div>
    </div>
  );
}