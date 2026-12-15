import { Blocks, FolderKanban, Hammer, Pickaxe, Skull } from 'lucide-react';

const FEATURE_CARDS = [
  {
    id: 'blocks',
    title: 'Blocks',
    icon: Blocks,
    surface: 'var(--md-sys-color-surface-container)',
    bordered: false,
    items: [
      'Custom top, bottom, and side textures (or one texture for all sides)',
      'Tool type, break time, blast resistance, light level, and sound type',
      'Transparent / glass-like rendering',
      'Crafting recipe editor',
    ],
  },
  {
    id: 'items',
    title: 'Items',
    icon: Pickaxe,
    surface: 'var(--md-sys-color-surface-container-low)',
    bordered: true,
    items: [
      'Custom texture with built-in pixel art editor',
      'Food properties (hunger and saturation)',
      'Tool/weapon support (Sword, Pickaxe, Axe, Shovel, Hoe) with tier selection',
      'Stack size, rarity, enchantment glow, and crafting recipe editor',
    ],
  },
  {
    id: 'entities',
    title: 'Entities',
    icon: Skull,
    surface: 'var(--md-sys-color-surface-container-low)',
    bordered: true,
    items: [
      'Custom texture and optional Blockbench-exported Java model',
      'Stats: health, movement speed, and attack damage',
      'AI behaviours: melee attack, leap, follow player, avoid water, burn in sunlight, flee from player',
      'Spawn egg with custom primary and secondary colours',
    ],
  },
  {
    id: 'project-build',
    title: 'Project Management & Build',
    icon: Hammer,
    surface: 'var(--md-sys-color-surface-container-high)',
    bordered: false,
    items: [
      'Save and load projects (.mmp files) to pick up where you left off',
      'Edit or remove any element from the queue before generating',
      'Input validation with clear error messages',
      'Downloads the Forge MDK automatically, runs a full Gradle build with live build log, and outputs a ready-to-drop .jar',
    ],
  },
];

const HOW_TO_STEPS = [
  'Fill in Mod ID (lowercase, no spaces, e.g. mymod) and Mod Name in the top panel.',
  'Use the Add Block / Add Item / Add Entity tabs to configure each element and click Add to queue it.',
  'Optionally click Edit Crafting Recipe... before adding to set a shaped crafting recipe.',
  'Use File > Save Project to save your work at any time (.mmp project file).',
  'Select an Output Directory where the compiled .jar will be placed.',
  'Click Generate Mod and watch the build log — when it finishes, your mod jar is in the output directory.',
];

const README_NOTES = [
  'Entity names must start with a letter and contain only letters, numbers, spaces, or underscores.',
  'Mod ID must be lowercase letters, numbers, or underscores (e.g. cool_mod).',
  'Custom entity models should be exported from Blockbench as Modded Entity model .java files.',
  'The first generate takes a while — Forge MDK download and Gradle dependency resolution can take several minutes.',
];

export function FeatureBentoSection() {
  return (
    <section id="features" className="mx-auto max-w-[1120px] px-6 py-8 lg:py-10 space-y-10">
      {/* Features Grid */}
      <div>
        <h2
          className="font-display font-semibold tracking-tight mb-5"
          style={{
            fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)',
            lineHeight: 1.18,
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {FEATURE_CARDS.map((card, index) => {
            const Icon = card.icon;
            const colSpan =
              index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <article
                key={card.id}
                className={`m3-surface-transition ${colSpan} rounded-[24px] p-6 ${
                  card.bordered ? 'border' : ''
                }`}
                style={{
                  backgroundColor: card.surface,
                  borderColor: card.bordered
                    ? 'var(--md-sys-color-outline-variant)'
                    : undefined,
                  color: 'var(--md-sys-color-on-surface)',
                }}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {card.title}
                  </h3>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: 'var(--md-sys-color-secondary-container)',
                      color: 'var(--md-sys-color-on-secondary-container)',
                    }}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <ul
                  className="space-y-2 text-sm leading-relaxed"
                  style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                >
                  {card.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      {/* How to Use + Notes */}
      <div id="how-to-use" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article
          className="m3-surface-transition lg:col-span-7 rounded-[24px] p-6 border"
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container-low)',
            borderColor: 'var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <FolderKanban
              className="w-4 h-4 shrink-0"
              style={{ color: 'var(--md-sys-color-primary)' }}
              aria-hidden="true"
            />
            <h2 className="font-display text-xl font-semibold tracking-tight">
              How to use
            </h2>
          </div>

          <ol
            className="space-y-2.5 text-sm leading-relaxed"
            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
          >
            {HOW_TO_STEPS.map((step, idx) => (
              <li key={step} className="flex items-start gap-2.5">
                <span
                  className="font-mono-code text-xs font-semibold mt-0.5 shrink-0"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  0{idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <p
            className="text-xs mt-4 pt-3 border-t"
            style={{
              borderColor: 'var(--md-sys-color-outline-variant)',
              color: 'var(--md-sys-color-on-surface-variant)',
            }}
          >
            To edit a queued element, select it in the list on the right and click{' '}
            <span className="font-semibold">Edit Selected</span> to reload it into the form.
          </p>
        </article>

        <article
          className="m3-surface-transition lg:col-span-5 rounded-[24px] p-6 border flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--md-sys-color-surface)',
            borderColor: 'var(--md-sys-color-outline-variant)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight mb-4">
              Notes &amp; Naming Rules
            </h2>
            <ul
              className="space-y-2.5 text-sm leading-relaxed"
              style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
            >
              {README_NOTES.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
