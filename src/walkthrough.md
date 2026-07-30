# Contact Section Rebuild Complete (Photorealistic 3D + Tab UI)

The Contact section has been completely transformed. The left side now features a deeply layered, photorealistic 3D product render, while the right side introduces a sleek, accessible tab-toggle system.

## What Was Done

### 1. Left Side: Photorealistic 3D Workspace
The `ComputerVisual` component is no longer a simple flat shape. It is a fully realized scene utilizing CSS 3D parallax:
- **True Parallax Depth**: Applying `transform: perspective(1200px)` alongside independent `translateZ` values creates genuine depth between the desk, monitor, and background elements.
- **Cinematic Lighting & Glass**: Layered radial gradients now cast soft purple light onto the desk surface, catching the monitor's right edge. The screen itself features a faint, diagonal glass light-streak reflection overlay that doesn't obscure the running code.
- **Atmospheric Noise**: A lightweight SVG data-URI noise texture blankets the scene at `3%` opacity to give it a CGI-render film grain feel (as approved, avoiding heavy DOM filters).
- **Mobile Simplification**: On mobile, the background wall art ("FOCUS. EXECUTE...") and heavy backlights cleanly disappear, and the monitor scales down heavily to keep performance high and prevent the visual from taking up the entire screen.

### 2. Right Side: Accessible Tab System
The split forms have been unified into a single, clean column using a tab toggle layout.
- **Tab Buttons**: "Contact Info" and "Enquiry Form" sit in a fully ARIA-compliant `role="tablist"` container. They switch instantly and intuitively.
- **Smooth Height Transition**: By utilizing a React `useRef` array, the container dynamically measures the nested content's `scrollHeight`. When you toggle between tabs, the container physically resizes its height via a smooth `250ms` CSS transition rather than snapping violently.
- **Claymorphism Preservation**: The outer card keeps its rich `#1A0D2E` gradient and glowing inset shadows, adapting seamlessly to the active content.

## Verification Required
Please test the layout on your device:
1. **Scene Realism**: Confirm the desk reflection, glass streak, and noise grain look cohesive and cinematic on desktop.
2. **Tab Transition**: Toggle between the "Contact Info" and "Enquiry Form" tabs. The height of the card should transition smoothly.
3. **Mobile Simplification**: Shrink your browser (or check on a phone) to ensure the 3D visual scales down properly and hides the background noise/art to maintain performance.
