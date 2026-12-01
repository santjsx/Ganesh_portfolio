"use client";

import { type CSSProperties, memo, type ReactNode, useCallback, useLayoutEffect, useMemo, useRef } from "react";

import type { IslandMetrics } from "./metrics";
import type { IslandPresentation } from "./types";

/** Named DOM nodes inside a layer that the frame loop positions or the renderer measures. */
export type SlotName =
  | "root"
  | "leading"
  | "trailing"
  | "attached"
  | "detached"
  | "splitAttachedLeading"
  | "splitAttachedTrailing"
  | "splitDetachedLeading"
  | "splitDetachedTrailing"
  | "expanded"
  | "expandedClip"
  | "expandedInner"
  | "expandedLeading"
  | "expandedCenter"
  | "expandedTrailing"
  | "expandedBottom";

export type RegisterLayerSlot = (key: string, slot: SlotName, element: HTMLElement | null) => void;

interface IslandLayerProps {
  layerKey: string;
  /** What this layer shows. */
  presentation: IslandPresentation;
  /** Collects slot nodes for the frame loop. */
  registerSlot: RegisterLayerSlot;
  metrics: IslandMetrics;
  /** Width the expanded regions lay out at. */
  expandedWidth: number;
  /** Leaving layers are hidden from assistive tech and can't take focus. */
  leaving: boolean;
}

// Slots start at the stage origin; the frame loop moves them with transforms every frame.
const slotBase: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  display: "flex",
  alignItems: "center",
  willChange: "transform, opacity, filter",
  transformOrigin: "50% 50%",
};

const expandedClipStyle: CSSProperties = { position: "absolute", inset: 0 };

/**
 * Text that outgrows a compact slot ends in an ellipsis instead of being cut by the pill's edge.
 * Other content is clipped at the slot's width (`metrics.compact.maxSlotWidth`).
 */
