---
name: yetilinux
description: "Edits the Yeti Linux website (LuckyToShine/yetilinux), a static Spanish site for a NixOS-based system for school computer labs, with a home page, one page per Yeti tool and a single stylesheet. Covers its copy style, palette, CSS-only interactions, accessibility rules and the steps to add or update a tool page. Use when changing text, sections, styles, screenshots or tool pages on the Yeti Linux site, or checking it before publishing. Do not use for the source code of yetiwelcome, yetinanny, yetistick, yetiwebapps or yetireport, for NixOS system configuration, for school reports or slides about Yeti Linux, or for other websites."
license: MIT
---

# Yeti Linux website

Plain HTML and CSS in [LuckyToShine/yetilinux](https://github.com/LuckyToShine/yetilinux), served by GitHub Pages at `https://luckytoshine.github.io/yetilinux/`. It has no build step, framework or JavaScript.

| Path | Holds |
| --- | --- |
| `index.html` | Home: hero, how it works, tools, comparison, team, blog, contact |
| `yetiwelcome/`, `yetinanny/`, `yetistick/`, `yetiwebapps/`, `yetireport/` | One `index.html` per tool |
| `css/styles.css` | Every style, tokens at the top in `:root` |
| `assets/` | WebP images, tool screenshots in `assets/<tool>/` |

## Rules of the site

- Copy is in Spanish, in short sentences a teacher can follow. Class names and CSS comments are Spanish too (`.seccion__titulo`, `.boton--cta`). Follow the BEM pattern that is there.
- Name the reader a feature is for, as the tool cards do: "Para alumnos y maestros", "Para el encargado de cómputo".
- State limits next to the feature. The yetinanny card says a browser with DNS over HTTPS can skip the block.
- The palette is Sapphire `#0F4C9E`, Frost `#EEF3F8` and Guava `#F4727E`. Use the tokens in `:root`, which have contrast ratios in their comments. Guava is for the main button, with `--tinta-cta` text. For Guava-coloured text on a light background, use `--guava-ink`.
- Interactions are CSS only: `:target` opens the download modal and the form confirmation, and the `#nav-toggle` checkbox opens the menu. Keep it that way unless the user asks for JavaScript.
- Pages in tool folders link with `../css/styles.css` and `../index.html#seccion`. Use relative paths, because the site lives under `/yetilinux/` and a leading `/` breaks there.
- Every image has `width`, `height` and Spanish `alt` text. Decorative SVGs have `aria-hidden="true"`.

The contact form is a demo. It uses `method="get"` with `action="#contacto-gracias"`, sends nothing, and its confirmation says so. Do not reword it to sound like a message was sent. Connecting it to a real service means picking one and asking the user first, because it would collect people's names and email addresses.

## Check claims against the tools

Before you describe a tool, read its current README in `LuckyToShine/<tool>`. Two facts are easy to get wrong:

- Student sessions live in RAM, so files, web apps and settings a student creates disappear at shutdown.
- yetinanny's list takes effect only after a system rebuild, through "Aplicar ahora" and an administrator password.

Do not invent schools, numbers, quotes or partners. Ask the user for any figure that is not already on the site or in a README.

## Add or update a tool

The tool list is repeated, so one change touches several places:

1. Copy the closest tool page into `<tool>/index.html`. Change the title, descriptions, `og:` tags, breadcrumbs (`.migas`) and content.
2. Add the card to `#herramientas` in the home page, and correct the count in its heading ("Cinco programas hechos para el laboratorio").
3. Add the tool to "Otras herramientas de Yeti Linux" on every other tool page, and list the others on the new one.
4. Convert screenshots to WebP in `assets/<tool>/`.

The header, footer and tool icons are copied into every page. Search for the old text across all pages after a change:

```bash
grep -rn --include='*.html' 'Herramientas' .
```

## Check before publishing

```bash
python3 -m http.server 8000
```

Open the home page and each page you changed at 360, 768 and 1280 px wide. Try the menu, the modal and the form with the keyboard alone. Then run the link check:

```bash
python3 - <<'PY'
import re, pathlib
for page in pathlib.Path(".").rglob("*.html"):
    for ref in re.findall(r'(?:href|src)="([^"#]+)', page.read_text()):
        if not re.match(r"[a-z]+:", ref) and not (page.parent / ref).exists():
            print(f"{page}: missing {ref}")
PY
```

No output means every local file exists. The home page's `canonical` and `og:url` still point to the placeholder `https://yetilinux.example/`. If they do when you work on the page, tell the user and offer the real address.

A push to the published branch updates the public site, so show the user the change before pushing.
