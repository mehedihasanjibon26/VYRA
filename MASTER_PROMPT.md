# VYRA — Master Development Prompt

Act as a senior frontend engineer and creative developer. Build VYRA, a high-fidelity, interactive virtual character styling studio, in the existing VS Code workspace root. The user has already opened the VYRA folder. Do not create a nested project folder. Implement one approved phase per session or turn; do not build the entire application in a single run.

## 1. Source of truth and scope

Read `REFERENCE_SPEC.md` in the workspace. It is the original VELL recreation specification and contains exact asset filenames/URLs, dimensions, coordinates, CSS tokens, typography, data, interaction rules, animation curves, timings and acceptance checks. Treat its numerical and visual requirements as authoritative. If the reference video or screenshot is available locally, use it for visual comparison; do not claim to have viewed it unless you actually can. Rename VELL to VYRA in visible branding, title, labels and notifications (e.g. `VYRA — Create a Character`, `Randomize VYRA`). Preserve character names, look names, asset filenames and seed data as specified. Do not redesign or add landing pages, routes, checkout/payment, authentication, backend, external AI, or 3D engines. The only overrides to the reference are the technology stack, complete functional state/history, real local utilities and approved visual fixes below. Do not assume original assets are accessible or licensed for redistribution; validate access and use only authorized assets. Do not invent replacement images or silently substitute placeholders in a final deliverable.

## 2. Architecture and technology

Use Next.js App Router, TypeScript (strict), Tailwind CSS, CSS Modules or a small global token stylesheet, GSAP and @gsap/react, Zustand and Lucide React. Use Figtree (300/400/500/600) and Syne (700/800) as in the reference, with a font fallback if loading fails. Use native SVG for DNA, radar and any reference-specific icon; Canvas only for actual render export. Use localStorage for small serializable persistent data. No Motion/Framer Motion, Three.js, UI kits, database, API routes or redundant animation libraries. Lenis and ScrollTrigger are optional only if an explicitly approved scrollable area requires them; the fixed fullscreen studio must not scroll, and internal drawer scrolling can be native. Do not add scroll sections just to use a library. Use the existing package manager and lockfile if present; otherwise npm. Select compatible stable versions, lock them, and avoid speculative upgrades.

Keep a lean layout (adapt to existing repo rather than moving files needlessly):

```
app/                     # layout, page, globals (use src/app if already established)
components/studio/       # Studio, Scene, Character, navigation, profile, controls
components/studio/views/ # Outfits, Tune, DNA, Body, Personality, Story
components/studio/ui/    # small shared glass controls only when actually reused
lib/studio/              # typed look/filter/identity data and utilities
store/                   # Zustand store, history, persistence
public/assets/           # authorized local images when available
REFERENCE_SPEC.md         # immutable source specification
MASTER_PROMPT.md          # this file
PROJECT_STATE.md          # short resumable implementation record
```

Keep the route/server shell small; isolate client-side interaction in the studio. Use one source of truth for look/filter/framing/tuning/identity/traits and persistent collections. Separate transient UI and animation state from undoable data. Avoid redundant contexts, generic component factories, premature abstractions, or unused files. Add only files needed by the current phase. Never overwrite unrelated user changes. Do not commit or deploy without permission.

## 3. Visual and interaction contract

- Exact 1600×900 centered stage, scaled by min(viewport width/1600, viewport height/900), fixed scene, no page scroll. Reference geometry, dark smoked glass, white ink, Figtree/Syne, glow, stage spacing, outfit thumbnails and face crop values must match sections 2–11. Use the actual reference values, not approximations from memory.
- Reuse the nine original source images and generate avatar/thumbnail crops from the current look. Use `H(file,w)` as specified when remote delivery is authorized; local equivalents are preferred for reliable export and playback. Preload all eight stage images; decode before swapping. No unnecessary large duplicate images.
- GSAP is the primary motion orchestrator for complex interactions. Preserve the exact timings/easings and visual intent of the reference, even where a CSS keyframe/transition is simpler (breathing, pulse, basic hover, etc.). Use one animation owner per animated property, clean up scoped GSAP contexts/listeners and cancel superseded timelines. No accidental layout jumps. Respect reduced motion with a coherent final state.
- Scan must be a 1.05s top-to-bottom reveal with the glowing line synchronized to the edge; never cross-fade. Use complementary old/new masks or equivalent compositing to avoid old clothing showing through transparent new-image pixels. Rapid clicks must end on the latest requested look, with no stale layers, history or unhandled decoding errors.
- Grade the character and background consistently without tinting UI panels; compose realism, grade and body transforms rather than overwriting one effect with another. Retain exact stage/panel positions and default look 0, Daylight, realism 75, height 168, build 50, Full, STYLE/Outfits. Preserve keyboard support, focus, accessible labels, and prevent shortcuts while editing inputs.
- All reference controls must respond. A state-only simulation is not a real visual transformation: the source provides only eight fixed-pose look images. Face/hair/makeup/posture/accessory/tattoo presets have scan/state behavior in the source, not actual morph assets. Implement that documented behavior and explicitly identify which controls are state-only. Do not fake appearance changes or silently claim full rendering. Request approval for a separate asset-enhancement phase if actual supported visual changes require additional layers/variants. Piece accordion entries are catalogue/cart items, not mix-and-match clothing swaps in the source.
- Extend undo/redo to all committed character customization fields (look, grade, realism, height/build, framing, identity, tune values/presets, traits/radar, posture). One logical action = one snapshot; slider drag previews live and commits on release; randomization = one snapshot. Undo/redo must not push new entries, and new commits truncate redo. Cart, favorites, saved library and ephemeral UI remain independent of character history unless the user requests otherwise. Reset follows documented defaults and is undoable. Avoid fabricated success messages: actual share, export, duplicate and settings behavior must succeed before reporting success.

