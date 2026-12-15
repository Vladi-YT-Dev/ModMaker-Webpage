import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Terminal } from 'lucide-react';
import { M3Button } from './M3Button';

type OsPlatform = 'windows' | 'linux';
type RunTab = 'appimage' | 'windows' | 'source' | 'build';

interface ReleaseArtifact {
  id: OsPlatform;
  label: string;
  fileName: string;
  fileSize: string;
  sha256: string;
  downloadUrl: string;
  notes: string;
}

const REPO_URL =
  'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker';
const RELEASES_URL = `${REPO_URL}/releases`;
const RELEASE_TAG_URL = `${REPO_URL}/releases/tag/RELEASE`;

const ARTIFACTS: Record<OsPlatform, ReleaseArtifact> = {
  windows: {
    id: 'windows',
    label: 'Windows (x64)',
    fileName: 'MinecraftModMaker-Windows-x64.zip',
    fileSize: '41.4 MB',
    sha256: '30b0cbe2d639f51606ffe9712b9e243f7d93c61b1f180295960199d7e4f6be2d',
    downloadUrl:
      'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases/download/RELEASE/MinecraftModMaker-Windows-x64.zip',
    notes:
      'Pre-compiled Windows x64 archive added in Beta v0.2.0. Extract the .zip and run the included launcher.',
  },
  linux: {
    id: 'linux',
    label: 'Linux (x86_64)',
    fileName: 'Minecraft_Mod_Maker-x86_64.AppImage',
    fileSize: '30.8 MB',
    sha256: '295520674c4ca39ca8d2bfafa854f1117dccbe8ca89adb896b7c214c4c28698a',
    downloadUrl:
      'https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases/download/RELEASE/Minecraft_Mod_Maker-x86_64.AppImage',
    notes:
      'Self-contained Linux AppImage packaged with a custom jlink JRE. Mark executable and run directly.',
  },
};

const REQUIREMENTS = [
  {
    name: 'Java',
    value: 'Java 17 (newer versions may not be compatible)',
  },
  {
    name: 'Target Forge',
    value: 'Minecraft Java Edition 1.20.1 · Forge 1.20.1-47.3.0',
  },
  {
    name: 'Network',
    value: 'Internet connection required to download the Forge MDK on first generate',
  },
  {
    name: 'Supported Platforms',
    value: 'Windows (x64 .zip in Releases), Linux (AppImage), or run from source with Maven',
  },
];

const RUN_TABS: Record<
  RunTab,
  {
    label: string;
    description: string;
    commands: { title: string; code: string }[];
  }
> = {
  appimage: {
    label: 'AppImage',
    description: 'Download Minecraft_Mod_Maker-x86_64.AppImage from Releases and run:',
    commands: [
      {
        title: 'Run from AppImage',
        code: 'chmod +x Minecraft_Mod_Maker-x86_64.AppImage\n./Minecraft_Mod_Maker-x86_64.AppImage',
      },
    ],
  },
  windows: {
    label: 'Windows',
    description: 'Extract MinecraftModMaker-Windows-x64.zip from Releases.',
    commands: [
      {
        title: 'PowerShell extract & list',
        code: 'Expand-Archive -Path MinecraftModMaker-Windows-x64.zip -DestinationPath .\\MinecraftModMaker',
      },
    ],
  },
  source: {
    label: 'Source',
    description: 'Build and run directly from the repository with Maven and Java 17:',
    commands: [
      {
        title: 'Build with Maven & run JAR',
        code: 'mvn package\njava -jar target/minecraft_mod_maker-1.0-SNAPSHOT-jar-with-dependencies.jar',
      },
      {
        title: 'Or use the helper script',
        code: './run.sh',
      },
    ],
  },
  build: {
    label: 'Build',
    description:
      'Compiles the project, creates a custom JRE with jlink, and packages a self-contained AppImage (requires jlink and wget):',
    commands: [
      {
        title: 'Package AppImage',
        code: './package_appimage.sh',
      },
    ],
  },
};