const fitText = (children: ReactNode, maxWidth: number) =>
  typeof children === "string" || typeof children === "number" ? (
    <span style={{ display: "block", maxWidth, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{children}</span>
  ) : (
    children
  );

const Slot = memo(function Slot({
  layerKey,
  name,
  registerSlot,
  style,
  children,
}: {
  layerKey: string;
  name: SlotName;
  registerSlot: RegisterLayerSlot;
  style: CSSProperties;
  children?: ReactNode;
}) {
  const refCb = useCallback(
    (element: HTMLElement | null) => {
      registerSlot(layerKey, name, element);
    },
    [layerKey, name, registerSlot],
  );
  return (
    <div data-slot={name} ref={refCb} style={style}>
      {children}
    </div>
  );
});

export const IslandLayer = memo(function IslandLayer({
  layerKey,
  presentation,
  registerSlot,
  metrics,
  expandedWidth,
  leaving,
}: IslandLayerProps) {
  const rootRef = useCallback(
    (element: HTMLDivElement | null) => {
      registerSlot(layerKey, "root", element);
    },
    [layerKey, registerSlot],
  );

  const rootStyle = useMemo<CSSProperties>(
    () => ({
      position: "absolute",
      inset: 0,
      pointerEvents: presentation.kind === "expanded" && !leaving ? "auto" : "none",
    }),
    [presentation.kind, leaving],
  );

  const root = (children: ReactNode) => (
    <div
      ref={rootRef}
      data-layer={presentation.kind}
      aria-hidden={leaving || undefined}
      inert={leaving}
      style={rootStyle}
    >
      {children}
    </div>
  );

  switch (presentation.kind) {
    case "idle":
      return root(null);
    case "compact": {
      const max = metrics.compact.maxSlotWidth;
      // Clipped across only, so rings and glows can still spill a little above and below.
      const style: CSSProperties = { ...slotBase, height: metrics.compact.height, maxWidth: max, overflowX: "clip" };
      return root(
        <>
          <Slot layerKey={layerKey} name="leading" registerSlot={registerSlot} style={style}>
            {fitText(presentation.leading, max)}
          </Slot>
          <Slot layerKey={layerKey} name="trailing" registerSlot={registerSlot} style={style}>
            {fitText(presentation.trailing, max)}
          </Slot>
        </>,
      );
    }
    case "minimal": {
      const box: CSSProperties = { ...slotBase, height: metrics.minimal.height };
      const split = presentation.split;
      // Both layouts render; the frame loop shows the split when it fits and `minimal` otherwise.
      return root(
        <>
          <Slot layerKey={layerKey} name="attached" registerSlot={registerSlot} style={box}>
            {presentation.attached}
          </Slot>
          {presentation.detached === undefined ? null : (
            <Slot layerKey={layerKey} name="detached" registerSlot={registerSlot} style={box}>
              {presentation.detached}
            </Slot>
          )}
          {split ? (
            <>
              <Slot layerKey={layerKey} name="splitAttachedLeading" registerSlot={registerSlot} style={box}>
                {split.attached.leading}
              </Slot>
              <Slot layerKey={layerKey} name="splitAttachedTrailing" registerSlot={registerSlot} style={box}>
                {split.attached.trailing}
              </Slot>
              <Slot layerKey={layerKey} name="splitDetachedLeading" registerSlot={registerSlot} style={box}>
                {split.detached.leading}
              </Slot>
              <Slot layerKey={layerKey} name="splitDetachedTrailing" registerSlot={registerSlot} style={box}>
                {split.detached.trailing}
              </Slot>
            </>
          ) : null}
        </>,
      );
    }
    case "expanded":
      // The content clip sits inside the layer's blur, so the blur softens the clip's cut too.
      return root(
        <Slot layerKey={layerKey} name="expandedClip" registerSlot={registerSlot} style={expandedClipStyle}>
          <ExpandedGrid
            layerKey={layerKey}
            presentation={presentation}
            registerSlot={registerSlot}
            metrics={metrics}
            expandedWidth={expandedWidth}
          />
        </Slot>,
      );
    default: {
      const exhaustive: never = presentation;
      return exhaustive;
    }
  }
});

type ExpandedPresentation = Extract<IslandPresentation, { kind: "expanded" }>;

// Sizes a region's content at its own width, up to its column's.
const intrinsic: CSSProperties = { width: "max-content", maxWidth: "100%" };
// Space between the expanded regions' columns.
const gap = 10;
const regionStyle: CSSProperties = { minWidth: 0, transformOrigin: "50% 50%" };
const leadingRegionStyle: CSSProperties = { ...regionStyle, gridArea: "leading", alignSelf: "center", justifySelf: "start" };
const trailingRegionStyle: CSSProperties = { ...regionStyle, gridArea: "trailing", alignSelf: "center", justifySelf: "end" };

/**
 * The expanded regions. Leading and trailing get equal columns as wide as the wider of the two,
 * so the center region keeps the island's centre line and takes the rest of the row (unless that
 * would cut the center short: then each side keeps its own width). A spanning bottom region
 * (`contain: inline-size`) never widens the side columns.
 */
const ExpandedGrid = memo(function ExpandedGrid({
  layerKey,
  presentation,
  registerSlot,
  metrics,
  expandedWidth,
}: {
  layerKey: string;
  presentation: ExpandedPresentation;
  registerSlot: RegisterLayerSlot;
  metrics: IslandMetrics;
  expandedWidth: number;
}) {
  const e = metrics.expanded;
  const hasBottom = presentation.bottom !== undefined && presentation.bottom !== null;
  const centerTop = Math.max(0, e.centerTop);
  const centerShift = ((e.padding.trailing ?? e.padding.side) - e.padding.side) / 2;
  const inner = useRef<HTMLDivElement | null>(null);
  const leading = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const trailing = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    // Batch DOM writes before reads so all 3 wrappers settle in a single layout pass,
    // and apply gridTemplateColumns directly to avoid a synchronous second React commit.
    const measure = () => {
      const innerEl = inner.current;
      if (!innerEl) return;
      const els = [leading.current, trailing.current, center.current] as const;
      const caps = els.map((el) => (el ? el.style.maxWidth : ""));
      for (const el of els) {
        if (el) el.style.maxWidth = "none";
      }
      const l = els[0] ? Math.ceil(Number.parseFloat(getComputedStyle(els[0]).width) || 0) : 0;
      const t = els[1] ? Math.ceil(Number.parseFloat(getComputedStyle(els[1]).width) || 0) : 0;
      const c = els[2] ? Math.ceil(Number.parseFloat(getComputedStyle(els[2]).width) || 0) : 0;
      const room = innerEl.clientWidth - 2 * gap;
      for (let i = 0; i < els.length; i += 1) {
        const el = els[i];
        if (el) el.style.maxWidth = caps[i];
      }
      const side = Math.max(l, t);
      const next = c + 2 * side <= room ? `${side}px minmax(0, 1fr) ${side}px` : `${l}px minmax(0, 1fr) ${t}px`;
      if (columnsRef.current !== next) {
        columnsRef.current = next;
        innerEl.style.gridTemplateColumns = next;
      }
    };
    measure();
    let live = true;
    void document.fonts?.ready.then(() => {
      if (live) measure();
    });
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    for (const element of [inner.current, leading.current, center.current, trailing.current]) if (element) observer.observe(element);
    return () => {
      live = false;
      observer.disconnect();
    };
  }, []);

  const innerRef = useCallback(
    (element: HTMLDivElement | null) => {
      inner.current = element;
      registerSlot(layerKey, "expandedInner", element);
    },
    [layerKey, registerSlot],
  );
  const leadingRef = useCallback(
    (el: HTMLDivElement | null) => registerSlot(layerKey, "expandedLeading", el),
    [layerKey, registerSlot],
  );
  const centerRef = useCallback(
    (el: HTMLDivElement | null) => registerSlot(layerKey, "expandedCenter", el),
    [layerKey, registerSlot],
  );
  const trailingRef = useCallback(
    (el: HTMLDivElement | null) => registerSlot(layerKey, "expandedTrailing", el),
    [layerKey, registerSlot],
  );
  const bottomRef = useCallback(
    (el: HTMLDivElement | null) => registerSlot(layerKey, "expandedBottom", el),
    [layerKey, registerSlot],
  );

  const outerStyle = useMemo<CSSProperties>(
    () => ({
      ...slotBase,
      display: "block",
      width: expandedWidth,
      boxSizing: "border-box",
      padding: `${e.padding.top}px ${e.padding.trailing ?? e.padding.side}px ${e.padding.bottom}px ${e.padding.side}px`,
      transformOrigin: "50% 0",
    }),
    [expandedWidth, e.padding.top, e.padding.trailing, e.padding.side, e.padding.bottom],
  );

  const centerStyle = useMemo<CSSProperties>(
    () => ({
      ...regionStyle,
      gridArea: "center",
      alignSelf: "center",
      width: "100%",
      position: "relative",
      left: centerShift,
      paddingTop: centerTop,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }),
    [centerShift, centerTop],
  );

  const bottomStyle = useMemo<CSSProperties>(
    () => ({ ...regionStyle, gridArea: "bottom", alignSelf: "stretch", paddingInline: e.bottomInset, contain: "inline-size" }),
    [e.bottomInset],
  );

  return (
    <Slot layerKey={layerKey} name="expanded" registerSlot={registerSlot} style={outerStyle}>
      <div
        data-slot="expandedInner"
        ref={innerRef}
        style={{
          display: "grid",
          gridTemplateColumns: "max-content minmax(0, 1fr) max-content",
          gridTemplateAreas: hasBottom ? '"leading center trailing" "bottom bottom bottom"' : '"leading center trailing"',
          columnGap: gap,
          rowGap: hasBottom ? e.rowGap : 0,
          alignItems: "center",
        }}
      >
        <div data-slot="expandedLeading" ref={leadingRef} style={leadingRegionStyle}>
          <div ref={leading} style={intrinsic}>
            {presentation.leading}
          </div>
        </div>
        <div data-slot="expandedCenter" ref={centerRef} style={centerStyle}>
          <div ref={center} style={intrinsic}>
            {presentation.center}
          </div>
        </div>
        <div data-slot="expandedTrailing" ref={trailingRef} style={trailingRegionStyle}>
          <div ref={trailing} style={intrinsic}>
            {presentation.trailing}
          </div>
        </div>
        {hasBottom ? (
          <div data-slot="expandedBottom" ref={bottomRef} style={bottomStyle}>
            {presentation.bottom}
          </div>
        ) : null}
      </div>
    </Slot>
  );
});
