import { ViewTransition } from "react";

/**
 * Wraps a page's content so route changes cross-fade with a short rise
 * (the .page rules in globals.css). It belongs in each page.tsx, not in the
 * layout: layouts persist across navigations, so enter and exit never fire there.
 */
export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * Gives two elements on different routes one identity, so the browser morphs
 * one into the other: a project's title on a card becomes the case-study title.
 */
export function Shared({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
