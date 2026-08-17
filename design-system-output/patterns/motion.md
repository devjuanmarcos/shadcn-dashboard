# Motion and interaction inventory

## Dependencies

- `motion` is used for the sidebar navigation hover background.
- `framer-motion` is used by animated table, animated placeholder input, list animation, and file-upload motion components.
- Recharts supplies chart rendering and chart transitions.
- Tailwind utilities provide CSS transitions, transforms, and the scroll animation token.

## Observed motion patterns

| Pattern | Source | Behavior |
| --- | --- | --- |
| Shared hover background | `src/layouts/full/vertical/sidebar/nav-items/index.tsx` | `layoutId="nav-hover-bg"`, opacity enter/exit, spring stiffness 400/damping 35 |
| Animated table reveal | `src/components/animated-components/animated-table.tsx` | motion wrappers, `useInView`, row/table entrance |
| Placeholder rotation | `src/components/animated-components/animatedinput-placeholder.tsx` | `AnimatePresence mode='wait'` and animated text replacement |
| List reveal | `src/components/animated-components/list-animation.tsx` | `useInView` and staggered list item entrance |
| File upload transition | `src/components/animated-components/file-uploadmotion.tsx` | hover variant, shared `layoutId`, file state transition |
| Navigation transition | sidebar nav item | CSS transition utilities plus motion overlay |
| Continuous scroll | `src/css/globals.css` | `--animate-scroll` with configurable duration/direction |

## Motion gaps

- No complete global motion token policy is documented.
- The harvest did not yet verify reduced-motion behavior visually.
- The application carries both `motion` and `framer-motion`; the design system should define ownership and bundle policy.
- Interactive states need visual evidence for timing, geometry, and layout shift.
