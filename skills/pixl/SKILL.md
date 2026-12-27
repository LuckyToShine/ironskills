---
name: pixl
description: "Design and review low-resolution pixel art (320x180, 480x270, 640x360) with Sabotage-style lighting, clear value separation, simple silhouettes, and practical surface detail. Use when designing, critiquing, remastering, or coding pixel art scenes, sprites, tilesets, hub art, UI, or pixel-art prompts for games like THORN, or when the user invokes /pixl or @pixl. Do not use for high-resolution illustration, photo editing, vector logos, or web UI styling."
license: MIT
---
# Pixl

Build low-resolution pixel art so any single frame looks finished enough to use as a desktop wallpaper. Focus on clear shapes, good lighting, and readable scenes before adding small detail.

## When to Use

- Designing, reviewing, or remastering pixel art scenes, backgrounds, hubs, or tilesets.
- Writing pixel-art code such as Rust `PixelCanvas`, shaders, or pixel SVGs.
- Picking palettes, lighting moods, water effects, or UI framing for retro games.
- Writing pixel-art prompts for image generators or coding agents.

## Core Rules

### 1. Pick a clean 16:9 grid
Use a single native resolution that scales cleanly to 1080p, 1440p, and 4K with nearest-neighbor scaling, like `480x270` or `640x360`. Keep the same pixel size across tiles, props, sprites, and effects.

### 2. Separate depth with brightness
Keep distant backgrounds dark and low contrast using deep blues, purples, or muted teals so the player can rest their eyes. Keep walkable floors calm in mid-to-low contrast with gentle repeating patterns such as cracked stone, worn wood planks, or shallow water. Save the brightest highlights and strongest colors for characters, interactive props, hazards, and light sources.

### 3. Light the scene like a painter
Shift shadows toward cool blues, purples, or slates instead of dull gray or flat black. Put hard cast shadows under characters, pillars, and props so they sit firmly on the ground. Let glowing objects like lanterns, crystals, runes, and spells tint the nearby stone and characters. Use softer darker shades of the same color for inside lines, and save near-black outlines for the outer edge where a shape needs to stand out from the background.

### 4. Use asymmetric shapes and clean clusters
Frame each scene with uneven cliffs, overhangs, ledges, or prow curves that lead the eye toward the main subject. Group pixels into clear clusters and flat planes. Skip noisy 1-px speckles, huge areas of flat checkerboard dithering, and ruler-straight bars unless something is meant to look machine-made. Break straight edges with small chips, cracks, tufts, or foam lines so surfaces look weathered.

### 5. Put detail around the edges
Cluster small props like crates, barrels, ropes, corals, and trim near walls and corners. Leave the middle open so characters and movement stay easy to read. Keep ambient animation calm and directional, like drifting dust, slow water ripples, shoreline foam, swaying cloth, or gentle lantern flicker.

### 6. Match the UI to the world
Keep HUD elements small and tucked into corners with clear bars and short labels. Use the same pixel scale and palette family as the game world so menus look like part of the scene.

## Review Checklist

1. Squint at a thumbnail: do the character, focal props, and floor read right away?
2. Brightness check: are the brightest pixels only on focal points, rims, and lights?
3. Shadow check: do shadows look cool and colored instead of flat black or gray?
4. Grounding check: do characters and props sit solidly on surfaces with cast shadows?
5. Edge check: are there stray orphan pixels, awkward touching lines, or text overlapping bright art?

## Gotchas

- More pixels will not fix weak brightness separation. A busy `640x360` scene reads worse than a clean `320x180` scene.
- Do not draw black or void-dark lines inside bright snow, ice, clouds, or lit stone.
- When drawing pixel art in procedural code, focus on clear value zones, curved organic silhouettes, and tinted light pools instead of plain polygon fills.
- In modern retro engines, combine hand-made pixel sprites and tiles with real-time lights, normal maps, cast shadows, and water refraction shaders when the engine supports them.
