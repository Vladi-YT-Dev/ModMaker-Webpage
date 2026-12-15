import { Download, ExternalLink, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { M3Button } from './M3Button';
import type { ThemeMode } from '../theme/m3Palettes';

interface HeroSectionProps {
  mode: ThemeMode;
  onSelectMode: (mode: ThemeMode) => void;
}

const WINDOWS_DOWNLOAD_URL =
  'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases/download/RELEASE/MinecraftModMaker-Windows-x64.zip';
const LINUX_DOWNLOAD_URL =
  'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases/download/RELEASE/Minecraft_Mod_Maker-x86_64.AppImage';
const RELEASES_URL =
  'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases';

export function HeroSection({ mode, onSelectMode }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-[1120px] px-6 pt-10 pb-8 lg:pt-14 lg:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p
            className="text-sm font-medium mb-3 font-mono-code"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            Forge 1.20.1-47.3.0 · Java 17 · Windows &amp; Linux
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-balance mb-4"
            style={{
              fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)',
              lineHeight: 1.08,
              color: 'var(--md-sys-color-on-surface)',
            }}
          >
            Minecraft Mod Maker
          </h1>

          <p
            className="text-base lg:text-[17px] leading-relaxed max-w-[54ch] mb-7"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            A desktop GUI tool for creating Minecraft 1.20.1 Forge mods without writing any code.
            Design your blocks, items, and entities visually, then hit Generate — it handles all
            the boilerplate, downloads the Forge MDK, and compiles a ready-to-use{' '}
            <code className="font-mono-code text-sm">.jar</code>.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <M3Button
              href={WINDOWS_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="filled"
              size="lg"
              icon={<Download className="w-4 h-4" aria-hidden="true" />}
            >
              Windows (x64)
            </M3Button>
            <M3Button
              href={LINUX_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="tonal"
              size="lg"
              icon={<Download className="w-4 h-4" aria-hidden="true" />}
            >
              Linux (AppImage)
            </M3Button>
            <M3Button
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="lg"
              trailingIcon={<ExternalLink className="w-4 h-4" aria-hidden="true" />}
            >
              GitHub Releases
            </M3Button>
          </div>

          {/* Adaptive Light / Dark Mode Switch */}
          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center p-1 rounded-full border"
              role="group"
              aria-label="Adaptive surface mode"
              style={{
                backgroundColor: 'var(--md-sys-color-surface-container-low)',
                borderColor: 'var(--md-sys-color-outline-variant)',
              }}
            >
              <button
                type="button"
                onClick={() => onSelectMode('light')}
                aria-pressed={mode === 'light'}
                className="m3-focus inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                style={{
                  backgroundColor:
                    mode === 'light' ? 'var(--md-sys-color-secondary-container)' : 'transparent',
                  color:
                    mode === 'light'
                      ? 'var(--md-sys-color-on-secondary-container)'
                      : 'var(--md-sys-color-on-surface-variant)',
                }}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectMode('dark')}
                aria-pressed={mode === 'dark'}
                className="m3-focus inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                style={{
                  backgroundColor:
                    mode === 'dark' ? 'var(--md-sys-color-secondary-container)' : 'transparent',
                  color:
                    mode === 'dark'
                      ? 'var(--md-sys-color-on-secondary-container)'
                      : 'var(--md-sys-color-on-surface-variant)',
                }}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right: Clean M3 Release Summary Card (Real Data Only) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div
            className="m3-surface-transition h-full rounded-[28px] p-6 lg:p-7 border flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--md-sys-color-surface-container-low)',
              borderColor: 'var(--md-sys-color-outline-variant)',
              color: 'var(--md-sys-color-on-surface)',
            }}
          >
            <div>
              <p
                className="text-xs font-medium font-mono-code mb-1.5"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                Latest Release · Tag RELEASE
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight mb-2">
                Beta v0.2.0
              </h2>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
              >
                Now the code was improved and the app is a little bit more stable. Windows support
                added.
              </p>

              <dl
                className="divide-y text-xs"
                style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
              >
                <div
                  className="py-2.5 flex items-center justify-between gap-4"
                  style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
                >
                  <dt style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Target Version</dt>
                  <dd className="font-mono-code font-medium">Forge 1.20.1-47.3.0</dd>
                </div>
                <div
                  className="py-2.5 flex items-center justify-between gap-4"
                  style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
                >
                  <dt style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Requirement</dt>
                  <dd className="font-mono-code font-medium">Java 17</dd>
                </div>
                <div
                  className="py-2.5 flex items-center justify-between gap-4"
                  style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
                >
                  <dt style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Windows Asset</dt>
                  <dd className="font-mono-code font-medium">41.4 MB (.zip)</dd>
                </div>
                <div
                  className="py-2.5 flex items-center justify-between gap-4"
                  style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
                >
                  <dt style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Linux Asset</dt>
                  <dd className="font-mono-code font-medium">30.8 MB (.AppImage)</dd>
                </div>
              </dl>
            </div>

            <div className="pt-5">
              <a
                href="https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                <span>Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
