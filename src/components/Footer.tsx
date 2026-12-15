export function Footer() {
  return (
    <footer
      className="m3-surface-transition mt-6 border-t"
      style={{
        backgroundColor: 'var(--md-sys-color-surface-container-low)',
        borderColor: 'var(--md-sys-color-outline-variant)',
        color: 'var(--md-sys-color-on-surface-variant)',
      }}
    >
      <div className="mx-auto max-w-[1120px] px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs">
          <a
            href="#top"
            className="font-display text-base font-semibold tracking-tight m3-focus rounded-sm"
            style={{ color: 'var(--md-sys-color-on-surface)' }}
          >
            Minecraft Mod Maker
          </a>
          <span aria-hidden="true">·</span>
          <span>Forge 1.20.1 · Vladi-YT-Dev</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#features" className="hover:underline underline-offset-4 whitespace-nowrap">
            Features
          </a>
          <a href="#how-to-use" className="hover:underline underline-offset-4 whitespace-nowrap">
            How to Use
          </a>
          <a href="#downloads" className="hover:underline underline-offset-4 whitespace-nowrap">
            Downloads
          </a>
          <a
            href="https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href="https://github.com/Vladi-YT-Dev/Minecraft-Java-Edition-Forge-1.20.1-Mod-Maker/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            Releases
          </a>
        </nav>
      </div>
    </footer>
  );
}
