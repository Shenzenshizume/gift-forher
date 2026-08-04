## 1. Architecture Design
```mermaid
flowchart LR
    A["Browser"] --> B["React Frontend"]
    B --> C["Static Poem Content"]
    B --> D["Audio Playback Controller"]
    B --> E["Animated Visual Layers"]
    B --> F["Local Media Asset"]
```

## 2. Technology Description
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS
- Initialization Tool: `vite-init` with the `react-ts` template
- Backend: None
- Database: None
- Assets: local audio file provided by the user or added later to the `public` directory

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Single romantic poem page for Nicole with animated presentation and looping music |

## 4. Implementation Notes
- Use a single-page React app with reusable sections for hero, poem, promises, and music control
- Store poem content and short reassurance lines as typed local constants
- Implement audio with the native HTML `<audio>` element and React refs
- Configure audio with `autoplay`, `loop`, and `preload="auto"`
- Add a fallback UI that appears only when autoplay with sound is blocked by the browser
- Keep all visuals frontend-only using CSS gradients, blur layers, keyframes, and lightweight icons
- Prefer local assets over external services for predictable playback and offline portability

## 5. Component Outline
| Component | Responsibility |
|-----------|----------------|
| `App` | Composes the full page and orchestrates section order |
| `HeroSection` | Displays the romantic greeting and emotional opening |
| `PoemCard` | Renders the main poem with line-based styling and reveal motion |
| `PromiseStrip` | Shows reassuring supporting messages in compact blocks |
| `MusicBadge` | Shows playback state, fallback prompt, and play/pause control |
| `AmbientDecor` | Renders floating decorative layers and background effects |

## 6. Audio Strategy
### 6.1 Desired Behavior
- Attempt to start the background song automatically on initial page load
- Keep playback looping continuously while the page remains open
- Expose a visible play/pause button so the experience remains controllable

### 6.2 Browser Constraint Handling
- Modern browsers may block unmuted autoplay until the user interacts with the page
- The page should detect failed autoplay attempts and reveal a romantic, low-friction fallback control
- The fallback copy should preserve tone, for example: "Tap once and let the song hold you"

### 6.3 Asset Requirement
- A song file must be available locally, for example `public/nicole-song.mp3`
- If no file is present during development, ship the audio component ready for an easy file drop-in and keep the rest of the page fully functional
