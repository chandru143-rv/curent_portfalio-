# Contact Section Rebuild: Photorealistic 3D & Smooth Tab UI

This implementation plan details exactly how I will execute the photorealistic 3D environment and the smooth-transitioning tab system for the Contact section.

## Proposed Changes

### 1. Left Side: Photorealistic 3D Workspace (`src/components/ComputerVisual.tsx`)
The 3D environment will be elevated from a flat object into a complex, layered scene with true depth and cinematic lighting.

**Confirmed Element List & Approach:**
- **Global 3D Perspective**: `transform: perspective(1200px) rotateY(-6deg) rotateX(3deg)` applied to the outer wrapper, with independent `translateZ` on individual components to create genuine parallax depth.
- **Noise Overlay**: A subtle SVG `<filter>` generating repeating film grain/noise overlaid across the entire 3D container at 3-5% opacity.
- **Wall Art Panel**: A small, blurred, glowing text panel in the background corner reading "FOCUS. EXECUTE. SUCCESS. REPEAT." framed by a thin purple border.
- **LED Glow Strip**: A soft ambient purple glow strip stretching across the lower "back wall".
- **Monitor Assembly**:
  - Realistic gradient bezel (`#27272A` → `#1A1A1A` → `#3F3F46`) with a brushed-metal top highlight.
  - Tapered, weighted oval stand/base.
  - Faint diagonal light-streak glass reflection across the screen.
- **Desk Surface**: A matte `#1A1A1A` wood-grain style gradient plane (`rotateX(8deg)`) featuring an elongated glossy reflection puddle mirroring the screen's glow.
- **Peripherals**: Secondary 3D keyboard and mouse resting on the desk, featuring soft ambient purple RGB underglow.
- **Cinematic Lighting & Shadows**:
  - Layered radial gradients simulating realistic light falloff from the monitor.
  - Purple rim-lighting catching the right edge of the monitor bezel.
  - Vignette effect fading the scene edges to pure black.
  - Dense, soft grounding shadows beneath all objects.

**Confirmed Mobile Simplification:** 
On screens `< 768px`, the background wall art panel, heavy LED glow strip, and complex background elements will be hidden or severely reduced in opacity. The height will be strictly capped at 250px-300px, keeping the focus entirely on the core monitor + desk + peripherals.

### 2. Right Side: Tab Toggle System (`src/components/Contact.tsx`)
The side-by-side forms will be replaced by a clean, accessible single-column tabbed interface.

- **Tab Buttons**: "Enquiry Form" and "Info" pills wrapped in an ARIA `role="tablist"`.
  - Active: `#6D4AFF` → `#7C3AED` gradient fill.
  - Inactive: Transparent with `#27272A` outline and `#A1A1AA` text.
- **Default State**: "Info" panel visible on load.
- **Smooth Height Transition**: 
  - I will implement a responsive wrapper using React `useRef` to measure the scrollHeight of the incoming content pane.
  - When a tab is clicked, the container will apply `transition: height 250ms ease`, scaling flawlessly between the compact Info card and the taller Form card without snapping.
  - The content inside will cross-fade using standard CSS opacity transitions.
- **Preserved Logic**: The form submission logic, existing validation, copy-to-clipboard buttons, and 45/55 desktop split will remain intact.

## User Review Required

> [!IMPORTANT]
> **Smooth Height Transitions**: Measuring dynamic DOM height inside a React transition without a library like Framer Motion can sometimes be tricky due to timing, but I will use a robust `ResizeObserver` or layout-effect approach to measure the nested content height before applying the transition. Does this approach sound acceptable?

> [!WARNING]
> **SVG Noise Filter Compatibility**: CSS/SVG noise filters can be slightly heavy on older mobile GPU processors. By utilizing the mobile simplification plan (hiding extra background elements), we should offset this cost, but please confirm the SVG noise filter is 100% required over a lightweight background-image.

## Verification Plan
1. **Scene Realism Check**: Verify the glass reflection, desk reflection, and vignette lighting correctly center the focus on the running code without making the scene feel like flat vector art.
2. **Tab Transition Polish**: Rapidly click between "Info" and "Enquiry Form" to ensure the height transition remains smooth and doesn't clip the bottom of the form mid-animation.
