# Round-1-Task

Hero section from the design screenshot, built in Next.js.

## Setup

```bash
npm install
npm run dev
```

Runs on localhost:3000.

## Notes

`FloatingCard` handles the four pills (color/icon/label/rotation as props).
The John Doe card didn't fit that shape — different content, no icon, needs
an avatar — so it's a separate `variant="portal"` branch in the same
component instead of forcing it into the pill props.

Rotation is done with Tailwind's `rotate-[Xdeg]` on each card rather than
inline styles or JS, so it stays pure CSS. Icons are passed as a string
("billing", "matters"...) and looked up inside the component — passing the
icon component itself as a prop broke because you can't hand a function from
a server component to a client component across the RSC boundary.

Dark mode is just a class toggle on `<html>`, no library. Animations are CSS
keyframes for the floating motion + Framer Motion for the entrance, kept
minimal since too much of it looks off.

Positions/rotation angles were eyeballed against the screenshot, not exact
pixel values.
