# **App Name**: SIDRA Connect

## Core Features:

- Multi-role Authentication & Authorization: Secure user registration and login supporting various roles (e.g., FREELANCER, SHOP_OWNER, COMPANY_ADMIN), utilizing JWT for authentication and role-based access control to protected routes and dashboard features. This includes an onboarding role selection process.
- Dynamic Theming & Internationalization: User-controlled dark/light mode with smooth transitions and persistent preference, alongside a language switcher for English and Arabic with full RTL support and content translations.
- Personalized User Dashboard & Profile: A customizable user dashboard with a responsive layout, including a role-based navigation sidebar and a dedicated profile page for managing user information, avatars, and bios.
- Tasks and Commerce Management: Comprehensive CRUD functionalities for tasks, product listings (relevant for SHOP_OWNER roles), and order processing, backed by a MongoDB database for persistence.
- AI-powered Content Assistant Tool: An integrated AI tool within the dashboard (leveraging the Gemini API) to assist users with content generation, such as crafting product descriptions, marketing copy, or detailed task breakdowns based on their specific role and needs.
- Informational & Marketing Pages: Public-facing pages for brand presentation, including a Home page with dynamic visuals and manifesto, dedicated Services and Philosophy pages, and an interactive Contact form for inquiries.
- Robust Client & Server-side Utilities: Implementation of client and server-side form validation, global error handling, toast notifications for user feedback, database connection management, and logging utilities to ensure application stability and security.

## Style Guidelines:

- Light Color Scheme.
- Primary color (for interactive elements, emphasis): Muted Forest Green, #4F7942. This color signifies growth, stability, and natural elegance, acting as the core brand hue.
- Background color: Subtle Pale Green, #F4F8F3. This very light, almost off-white green gently echoes the primary hue while maintaining a clean, open feel, suitable for extensive content viewing.
- Accent color (for calls-to-action, highlights): Vibrant Lime Green, #D8ED55. This energetic, brighter green creates visual pop and guides user attention effectively, drawing from an analogous hue to maintain harmony.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, tech-informed and slightly edgy aesthetic. Body font: 'Inter' (sans-serif) for high legibility and a clean, objective presentation of information.
- Utilize modern, clean line icons that are easily recognizable and scalable, complementing the app's professional and intuitive interface across all roles.
- Emphasize responsive, fluid layouts to ensure optimal usability and visual integrity across diverse devices and screen sizes, particularly for the multi-panel dashboard and public pages.
- Implement subtle and purposeful animations, especially for theme transitions, route changes, and interactive elements, to enhance user experience and provide clear visual feedback.