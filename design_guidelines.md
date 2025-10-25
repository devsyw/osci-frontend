# Personal Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Linear's clean modernism, Notion's content hierarchy, and contemporary portfolio sites like Awwwards features. This one-page resume format prioritizes scannable information architecture with purposeful visual moments.

**Core Principles**:
- Information density with breathing room
- Progressive disclosure through scroll
- Personality-driven design language
- Professional yet approachable tone

---

## Typography System

**Font Stack**:
- Primary: 'Inter' (Google Fonts) - headings and UI elements
- Secondary: 'JetBrains Mono' (Google Fonts) - code snippets, technical details, accent text

**Hierarchy**:
- Hero Name: text-6xl to text-8xl, font-bold, tracking-tight
- Section Headers: text-4xl to text-5xl, font-semibold
- Subsection Titles: text-2xl, font-medium
- Job Titles/Roles: text-xl, font-medium
- Body Text: text-base to text-lg, font-normal, leading-relaxed
- Captions/Metadata: text-sm, font-medium, tracking-wide, uppercase for labels

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 24, 32 for consistent rhythm (p-4, gap-8, mb-12, py-16, my-24, py-32)

**Grid Structure**:
- Container: max-w-6xl mx-auto px-8
- Sections: py-24 to py-32 for desktop, py-12 to py-16 for mobile
- Single-column layout for reading flow with occasional 2-column splits for skills/timeline
- Asymmetric content blocks to break monotony

**Viewport Strategy**:
- Hero section: 85vh to create immediate impact
- Content sections: Natural height based on content
- No forced full-height sections beyond hero

---

## Component Architecture

### Navigation (Sticky Header)
Fixed top navigation with blur backdrop (backdrop-blur-md)
- Logo/Name on left
- Smooth-scroll anchor links to sections on right (About, Experience, Skills, Projects, Contact)
- Compact height: h-16
- Active section indicator with subtle underline

### Hero Section
**Layout**: Full-width, 85vh, centered content
- Large name display with animated gradient text effect
- Professional title/tagline below
- Concise 2-3 sentence bio
- CTA buttons: "View Projects" (primary), "Download Resume" (secondary) with blur backdrop
- Subtle scroll indicator at bottom

### About Section
Single column, max-w-3xl
- Section header with decorative element (border accent)
- Professional headshot (w-48 h-48, rounded-full) floating left with text wrap
- 3-4 paragraph biography
- Key highlights in callout boxes (grid-cols-3 on desktop)

### Experience Timeline
Vertical timeline with alternating content
- Company logo circles on timeline spine
- Each entry: Company name, role, duration, 3-4 bullet achievements
- Staggered layout: content alternates left/right of timeline on desktop, stacks on mobile

### Skills Section
Multi-column grid showcasing technical proficiency
- Category headers: "Languages", "Frameworks", "Tools", "Soft Skills"
- Grid: grid-cols-2 md:grid-cols-4
- Skill pills/cards with icons from Heroicons
- Proficiency indication through visual weight, not progress bars

### Projects Showcase
**Featured Projects**: 2-3 main projects in large cards
- Layout: Alternating image-left/image-right on desktop
- Each card: Project screenshot/preview, title, tech stack tags, description, GitHub/Live demo links
- Use aspect-video containers for project images

**Additional Projects**: Grid of 4-6 smaller project cards
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Compact cards with thumbnail, title, brief description, tech tags

### Contact Section
Centered, clean finish
- Section header
- Email address (large, clickable mailto:)
- Social media icon links (GitHub, LinkedIn, Twitter) - use Heroicons, size-8
- Optional contact form: 2-column on desktop (form on left, contact info/map placeholder on right)

### Footer
Minimal, centered
- Copyright notice
- "Made with React" note
- Back to top link

---

## Images

**Hero Background**: Use a subtle gradient mesh or abstract geometric pattern - NOT a photo. Keep it understated to maintain focus on text.

**Profile Photo**: Professional headshot in About section, circular crop, warm and approachable.

**Project Screenshots**: 
- Featured projects need high-quality mockups or actual application screenshots
- Desktop viewport mockups preferred (aspect-video ratio)
- 3-5 project images total across featured and grid sections

**Company Logos**: Small circular logos for experience timeline (if available, otherwise use initial letters in styled circles)

**No Stock Photography**: All images should be authentic to your work and personality.

---

## Interaction & Animation

**Scroll Animations** (using Intersection Observer):
- Fade-in-up effect for section headers (translate-y-8 opacity-0 to translate-y-0 opacity-100)
- Stagger fade-ins for timeline entries and project cards (delay increments of 100ms)
- Parallax subtle movement on hero section elements

**Micro-interactions**:
- Smooth color transitions on all links and buttons (transition-all duration-300)
- Scale-up hover on project cards (hover:scale-105)
- Icon button hovers in navigation and social links
- Timeline dots pulse/scale on scroll into view

**Performance Considerations**:
- Use CSS transforms for animations (not layout properties)
- Lazy load project images below fold
- Debounce scroll listeners

**Navigation Behavior**:
- Smooth scroll to sections with offset for sticky header
- Active section highlighting based on scroll position

---

## Responsive Breakpoints

- **Mobile** (base): Single column, stacked sections, reduced padding (py-12)
- **Tablet** (md:768px): Introduce some 2-column grids, increased spacing
- **Desktop** (lg:1024px): Full multi-column layouts, maximum spacing (py-32)

---

## Accessibility

- Semantic HTML5 section elements
- ARIA labels for icon-only buttons
- Focus visible states on all interactive elements (focus:ring-2 focus:ring-offset-2)
- Skip to content link for keyboard navigation
- Sufficient contrast ratios throughout
- Alt text for all images

---

**Design Outcome**: A sophisticated, scannable one-page portfolio that balances professional credibility with personal brand. The vertical scroll narrative guides visitors through your story with strategic visual breaks and interactive moments that maintain engagement without overwhelming.