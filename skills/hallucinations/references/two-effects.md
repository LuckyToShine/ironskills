# One film, two effects

A complete `index.html` for a 4 second film: a HUD close-up with a sweep, then burning letters that go up in flames. It expects `lib/` and `vendor/` as set up in the skill. The subject is a stand-in. Replace it with your model and keep the anchors on its joints.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Two effects</title>
    <style>
      html, body { margin: 0; background: #000; }
      #root { position: relative; width: 540px; height: 540px; overflow: hidden; background: #000; }
      #stage { display: block; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="4" data-width="540" data-height="540" data-fps="60">
      <canvas id="stage"></canvas>
    </div>
    <script src="./vendor/three.min.js"></script>
    <script src="./vendor/gsap.min.js"></script>
    <script src="./lib/core/clock.js"></script>
    <script src="./lib/core/pixel-type.js"></script>
    <script src="./lib/core/camera-fx.js"></script>
    <script src="./lib/core/line-art.js"></script>
    <script src="./lib/effects/hud-cutin.js"></script>
    <script src="./lib/effects/silhouette-rays.js"></script>
    <script src="./lib/effects/halftone-type.js"></script>
    <script src="./lib/effects/flame-dissolve.js"></script>
    <script>
      const H = Hallucinations, DURATION = 4;
      const size = Math.round(540 * devicePixelRatio); // 1080 with --resolution square
      const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("stage"), preserveDrawingBuffer: true });
      renderer.setPixelRatio(1);
      renderer.setSize(size, size, false);
      renderer.shadowMap.enabled = true;
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);

      // Stand-in subject: a 5.6 unit column with a head.
      const object = new THREE.Group(), skin = new THREE.MeshStandardMaterial({ color: 0xc9ccd4 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.35, 4.4, 24), skin);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 16), skin);
      body.position.y = 2.2; head.position.y = 5.1;
      object.add(body, head);
      scene.add(object);
      const at = (x, y, z) => new THREE.Vector3(x, y, z);
      const anchors = {
        crown: at(0, 5.6, 0), head: at(0, 5.1, 0), heart: at(0, 3.8, 0.4),
        handL: at(0.5, 2.9, 0), handR: at(-0.5, 2.9, 0), wristL: at(0.5, 3.1, 0), wristR: at(-0.5, 3.1, 0),
        footL: at(0.2, 0.1, 0), footR: at(-0.2, 0.1, 0),
      };
      const state = { t: 0, pos: at(0, 0, 0), heading: 0, anchors };
      const subject = {
        object,
        pose(t) { state.t = t; object.rotation.y = 0.4 * Math.sin(t * 1.5); object.updateMatrixWorld(true); return state; },
      };

      const score = H.createScore({
        duration: DURATION,
        shots: [
          { id: "scan", start: 0, fx: "hud", hud: "targets", targets: [{ anchor: "crown", label: "HEAD", sub: "SENSOR" }, { anchor: "heart", label: "CORE" }], words: [{ text: "SCAN", look: "press" }] },
          { id: "sweep", start: 1, fx: "hud", hud: "sweep" },
          { id: "light", start: 2, fx: "rays", rays: "noir", move: { az: [14, 4], h: 3.3, y: 2.9 }, words: [{ text: "LIGHT" }],
            burn: { from: 80, word: "LIGHT", rect: [48, 1032, 256, 976] } }, // frames after the cut, black on the last one
        ],
      });

      const passes = H.createPasses({ THREE, renderer, size }), post = H.createPost({ THREE, renderer, size, passes });
      const shared = { THREE, renderer, scene, size, passes, subject, score };
      const rig = H.createCameraRig({ THREE }), lights = H.createLightRig({ THREE, scene });
      const type = H.createHalftoneType({ THREE, renderer, size, passes });
      const FX = { hud: H.createHudCutin({ ...shared, type }), rays: H.createSilhouetteRays({ ...shared, shots: ["light"] }) };
      const fire = H.createFlameDissolve({ THREE, renderer, size, passes });

      function renderAt(time) {
        const ctx = score.at(time), fx = FX[ctx.shot.fx], now = subject.pose(ctx.t);
        rig.apply(ctx, camera, now, ctx.shot.move);
        if (fx.applyCamera) fx.applyCamera(ctx, now, camera);
        lights.update(camera, now, fx.look ? fx.look(ctx) : undefined);
        fx.render(ctx, now, camera, post.main);
        fire.render(ctx, post.main);
        post.finish({ f: ctx.f });
      }

      // HyperFrames seeks this timeline. It only carries the time.
      const clock = { t: 0 }, timeline = gsap.timeline({ paused: true });
      timeline.to(clock, { t: DURATION, duration: DURATION, ease: "none", onUpdate: () => renderAt(clock.t) });
      window.__timelines = window.__timelines || {};
      window.__timelines.main = timeline;
      window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
      renderAt(0);
    </script>
  </body>
</html>
```
