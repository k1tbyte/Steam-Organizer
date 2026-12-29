// Script-driven animations read the same tokens as CSS (motion.css).
// `root`: where the tokens are, the shadow host in a content script's UI (the page's <html> has none).
function rootStyle(
    root: Element = document.documentElement,
): CSSStyleDeclaration {
    return getComputedStyle(root)
}

/** Milliseconds of a `--dur-*` token. */
export function durationToken(name: `--dur-${string}`, root?: Element): number {
    const value = rootStyle(root).getPropertyValue(name).trim()
    return Number.parseFloat(value) * (value.endsWith('ms') ? 1 : 1000)
}

export type MotionLevel = 'full' | 'reduced' | 'none'

/** The `data-motion` level on <html>; CSS uses the `motion-reduced:` / `motion-on:` variants and the kit's. */
export function motionLevel(): MotionLevel {
    if (typeof document === 'undefined') return 'full'
    const level = document.documentElement.dataset.motion
    return level === 'reduced' || level === 'none' ? level : 'full'
}

/** A `--ease-*` token as a Web Animations easing. */
export function easingToken(name: `--ease-${string}`, root?: Element): string {
    return rootStyle(root).getPropertyValue(name).trim()
}
