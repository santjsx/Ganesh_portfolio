import type { ReactNode } from 'react';
import { DockTooltip } from './DockTooltip';

interface DockItemBaseProps {
  label: string;
  ariaLabel: string;
  showTooltip: boolean;
  disabled?: boolean;
  itemRef: (node: HTMLElement | null) => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onFocusChange: (focused: boolean) => void;
  children: ReactNode;
}

type DockItemLinkProps = DockItemBaseProps & {
  kind: 'link';
  href: string;
  external?: boolean;
};

type DockItemButtonProps = DockItemBaseProps & {
  kind: 'button';
  onClick: () => void;
};

export type DockItemProps = DockItemLinkProps | DockItemButtonProps;

export function DockItem(props: DockItemProps) {
  const {
    label,
    ariaLabel,
    showTooltip,
    disabled = false,
    itemRef,
    onHoverStart,
    onHoverEnd,
    onFocusChange,
    children,
  } = props;

  const commonClass = 'apple-dock-control';

  return (
    <div
      ref={itemRef}
      data-dock-item=""
      data-dock-disabled={disabled ? 'true' : 'false'}
      className="apple-dock-slot"
      onPointerEnter={(e) => {
        if (disabled || e.pointerType === 'touch') return;
        onHoverStart();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        onHoverEnd();
      }}
    >
      <DockTooltip label={label} visible={showTooltip && !disabled} />

      {props.kind === 'link' ? (
        <a
          href={props.href}
          target={props.external ? '_blank' : undefined}
          rel={props.external ? 'noopener noreferrer' : undefined}
          aria-label={ariaLabel}
          className={commonClass}
          onFocus={(e) => {
            if (e.currentTarget.matches(':focus-visible')) {
              onFocusChange(true);
            }
          }}
          onBlur={() => onFocusChange(false)}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          disabled={disabled}
          aria-disabled={disabled || undefined}
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={commonClass}
          onFocus={(e) => {
            if (!disabled && e.currentTarget.matches(':focus-visible')) {
              onFocusChange(true);
            }
          }}
          onBlur={() => onFocusChange(false)}
        >
          {children}
        </button>
      )}
    </div>
  );
}