export function DownloadsSection() {
  const [selectedPlatform, setSelectedPlatform] = useState<OsPlatform>('windows');
  const [runTab, setRunTab] = useState<RunTab>('appimage');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeArtifact = ARTIFACTS[selectedPlatform];
  const activeRun = RUN_TABS[runTab];

  const handleCopyCommand = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1600);
  };

  return (
    <section id="downloads" className="mx-auto max-w-[1120px] px-6 py-8 lg:py-10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2
            className="font-display font-semibold tracking-tight"
            style={{
              fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)',
              lineHeight: 1.18,
              color: 'var(--md-sys-color-on-surface)',
            }}
          >
            Downloads &amp; Requirements
          </h2>
          <p
            className="text-sm lg:text-[15px] mt-1.5"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            Direct downloads from the official GitHub release for Windows and Linux.
          </p>
        </div>

        <M3Button
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          size="sm"
          trailingIcon={<ExternalLink className="w-4 h-4" aria-hidden="true" />}
        >
          GitHub Releases
        </M3Button>
      </div>

      {/* Direct Download Card + Requirements Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article
          className="m3-surface-transition lg:col-span-7 rounded-[24px] p-6 flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div
                className="inline-flex items-center p-1 rounded-full border self-start"
                role="group"
                aria-label="Platform download selector"
                style={{
                  backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                  borderColor: 'var(--md-sys-color-outline-variant)',
                }}
              >
                {(['windows', 'linux'] as OsPlatform[]).map((os) => {
                  const item = ARTIFACTS[os];
                  const active = selectedPlatform === os;
                  return (
                    <button
                      key={os}
                      type="button"
                      onClick={() => {
                        setSelectedPlatform(os);
                        setRunTab(os === 'windows' ? 'windows' : 'appimage');
                      }}
                      aria-pressed={active}
                      className="m3-focus min-h-[34px] px-4 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                      style={{
                        backgroundColor: active
                          ? 'var(--md-sys-color-primary)'
                          : 'transparent',
                        color: active
                          ? 'var(--md-sys-color-on-primary)'
                          : 'var(--md-sys-color-on-surface-variant)',
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <span
                className="text-xs font-mono-code whitespace-nowrap shrink-0"
                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
              >
                Beta v0.2.0 · {activeArtifact.fileSize}
              </span>
            </div>

            <p
              className="text-xs font-medium mb-1 font-mono-code break-all"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              {activeArtifact.fileName}
            </p>
            <h3 className="font-display text-2xl font-semibold tracking-tight mb-2">
              {activeArtifact.label} Download
            </h3>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
            >
              {activeArtifact.notes}
            </p>

            <p
              className="text-xs font-mono-code mb-6 break-all"
              style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
            >
              SHA-256: {activeArtifact.sha256}
            </p>
          </div>

          <div
            className="pt-4 border-t flex flex-wrap items-center gap-3"
            style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
          >
            <M3Button
              href={activeArtifact.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="filled"
              size="md"
              icon={<Download className="w-4 h-4" aria-hidden="true" />}
            >
              Download {activeArtifact.label}
            </M3Button>
            <M3Button
              href={RELEASE_TAG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="tonal"
              size="md"
              trailingIcon={<ExternalLink className="w-4 h-4" aria-hidden="true" />}
            >
              Release Notes
            </M3Button>
          </div>
        </article>

        <article
          className="m3-surface-transition lg:col-span-5 rounded-[24px] p-6 border flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            borderColor: 'var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight mb-3">
              Requirements
            </h3>
            <dl
              className="divide-y"
              style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
            >
              {REQUIREMENTS.map((req) => (
                <div
                  key={req.name}
                  className="py-2.5 first:pt-0 last:pb-0"
                  style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
                >
                  <dt className="text-xs font-semibold mb-0.5">{req.name}</dt>
                  <dd
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                  >
                    {req.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="mt-4 pt-3 border-t flex items-center justify-between text-xs"
            style={{
              borderColor: 'var(--md-sys-color-outline-variant)',
              color: 'var(--md-sys-color-on-surface-variant)',
            }}
          >
            <span>Written in Java</span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:underline underline-offset-4 inline-flex items-center gap-1"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              <span>View Source</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>

      {/* Running & Building + Release History */}
      <div id="running" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article
          className="m3-surface-transition lg:col-span-7 rounded-[24px] p-6 border"
          style={{
            backgroundColor: 'var(--md-sys-color-surface)',
            borderColor: 'var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 shrink-0">
              <Terminal
                className="w-4 h-4 shrink-0"
                style={{ color: 'var(--md-sys-color-primary)' }}
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold tracking-tight whitespace-nowrap">
                Running &amp; Building
              </h3>
            </div>

            <div
              className="inline-flex flex-nowrap items-center rounded-full border overflow-x-auto max-w-full self-start shrink-0"
              role="group"
              aria-label="Run and build instructions"
              style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
            >
              {(['appimage', 'windows', 'source', 'build'] as RunTab[]).map((tab, idx) => {
                const active = runTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRunTab(tab)}
                    aria-pressed={active}
                    className="m3-focus min-h-[32px] px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                    style={{
                      backgroundColor: active
                        ? 'var(--md-sys-color-secondary-container)'
                        : 'transparent',
                      color: active
                        ? 'var(--md-sys-color-on-secondary-container)'
                        : 'var(--md-sys-color-on-surface-variant)',
                      borderLeft:
                        idx > 0 ? '1px solid var(--md-sys-color-outline-variant)' : undefined,
                    }}
                  >
                    {RUN_TABS[tab].label}
                  </button>
                );
              })}
            </div>
          </div>

          <p
            className="text-sm mb-4"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            {activeRun.description}
          </p>

          <div className="space-y-3">
            {activeRun.commands.map((cmd, index) => {
              const key = `${runTab}-${index}`;
              const isCopied = copiedId === key;
              return (
                <div
                  key={key}
                  className="rounded-[16px] p-4 border"
                  style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-low)',
                    borderColor: 'var(--md-sys-color-outline-variant)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="text-xs font-semibold">{cmd.title}</div>
                    <button
                      type="button"
                      onClick={() => handleCopyCommand(key, cmd.code)}
                      className="m3-pill-btn m3-focus inline-flex items-center gap-1 min-h-[30px] px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border"
                      style={{
                        backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                        borderColor: 'var(--md-sys-color-outline-variant)',
                        color: 'var(--md-sys-color-on-surface)',
                      }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre
                    className="rounded-[10px] p-3 text-xs font-mono-code overflow-x-auto leading-relaxed"
                    style={{
                      backgroundColor: 'var(--md-sys-color-surface-container-highest)',
                      color: 'var(--md-sys-color-on-surface)',
                    }}
                  >
                    <code>{cmd.code}</code>
                  </pre>
                </div>
              );
            })}
          </div>
        </article>

        {/* Release History Card (Real GitHub Release Data) */}
        <article
          className="m3-surface-transition lg:col-span-5 rounded-[24px] p-6 border flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            borderColor: 'var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Release History
              </h3>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                style={{ color: 'var(--md-sys-color-primary)' }}
              >
                <span>All Releases</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div
              className="rounded-[16px] p-4 border space-y-3"
              style={{
                backgroundColor: 'var(--md-sys-color-surface-container-lowest)',
                borderColor: 'var(--md-sys-color-primary)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-semibold">Beta v0.2.0</span>
                <span
                  className="font-mono-code text-xs"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  Tag: RELEASE
                </span>
              </div>

              <p
                className="text-xs"
                style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
              >
                Published Apr 5, 2026 · Updated Apr 7, 2026
              </p>

              <p className="text-sm leading-relaxed">
                Now the code was improved and the app is a little bit more stable. Windows support
                added. (Only in releases)
              </p>

              <div
                className="pt-3 border-t flex flex-col gap-2 text-xs"
                style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}
              >
                <a
                  href={ARTIFACTS.windows.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 hover:underline underline-offset-4 font-medium"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  <span className="font-mono-code truncate">
                    MinecraftModMaker-Windows-x64.zip
                  </span>
                  <span className="font-mono-code shrink-0">41.4 MB</span>
                </a>
                <a
                  href={ARTIFACTS.linux.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 hover:underline underline-offset-4 font-medium"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  <span className="font-mono-code truncate">
                    Minecraft_Mod_Maker-x86_64.AppImage
                  </span>
                  <span className="font-mono-code shrink-0">30.8 MB</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3">
            <a
              href={RELEASE_TAG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4"
              style={{ color: 'var(--md-sys-color-primary)' }}
            >
              <span>View Beta v0.2.0 on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