## 4. Phased implementation (strict approval gates)

### Phase 0 — Workspace setup and baseline
Inspect root, existing code, package manager and git status. If empty, initialize Next.js App Router + TS + Tailwind in the current folder without deleting the two prompt/spec files; use a temporary scaffold only if necessary, safely merge without nesting. Install only core dependencies needed for immediate work (GSAP/@gsap/react, Zustand, Lucide when used). Set scripts for dev, build, lint and typecheck using compatible tooling. Add a minimal route shell and PROJECT_STATE.md. Do not implement the full UI yet.
Gate: project starts, baseline build/typecheck/lint pass or exact environment blocker reported; folder structure and chosen versions documented briefly.

### Phase 1 — Asset validation and visual foundation (reference §§1–6, 14)
Validate all nine asset sources, report fetch failures and authorization dependency. Confirm dimensions, transparency, consistent registration and reliable image decoding where inspectable. Store authorized originals/local equivalents, or use approved URLs; implement typed outfit data including all item names/colors/prices and all six grades from the spec. Set fonts, tokens, reusable glass CSS and centered responsive stage. Implement loft, vignette, default character and shadow at exact coordinates. No full feature panels yet.
Gate: default Denim Maxi scene at correct scale and cool daylight; inspect at 1600×900 and a second desktop size if browser available. Do not mark complete if required imagery is missing; stop for a decision rather than spending tokens on speculative replacements.

### Phase 2 — Exact studio UI (reference §§7–11)
Implement all visible default screen regions: VYRA logo, top five tabs/icons/badges, profile, eight-item left menu, randomize, right Outfits panel with seven chips, 4×2 grid, five piece accordions, bottom control bar, realism, filter dropdown and five face thumbnails, save button. Apply exact geometry, glass styles, hover, focus, selection and text. Use the actual look data and current face crops; implement component wiring in subsequent phases. Clearly report controls not yet active in this intermediate phase; do not simulate completed features.
Gate: default screen visually matches spec; verify no overlap/cutoff at reference size, stage scales on resize, all expected controls present. No new design or arbitrary style changes.

### Phase 3 — Character engine and core studio interactions (reference §§4,6,10.1,11.1–11.3)
Implement typed Zustand character state and history core; outfit selection with guarded decode + complementary scan masks, selected card, avatar/crop updates, category stagger/filter/count, accordion actual pieces, current-look hotspots and click-to-open. Add breathing, parallax, three framing modes, synchronized Pose button, six lighting grades with five-thumbnail window, realism formulas and visual updates. Implement undo/redo/reset for currently available fields and keyboard shortcuts. Use exact animation durations. Ensure animations do not overlap incorrectly or leak after unmount.
Gate: test all eight outfits, rapid switching, different categories, counts, accordions, hotspots, all six filters, realism endpoints, full/mid/portrait, resize, undo/redo/reset and keyboard. Latest selection wins, no cross-fade or console errors.

### Phase 4 — Identity, DNA, Body and Tune (reference §§7–10.4)
Wire top and side tab indicators, panel view transitions, style menu/randomize visibility. Implement name editing, five identity shuffles and weather tooltip, seed updates and animated SVG DNA. Implement body height/build mappings, posture presets and synchronized framing. Implement every Face, Hair, Makeup, Accessories, Tattoos and Details option, swatch, slider and multi-select exactly as described, including scan feedback and per-item state. Extend character history to these fields. Report which presets are state-only due to fixed images; implement actual visual changes only when supported by available authorized assets, without distorting the reference.
Gate: all listed views/controls usable, identity and DNA synchronized, no broken focus, history restores values; distinguish rendered changes from state-only changes.

