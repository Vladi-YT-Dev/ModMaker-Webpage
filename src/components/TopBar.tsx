import { Download } from 'lucide-react';
import { M3Button } from './M3Button';

export function TopBar() {
  return (
    <header
      className="m3-surface-transition sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--md-sys-color-surface) 88%, transparent)',
        borderColor: 'var(--md-sys-color-outline-variant)',
      }}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 m3-focus rounded-md"
          style={{ color: 'var(--md-sys-color-on-surface)' }}
        >
          Minecraft Mod Maker
        </a>

        {/* Zone 2: Concise README & release section links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
          style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
        >
          <a
            href="#features"
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-colors duration-150 m3-focus rounded-sm py-1"
          >
            Features
          </a>
          <a
            href="#how-to-use"
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-colors duration-150 m3-focus rounded-sm py-1"
          >
            How to Use
          </a>
          <a
            href="#downloads"
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-colors duration-150 m3-focus rounded-sm py-1"
          >
            Downloads
          </a>
          <a
            href="#running"
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-colors duration-150 m3-focus rounded-sm py-1"
          >
            Running
          </a>
        </nav>

        {/* Zone 3: Primary Download CTA */}
        <div className="shrink-0">
          <M3Button
            href="#downloads"
            variant="filled"
            size="sm"
            icon={<Download className="w-4 h-4" aria-hidden="true" />}
          >
            Download
          </M3Button>
        </div>
      </div>
    </header>
  );
}
