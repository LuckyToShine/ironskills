# Two scenes joined by one seam

A complete `index.html` for a 4 second film. Scene A runs until the seam ends at 2.3 s, and scene B starts at 2 s, when the seam starts. The block sits above both for those 18 frames.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Two scenes, one seam</title>
    <script src="vendor/gsap.min.js"></script>
    <style>
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #000; }
      .scene { position: absolute; inset: 0; display: grid; place-items: center; font: 400 160px "Archivo Black", sans-serif; }
      #scene-a { z-index: 1; background: #0b1020; color: #f6ead7; }
      #scene-b { z-index: 2; background: #f6ead7; color: #17302f; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="4" data-fps="60" data-width="1920" data-height="1080">
      <!-- A runs until the seam ends. B starts when the seam starts, stacked above A. -->
      <div id="scene-a" class="clip scene" data-layout-allow-occlusion data-start="0" data-duration="2.3" data-track-index="1"><span id="a-text" data-layout-allow-occlusion>First shot</span></div>
      <div id="scene-b" class="clip scene" data-layout-allow-occlusion data-start="2" data-duration="2" data-track-index="2"><span id="b-text" data-layout-allow-occlusion>Second shot</span></div>
      <!-- The seam: above both scenes, for exactly the overlap. 18 frames / 60 = 0.3 s. -->
      <div id="fx-1" data-composition-id="fx-1" data-composition-src="compositions/radial-ink-bloom.html"
           data-start="2" data-duration="0.3" data-track-index="3" data-width="1920" data-height="1080"
           data-from="#scene-a" data-to="#scene-b" data-seed="7" style="z-index: 10"></div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#a-text", { x: 80 }, { x: 0, duration: 2.3, ease: "power2.out" }, 0);
      tl.fromTo("#b-text", { x: 120 }, { x: 0, duration: 1.6, ease: "power2.out" }, 2);
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
```

Scenes can also be sub-compositions mounted with `data-composition-src`. `hyperframes/index.html` in the Hyperbloom repo does that with all eight presets.
