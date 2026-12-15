import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

export type M3ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'elevated' | 'text';
export type M3ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: M3ButtonVariant;
  size?: M3ButtonSize;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const SIZE_CLASSES: Record<M3ButtonSize, string> = {
  sm: 'min-h-[40px] px-5 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-[15px]',
};

function getVariantStyle(variant: M3ButtonVariant): React.CSSProperties {
  switch (variant) {
    case 'filled':
      return {
        backgroundColor: 'var(--md-sys-color-primary)',
        color: 'var(--md-sys-color-on-primary)',
      };
    case 'tonal':
      return {
        backgroundColor: 'var(--md-sys-color-secondary-container)',
        color: 'var(--md-sys-color-on-secondary-container)',
      };
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        color: 'var(--md-sys-color-primary)',
        border: '1px solid var(--md-sys-color-outline)',
      };
    case 'elevated':
      return {
        backgroundColor: 'var(--md-sys-color-surface-container-low)',
        color: 'var(--md-sys-color-primary)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08)',
      };
    case 'text':
      return {
        backgroundColor: 'transparent',
        color: 'var(--md-sys-color-primary)',
      };
  }
}

export function M3Button(props: ButtonProps | LinkProps) {
  const {
    variant = 'filled',
    size = 'md',
    icon,
    trailingIcon,
    children,
    className = '',
    ...rest
  } = props;

  const baseClassName = [
    'm3-pill-btn m3-focus inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer select-none',
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  const style = getVariantStyle(variant);

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={baseClassName} style={style} {...anchorProps}>
        {icon && <span className="shrink-0 flex items-center">{icon}</span>}
        <span>{children}</span>
        {trailingIcon && <span className="shrink-0 flex items-center">{trailingIcon}</span>}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={baseClassName}
      style={style}
      {...buttonProps}
    >
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
      {trailingIcon && <span className="shrink-0 flex items-center">{trailingIcon}</span>}
    </button>
  );
}
