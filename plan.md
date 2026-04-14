# T-shirt Mockup Designer Plan - Updated

## 1. Technical Stack
- React 19 + Vite
- Tailwind CSS
- Lucide React (Icons)
- Framer Motion (Drag & Drop, Resize logic)
- Sonner (Notifications)
- html-to-image (Export mockup)

## 2. Components
- `App.tsx`: Main application layout and state management.
- `MockupCanvas.tsx`: The main visual area showing the avatar, t-shirt color tint, and the interactive logo.
- `Sidebar.tsx`: Sidebar with controls for avatar selection and color picking.
- `Controls.tsx`: Sidebar for logo upload and manipulation.

## 3. Features
- **Avatar Selection**: Choose between multiple model avatars.
- **User Provided Avatar**: Integrate the specific pexels image as the default model avatar.
- **T-shirt Colorization**: Apply a custom color to the white t-shirt using `mix-blend-mode: multiply`.
- **Logo Upload**: Add a custom graphic (PNG/JPG) to the t-shirt.
- **Logo Manipulation**: Drag to position, scale with a slider, and rotate the logo to fit the t-shirt's perspective.
- **Export**: Save the final design as a high-quality image.

## 4. Visual Design
- **Style**: Minimalist SaaS.
- **Color Palette**: Primary Blue (#2563EB), Slate backgrounds.
- **Typography**: Inter.

## 5. Execution Steps
1. Update `App.tsx` to include the user-provided image in the `AVATARS` list and set it as the default.
2. Ensure `MockupCanvas.tsx` correctly renders the provided image.
3. Verify `Sidebar.tsx` displays the new avatar option.
4. Test the integration to ensure the image is visible and interactive as expected.
