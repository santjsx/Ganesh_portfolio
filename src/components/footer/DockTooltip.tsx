interface DockTooltipProps {
  label: string;
  visible: boolean;
}

export function DockTooltip({ label, visible }: DockTooltipProps) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      data-visible={visible ? 'true' : 'false'}
      className="apple-dock-tooltip"
    >
      {label}
    </span>
  );
}
