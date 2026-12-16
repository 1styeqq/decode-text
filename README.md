# decode-text

a text that scrambles through random glyphs and settles on the real words. built on gsap. no css needed.

## what you need

- react
- gsap

## use it

copy the `src/` folder into your project, then:

```jsx
import DecodeText from "./DecodeText.jsx";

<DecodeText text="hello, world" tagName="h1" duration={1.2} />
```

## props

- `text`: the final text.
- `tagName`: element to render, default `span`.
- `glyphs`: the characters to scramble through.
- `glyphClassName`: class for the scrambling glyphs, so you can style them.
- `duration`, `delay`: seconds.
- `animateOnMount`: set `false` to show the final text on the first render.
- `ariaHidden`: set `true` if the scramble is only decoration and a separate label exists.

## notes

- with `prefers-reduced-motion`, the final text shows at once.
- the element keeps `aria-label` set to the final text by default.

## license

mit
