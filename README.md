# RehabTara — Shoulder Recovery

Clinic-connected MSK rehabilitation web prototype. This standalone static export includes the approved aqua/mint RehabTara logo, patient assessment and care plan, clinician workspace, camera/simulated exercise sessions, passive experimental movement-quality and fatigue summaries, chat interface and illustrated video walkthroughs.

## Deploy to Vercel

1. Extract this ZIP.
2. Push the contents of the extracted project folder (including index.html and vercel.json) to your GitHub repository.
3. In Vercel, import the repository as a new project.
4. Choose the **Other** framework preset; leave the build and install commands empty and use `.` for the output directory. The included vercel.json serves the root files.
5. Click Deploy and open your new HTTPS deployment.

Alternatively, with Node.js and the Vercel CLI available, open a terminal in the extracted project and run:

```shell
npx vercel --prod
```

Vercel will prompt for account authentication and project setup. No API keys or environment variables are needed for this static prototype.

## Run locally

Using Python:

```shell
python -m http.server 8000
```

Visit http://localhost:8000. Use localhost or an HTTPS deployment for camera permissions; do not open index.html directly from the file system.

## Sample sign-in

| Workspace | Email | Password |
|---|---|---|
| Patient | patient@rehabtara.demo | tara-demo |
| Clinician | clinician@rehabtara.demo | tara-demo |

## Project files

- index.html — HTML entry point
- style.css — Responsive layout and visual design
- app.js — JavaScript UI, sample data, local persistence, exercise session and metrics, clinic workflow
- rehabtara-logo.png — Approved transparent wordmark
- rehabtara-mark.png — Companion icon and favicon
- rehabtara-home-recovery.webp — Recovery illustration
- demo-*.mp4 — Short illustrated exercise walkthroughs
- vercel.json — Static deployment and same-origin camera permissions

## Camera and prototype limitations

Camera tracking uses a pinned MediaPipe JavaScript runtime loaded from jsDelivr or unpkg and a pose landmark model hosted by Google. It requires internet connectivity, a supported browser, a functioning webcam and browser permission. If tracking cannot initialize, use the in-app simulation, which is separate from camera-based tracking. The browser processes camera images locally.

This is a presentation prototype, not a production medical application. Sample sign-in is not secure authentication; the patient and clinician experiences share local browser storage, not a database or real accounts. Tara responses and seeded records are local prototype behavior. Clinical movement scores, fatigue estimates and adaptive recommendations are not clinically validated. Do not enter real patient information or use the prototype to make clinical decisions. For production, integrate secure server authentication, consent, a database, real clinician messaging, validated metrics and clinician-approved protocols.

Original hosted portal is unchanged. The standalone camera link uses the current deployment origin, so it will work with your new Vercel domain.

## Wrist-contact game update

- After the camera and pose model initialize, the balloon appears immediately.
- Only contact between the tracked wrist and the visible balloon counts as a pop. No arm-straightness, angle, hold, calibration, starting-position or return-to-start check blocks the game.
- The target stays visible if tracking temporarily disappears. It moves to a new position after a hit, not on each frame.
- No automatic rest or recovery-test overlays interrupt the game. The assigned set/repetition count still determines when the session finishes. Pause and Stop are available at all times during play.
- Camera tracking is optional for the demonstration; the simulation can be played by clicking or tapping balloons.
- Camera-derived movement estimates are recorded only if enough pose samples exist. No accurate physiological fatigue or recovery measurement is implied; recovery score is unmeasured in touch-only mode. Wrist-contact practice does not verify prescribed exercise form or clinical repetitions, so use this only as a prototype demo, not as clinical treatment.