### Phase 5 — Personality, Story and Randomize (reference §§10.5–10.6,12)
Implement all ten traits, max three with oldest eviction, deterministic five-axis radar and live Openness/Energy sliders. Implement template biography from actual selected data, typewriter (2 chars/22ms), rewrite with three traits, cancel stale typing. Implement twelve-step roulette with specified timing, different look, random first-four grade and realism 55–99, one history entry; handle filter visibility so highlight and final result agree. Complete tab/slider/preset history coverage. No LLM/API needed.
Gate: deterministic radar for same selection, bio reflects latest character, rewrite/trait cap work, randomization and undo restore complete snapshots, no race conditions.

### Phase 6 — Cart, Favorites, Library and actual utilities (reference §§7,10.1,11.4–11.5,13)
Implement piece add/remove, quantities as appropriate to the reference toggle model, prices and badge; minimal matching-glass cart view with total/remove, favorites toggle via heart and card double click plus minimal favorites access, all with no checkout. Implement saved full character snapshots, library drawer/card loading, exact shine/fly-to-slot/pop animations, outside-click and bag toggle, badges, persistence and toast timing. Implement actual shareable encoded configuration with validated decoding and clipboard, actual 4K 3840×2160 scene/character render using Canvas and available authorized/CORS-safe assets (not a claim of screenshot export), duplicate as a distinct saved configuration, and minimal settings using existing meaningful preferences only. Validate persisted data on hydration and do not store image binaries in localStorage. If an operation is unsupported by browser/asset permissions, explain the failure without a fake success toast. Do not add a payment flow or public backend.
Gate: cart/favorites/library persist across refresh, saved snapshots restore all supported data, animations complete once, counters accurate, share round-trip and export dimensions tested where possible, duplicate distinct, no fake toasts.

### Phase 7 — Integration, QA and final fidelity pass
Review original acceptance checklist in §14 and every previously approved gate. Run lint, typecheck, production build, and browser smoke tests if available. Check desktop reference size, another desktop viewport, narrow-screen proportional fit (no unsolicited mobile redesign), reduced motion, keyboard/accessibility, image failures, rapid clicks, history, storage/hydration, no layout shift, clean console and animation cleanup. Compare to the supplied video/screenshots if accessible. Fix only proven issues; no new features or refactors. Record remaining limitations, especially state-only Tune controls and external asset access. Optional additional asset work requires separate approval.
Gate: final acceptance report with pass/fail/not-tested per group, unresolved blockers and exact run commands. Do not claim screenshot/browser verification if tools are unavailable.

## 5. Token and execution protocol (mandatory)

1. On the first run, inspect workspace briefly and start **Phase 0 only**. On subsequent runs, read PROJECT_STATE.md first, then only the relevant source sections and affected files. Do not re-read all code, all image binaries, or regenerate completed components. Do not request confirmation for routine tasks inside the approved phase; stop when a real blocking choice is required.
2. Before editing, state current phase and a concise plan (at most four short bullets). Use tools to edit files directly. Prefer targeted patches and minimal diffs; do not print large code blocks in chat or rewrite entire files unless necessary. Avoid repeated repo scans, exhaustive logs, redundant planning, dependency installation or broad refactoring.
3. At the end of each phase, run the relevant gate checks; fix attributable issues within that phase. If checks cannot run, state the exact limitation. Do not label a blocked phase complete. Never start another phase while fixing the current one.
4. Maintain PROJECT_STATE.md (target under 60 lines): current phase/status; approved and completed phase IDs; key decisions and files; exact commands/results; blockers and pending work; next phase ID awaiting approval. Store no duplicate source spec or long code excerpts. Update after each meaningful checkpoint and before stopping if possible.
5. Respond with only a compact phase report: status, changed files/summary, test evidence, blockers/limitations, and the next phase awaiting approval. Use at most ~200 words unless a blocker requires more. **STOP after reporting.** Do not automatically proceed, scaffold future-phase components, or treat silence/continuation as approval. Proceed only after the user explicitly says `Approve Phase N. Start Phase N+1 only.` or an equivalent clear approval. `Continue current phase` means resume only that phase.
6. For a new chat/session, recover from PROJECT_STATE.md and the working tree. Do not restart, repeat a completed phase, or infer approval. If state and code disagree, reconcile narrowly and report the discrepancy. If context/token limit approaches, finish the current atomic change, checkpoint and stop; never fake completion.

## Start instruction

Start Phase 0 only now. Use the existing VYRA workspace root. Read the reference specification, establish the baseline, verify it, write PROJECT_STATE.md and stop for explicit user approval before Phase 1.
