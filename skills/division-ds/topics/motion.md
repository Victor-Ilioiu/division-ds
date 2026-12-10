# Division DS: motion

> Load when animating anything yourself. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Motion.** The components animate themselves, and the shell animates a route change. The classes
in `src/styles/motion.css`: `anim-snap-in` for an element arriving, `anim-draw-on` for a
hairline, `anim-arrive` or `anim-list-in` for content that replaces a placeholder,
`anim-value-switch` for a changed value. The tokens: `--duration-fast` for hover,
`--duration-base` by default, `--duration-slow` for a larger change, `--ease-snap`.
- **MUST** · Stop anything you animate yourself under `prefers-reduced-motion` (`motion-reduce:` in Tailwind). (division-ds#reduced-motion)
- **SHOULD** · Animate a screen with the classes and tokens above. (division-ds#motion-classes)
- **SHOULD NOT** · Add keyframes of your own to a screen. (division-ds#no-own-keyframes)
- **MUST NOT** · Make anything move on its own, such as autoplay. (division-ds#no-autoplay)
