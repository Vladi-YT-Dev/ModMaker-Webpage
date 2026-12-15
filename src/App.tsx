import { useEffect, useState } from 'react';
import { DownloadsSection } from './components/DownloadsSection';
import { FeatureBentoSection } from './components/FeatureBentoSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { TopBar } from './components/TopBar';
import { applyM3ThemeToDocument, type ThemeMode } from './theme/m3Palettes';

function getSystemThemeMode(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export default function App() {
  const [mode, setMode] = useState<ThemeMode>(getSystemThemeMode);

  useEffect(() => {
    applyM3ThemeToDocument(mode);
  }, [mode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (event: MediaQueryListEvent) => {
      setMode(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return (
    <div
      className="m3-surface-transition min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--md-sys-color-surface)',
        color: 'var(--md-sys-color-on-surface)',
      }}
    >
      <TopBar />

      <main className="flex-1">
        <HeroSection mode={mode} onSelectMode={setMode} />
        <FeatureBentoSection />
        <DownloadsSection />
      </main>

      <Footer />
    </div>
  );
}
