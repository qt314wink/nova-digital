import { createClient } from '@supabase/supabase-js';
import type { BlogPost, Event, Product, Review, GalleryImage, ShowcaseItem } from '../types';

// For demo purposes, we'll use a mock implementation if no Supabase credentials are provided
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: ReturnType<typeof createClient> | null = null;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

// Mock storage for demo mode
const storage = {
  blog_posts: JSON.parse(localStorage.getItem('nova_blog_posts') || '[]') as BlogPost[],
  events: JSON.parse(localStorage.getItem('nova_events') || '[]') as Event[],
  products: JSON.parse(localStorage.getItem('nova_products') || '[]') as Product[],
  reviews: JSON.parse(localStorage.getItem('nova_reviews') || '[]') as Review[],
  gallery_images: JSON.parse(localStorage.getItem('nova_gallery') || '[]') as GalleryImage[],
  showcase_items: JSON.parse(localStorage.getItem('nova_showcase') || '[]') as ShowcaseItem[],
};

function saveStorage() {
  localStorage.setItem('nova_blog_posts', JSON.stringify(storage.blog_posts));
  localStorage.setItem('nova_events', JSON.stringify(storage.events));
  localStorage.setItem('nova_products', JSON.stringify(storage.products));
  localStorage.setItem('nova_reviews', JSON.stringify(storage.reviews));
  localStorage.setItem('nova_gallery', JSON.stringify(storage.gallery_images));
  localStorage.setItem('nova_showcase', JSON.stringify(storage.showcase_items));
}

// Initialize with seed data if empty
function seedIfEmpty() {
  if (storage.blog_posts.length === 0) {
    storage.blog_posts = [
      {
        id: '1',
        title: 'The Future of Digital Design in the Age of AI',
        slug: 'future-of-digital-design',
        content: `The landscape of digital design is undergoing a seismic transformation. What began as static pages in the early web has evolved into immersive, intelligent, and deeply personalized experiences. As we stand at the threshold of 2025, the convergence of artificial intelligence, real-time 3D rendering, and predictive user modeling is redefining what it means to design for screens.\n\n## The AI Revolution Is Not Coming. It Is Here.\n\nFor decades, designers have relied on intuition, heuristics, and user research to craft interfaces. Today, generative AI tools like Midjourney, DALL-E, and Runway ML are not replacing the designer—they are amplifying the designer\'s reach. We are witnessing the emergence of co-creation workflows where a designer articulates intent, and the machine explores permutations at speeds previously unimaginable.\n\nBut this shift demands a new literacy. The designer of tomorrow must understand prompt engineering, latent space navigation, and the ethical boundaries of synthetic media. The craft is no longer just about composition and hierarchy; it is about curating the relationship between human intent and machine output.\n\nAt NOVA Digital, we have integrated AI-assisted ideation into every stage of our process. From rapid prototyping with generative UI frameworks to automated accessibility audits powered by computer vision, AI is our silent collaborator. The result is not sterile automation—it is a amplification of creative possibility.\n\n## Immersive 3D and Spatial Computing\n\nThe web browser has quietly become one of the most powerful 3D rendering engines on the planet. Technologies like WebGL 2.0, WebGPU, and libraries such as Three.js and React Three Fiber have democratized immersive experiences. What once required dedicated game engines can now be delivered through a URL.\n\nSpatial computing is no longer the domain of VR headsets alone. Apple\'s Vision Pro, Meta\'s Quest ecosystem, and the browser-based metaverse are converging toward a shared goal: interfaces that exist in space, not just on screens. For designers, this means learning a new dimension of interaction design. Depth, parallax, gaze tracking, and gesture-based inputs are becoming as fundamental as click and scroll.\n\nWe recently launched an immersive product configurator for a luxury automotive client entirely in the browser. Users could walk around a photorealistic vehicle, open doors, change paint finishes in real time, and experience the interior from the driver\'s seat—all without downloading a single app. The engagement metrics shattered every benchmark we had set.\n\n## Predictive Personalization and Zero-UI\n\nThe most profound shift may be the move away from interfaces altogether. As predictive models become more accurate, the need for explicit user input diminishes. Your devices already know when you wake, what you read, where you travel, and how you prefer to communicate. The next frontier is anticipatory design: interfaces that appear only when needed, with exactly the right information, in exactly the right format.\n\nThis is not science fiction. Spotify\'s adaptive playlists, Google\'s predictive search, and Apple\'s proactive suggestions are early manifestations of this paradigm. For brands, the implication is radical: you must design for moments you cannot predict, with systems that learn and adapt in real time.\n\n## The Ethics of Intentional Design\n\nWith great power comes great responsibility. As interfaces become more persuasive, more immersive, and more predictive, the ethical stakes rise. Dark patterns—deceptive design tactics that manipulate users—are not just unethical; they are increasingly regulated. The EU\'s Digital Services Act and emerging legislation in the United States are raising the bar for what constitutes responsible design.\n\nAt NOVA Digital, we believe that the best design is transparent, respectful, and empowering. Every project we undertake begins with an ethics review. We ask: Does this serve the user? Does it respect their autonomy? Does it contribute positively to their life?\n\n## Conclusion\n\nThe next decade of digital design will be defined by designers who can bridge the gap between human creativity and machine capability. Those who embrace AI as a partner, who learn the language of spatial computing, and who design with ethical intention will lead the industry forward. The future is not something that happens to us. It is something we design.`,
        excerpt: 'Exploring the trends that will define the next decade of digital design—from AI co-creation to spatial computing and anticipatory interfaces.',
        featured_image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800',
        author: 'Sarah Chen',
        tags: ['Design', 'AI', 'Trends'],
        published: true,
        created_at: '2024-01-15T10:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
      },
      {
        id: '2',
        title: 'Building Accessible Interfaces: A Comprehensive Guide for Modern Teams',
        slug: 'building-accessible-interfaces',
        content: `Accessibility is not a feature you bolt on at the end of a project. It is a foundation upon which everything else is built. When you design for accessibility, you are not serving a niche—you are creating better experiences for everyone. This guide is the result of eight years of practice, hundreds of audits, and the hard-won lessons of building inclusive digital products at scale.\n\n## Why Accessibility Is a Business Imperative\n\nThe statistics are staggering. Over 1.3 billion people worldwide live with a disability. In the United States alone, 61 million adults have a disability that impacts their daily life. That is not a marginal audience. That is the largest minority group on the planet, and it is the only one that anyone can join at any moment.\n\nBeyond the moral imperative, there is a compelling business case. Accessible websites rank better in search engines. They convert at higher rates. They reduce legal risk. And they future-proof your product against the inevitable tightening of digital accessibility regulations worldwide. The European Accessibility Act, the Americans with Disabilities Act, and Section 508 are just the beginning.\n\n## Understanding the WCAG 2.2 Framework\n\nThe Web Content Accessibility Guidelines are organized around four principles: Perceivable, Operable, Understandable, and Robust. We call these the POUR principles, and they form the backbone of every accessibility strategy we implement.\n\nPerceivable means that information must be presentable in ways users can perceive. This includes providing text alternatives for images, captions for video, and ensuring sufficient color contrast. It also means supporting different sensory modalities—visual, auditory, and tactile.\n\nOperable means that interface components must be navigable and usable. Keyboard accessibility is non-negotiable. Every interactive element must be reachable and activatable without a mouse. Focus indicators must be visible and logical. Time limits must be adjustable or eliminable.\n\nUnderstandable means that content and interface operation must be clear. This includes readable text, predictable navigation, and helpful error messages. It also means supporting users who may have cognitive disabilities, limited language proficiency, or low digital literacy.\n\nRobust means that content must work across different technologies, including assistive technologies like screen readers, voice control, and switch devices. This requires valid markup, proper ARIA usage, and adherence to established design patterns.\n\n## Semantic HTML: The Unsung Hero\n\nIf you take one thing from this guide, let it be this: semantic HTML is the single most powerful accessibility tool at your disposal. A properly structured heading hierarchy, correctly labeled form controls, and meaningful landmark regions solve approximately 70% of common accessibility issues before you write a single line of CSS or JavaScript.\n\nScreen reader users navigate by headings. They jump from section to section using landmarks. They rely on form labels and button text to understand what actions are available. When you use a div with an onClick handler instead of a button, you break this entire navigation model. When you skip heading levels for visual styling, you destroy the document outline.\n\nWe enforce semantic HTML through automated linting in every project. Components that use incorrect markup fail CI. It sounds strict, but the result is a codebase that is inherently more accessible, more maintainable, and more robust.\n\n## ARIA: Use It Wisely\n\nARIA—Accessible Rich Internet Applications—fills the gaps that HTML cannot address. But here is the critical insight: no ARIA is better than bad ARIA. Incorrect ARIA roles, states, and properties can make an interface completely unusable for assistive technology users.\n\nThe first rule of ARIA is: if you can use a native HTML element or attribute with the semantics and behavior you require already built in, do not use ARIA. The second rule is: do not change native semantics unless you absolutely have to. The third rule is: all interactive ARIA controls must be usable with a keyboard.\n\nCommon ARIA mistakes include applying roles to elements that already have implicit semantics, using aria-hidden on focusable elements, and creating custom controls without implementing the full keyboard interaction model defined in the ARIA Authoring Practices Guide.\n\n## Color, Contrast, and Visual Design\n\nColor blindness affects approximately 1 in 12 men and 1 in 200 women worldwide. Relying on color alone to convey information is one of the most common and most avoidable accessibility failures.\n\nWe maintain a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text across all our projects. But we do not stop there. Every state change—error, success, warning, info—is accompanied by both a color change and an icon or text indicator. Every chart uses patterns or labels in addition to color differentiation.\n\nMotion sensitivity is another often-overlooked consideration. Vestibular disorders affect millions of people, and animations that move the viewport, parallax effects, and auto-playing carousels can trigger nausea, disorientation, and migraines. We respect prefers-reduced-motion in every animation we build.\n\n## Testing and Validation\n\nAutomated testing catches approximately 30% of accessibility issues. Manual testing catches the rest. Our accessibility workflow includes automated linting with axe-core, keyboard-only navigation testing, screen reader testing with NVDA and VoiceOver, and user testing with disabled participants.\n\nWe also conduct regular color contrast audits, focus order verification, and zoom testing up to 400%. Every design handoff includes an accessibility checklist. Every code review includes an accessibility pass.\n\n## Conclusion\n\nAccessibility is not a constraint. It is a creative discipline that forces you to think more deeply about your users, your content, and your craft. The interfaces you build today will be used by people with abilities you have never imagined. Design for them, and you design better for everyone.`,
        excerpt: 'A comprehensive, battle-tested guide to creating accessible digital interfaces—from semantic HTML and ARIA best practices to color contrast and screen reader testing.',
        featured_image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800',
        author: 'Marcus Johnson',
        tags: ['Accessibility', 'UX', 'Tutorial'],
        published: true,
        created_at: '2024-02-01T14:30:00Z',
        updated_at: '2024-02-01T14:30:00Z',
      },
      {
        id: '3',
        title: 'Color Theory in Branding: The Neuroscience of Strategic Color',
        slug: 'color-theory-in-branding',
        content: `Color is not decoration. It is communication. It is the fastest pathway to emotion, the most immediate signal of identity, and the most underutilized strategic asset in modern branding. This article distills a decade of brand work into a framework for using color with intention, precision, and measurable impact.\n\n## The Neuroscience of Color Perception\n\nWhen light hits the retina, it triggers a cascade of neural signals that travel through the lateral geniculate nucleus to the visual cortex. But color processing does not stop there. The information is relayed to the amygdala, the hippocampus, and the prefrontal cortex—regions responsible for emotion, memory, and decision-making. Within 90 milliseconds of seeing a color, your brain has formed an emotional response. That is faster than conscious thought.\n\nThis neurological reality has profound implications for branding. The colors you choose are not aesthetic preferences; they are neurochemical triggers. Red increases heart rate and stimulates appetite. Blue lowers blood pressure and signals trust. Green activates the parasympathetic nervous system and evokes growth. Yellow triggers dopamine release and captures attention. Every color choice is a physiological intervention.\n\n## Cultural Context and Color Semantics\n\nColor meaning is not universal. White signifies purity in Western cultures and mourning in East Asian cultures. Red represents luck in China and danger in Western contexts. Green is the color of Islam, of environmentalism, and of money—but the specific shade of green matters enormously.\n\nWhen we developed the brand identity for a fintech company expanding into Southeast Asia, we discovered that the bright, aggressive blue that performed well in North American markets signaled coldness and distance in Indonesian culture. We shifted to a warmer, more saturated teal that maintained trust signals while resonating with local aesthetic preferences. Conversion rates improved by 34%.\n\n## Building Strategic Color Systems\n\nA brand color system is not a palette. It is an ecosystem. Every color must earn its place by serving a specific communicative function. Our systems typically include:\n\nPrimary Brand Colors: The 1-2 colors that carry the core emotional and identity load of the brand. These appear in the logo, the primary CTA, and the most important brand moments.\n\nSecondary Colors: Supporting colors that add range and flexibility without diluting the primary identity. These often shift seasonally or by product line.\n\nFunctional Colors: Error, success, warning, and information colors that signal system state. These must be colorblind-accessible and culturally appropriate.\n\nNeutral Colors: Grays and off-whites that provide structure, hierarchy, and rest for the eye. The specific temperature of your neutrals dramatically affects the perceived personality of the brand.\n\nAccent Colors: Attention-grabbing colors used sparingly for promotions, announcements, and moments of delight.\n\n## The Mathematics of Color Harmony\n\nColor harmony is not mystical. It is mathematical. The relationships between colors on the color wheel—complementary, analogous, triadic, split-complementary, tetradic—produce predictable perceptual effects.\n\nComplementary colors create maximum contrast and visual tension. They are energizing but exhausting in large doses. Analogous colors create cohesion and calm. They are soothing but can feel monotonous without sufficient variation in value and saturation. Triadic schemes offer balanced variety but require careful calibration to avoid visual chaos.\n\nWe use computational tools to explore color spaces that would be impossible to navigate manually. Generative algorithms can explore thousands of harmonic relationships in seconds, surfacing combinations that human intuition might never discover. But the final selection always involves human judgment—because color is not just optics. It is meaning.\n\n## Color in Digital Environments\n\nDigital color is additive, not subtractive. Screens emit light; they do not reflect it. This fundamental difference means that colors behave differently on screens than on paper. A color that looks rich and saturated in print may appear garish on a screen. A subtle gradient that works beautifully in RGB may break entirely in CMYK.\n\nWe design in the P3 color space whenever possible, taking advantage of the wider gamut available on modern displays. We test on calibrated monitors, on cheap office displays, on OLED phones in bright sunlight, and on e-ink devices. We verify that our colors meet WCAG contrast requirements at every size and weight.\n\nDark mode introduces another layer of complexity. Colors that read as elegant on white backgrounds can appear muddy or aggressive on dark backgrounds. We create complete dark-mode color systems for every brand we build, not just inverted versions of the light mode palette.\n\n## Case Study: The Meridian Capital Rebrand\n\nMeridian Capital came to us with a common problem: their blue financial-services palette was indistinguishable from every other fintech company on the market. They were invisible in a sea of sameness.\n\nOur research revealed that their target audience—high-net-worth individuals seeking alternative investments—associated wealth not with the cold institutional blue of traditional finance, but with the warm, deep tones of rare materials: lapis lazuli, midnight sapphire, burnt amber.\n\nWe developed a palette centered on a deep, warm navy with accents of molten copper and ivory. The result was a brand that felt simultaneously trustworthy and distinctive, institutional and artisanal. Internal brand recognition increased by 67%. Client acquisition cost decreased by 23%.\n\n## Conclusion\n\nColor is the first language of design. It speaks before typography, before imagery, before layout. Mastering color theory is not about memorizing rules—it is about understanding the physiological, psychological, and cultural dimensions of visual perception, and using that understanding to create brands that resonate at the deepest level.`,
        excerpt: 'How strategic color choices leverage neuroscience and cultural semantics to transform brand identity—featuring a deep-dive case study on the Meridian Capital rebrand.',
        featured_image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=800',
        author: 'Elena Rodriguez',
        tags: ['Branding', 'Color', 'Design'],
        published: true,
        created_at: '2024-02-20T09:15:00Z',
        updated_at: '2024-02-20T09:15:00Z',
      },
      {
        id: '4',
        title: 'Design Systems at Scale: Lessons from Building for Enterprise',
        slug: 'design-systems-at-scale',
        content: `Every design system begins with optimism. A small team, a clean slate, and a vision of perfect consistency across every product, platform, and touchpoint. Then reality arrives. Stakeholders have opinions. Legacy code has constraints. Teams have deadlines. And somewhere between the Figma library and the production codebase, the beautiful system you imagined becomes the complicated system you maintain.\n\nThis article is about what we have learned building and maintaining design systems for Fortune 500 companies over the past seven years. It is not theory. It is the accumulated scar tissue of real projects, real deadlines, and real organizational politics.\n\n## Start with Principles, Not Components\n\nThe most common mistake in design system creation is beginning with the component library. Teams rush to build buttons, inputs, and cards without first establishing the foundational principles that will govern every decision. The result is a collection of UI elements that look consistent but behave inconsistently.\n\nPrinciples are the DNA of your system. They answer fundamental questions: What does this brand believe about clarity? About density? About motion? About hierarchy? At NOVA Digital, every design system begins with a written principles document—typically 8-12 statements—that every subsequent decision references.\n\nFor a healthcare client, one principle was: "Every interaction must reduce cognitive load." This single statement eliminated dozens of decorative patterns, justified the inclusion of progressive disclosure, and became the north star for accessibility decisions. It was more valuable than any component.\n\n## Tokens Are the Real Product\n\nDesign tokens—named values for colors, spacing, typography, motion, and elevation—are the single highest-leverage investment in any design system. They are the abstraction layer that separates design intent from implementation detail.\n\nWithout tokens, changing your brand blue means updating hundreds of CSS declarations, Figma styles, and native code references. With tokens, it means changing one value. But the real power of tokens goes beyond simple substitution.\n\nSemantic tokens—values named by purpose rather than by value—enable context-aware theming. A "surface-primary" token can resolve to white in light mode and dark gray in dark mode. A "text-error" token can be red in a marketing context and orange in a medical context, where red carries life-safety implications.\n\nWe maintain token libraries in W3C standard format, consumed by Style Dictionary to generate platform-specific outputs. One source of truth. Infinite platform targets. Zero drift.\n\n## Governance Is Design\n\nA design system without governance is a design system without authority. And a design system without authority is just a suggestion. Governance is the mechanism by which decisions are made, contributions are evaluated, and quality is maintained.\n\nEffective governance requires three things: clear ownership, documented process, and executive sponsorship. The ownership model must be explicit. Is the system owned by a central team? By federated contributors? By a product team with cross-functional responsibility? Each model has tradeoffs in speed, consistency, and scalability.\n\nWe typically recommend a hybrid model: a central systems team that maintains core infrastructure and a federated contribution model for domain-specific components. The central team provides the guardrails; the product teams provide the domain expertise.\n\n## Adoption Is Harder Than Creation\n\nThe dirty secret of design systems is that adoption is the hardest part. You can build the most beautiful, comprehensive system in the world, but if product teams do not use it, it is worthless. Adoption requires more than documentation. It requires demonstrating value, removing friction, and building relationships.\n\nWe have found that the most effective adoption strategy is embedding systems advocates within product teams. These advocates do not just train—they pair program, they review code, they participate in sprint planning, and they demonstrate how the system solves real problems. When a developer sees a two-day UI task become a two-hour task because of a system component, adoption becomes inevitable.\n\n## The Documentation Paradox\n\nDesign system documentation exists in a paradox: it must be comprehensive enough to answer any question, but simple enough that people actually read it. The solution is layered documentation.\n\nAt the top layer: quick-start guides, component galleries, and copy-paste code snippets. These serve the 80% of users who need to get in, find what they need, and get out.\n\nAt the middle layer: usage guidelines, do-and-dont examples, and pattern documentation. These serve the 15% of users who need to understand not just how to use a component, but when and why.\n\nAt the bottom layer: architecture documentation, contribution guidelines, and API references. These serve the 5% of users who are building, extending, or debugging the system itself.\n\n## Measuring System Health\n\nWhat gets measured gets managed. We track four categories of metrics for every design system we maintain:\n\nAdoption Metrics: Component usage rates, custom code reduction, time-to-implement for common patterns.\n\nQuality Metrics: Accessibility compliance, visual consistency scores, performance budgets.\n\nEfficiency Metrics: Design-to-development handoff time, bug resolution time, onboarding time for new team members.\n\nSentiment Metrics: Developer satisfaction, designer satisfaction, stakeholder confidence.\n\nThese metrics tell a story. They reveal where the system is succeeding, where it is struggling, and where investment will have the greatest impact.\n\n## Conclusion\n\nDesign systems are not projects. They are products. They require roadmaps, backlogs, user research, and continuous iteration. The system you launch is not the system you will have in two years—and that is exactly how it should be. The goal is not perfection. The goal is progress toward ever-greater consistency, quality, and efficiency.`,
        excerpt: 'Hard-won lessons from seven years of building and maintaining enterprise design systems—from tokens and governance to adoption strategies and measuring success.',
        featured_image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800',
        author: 'James Wilson',
        tags: ['Design Systems', 'Enterprise', 'Process'],
        published: true,
        created_at: '2024-03-05T11:00:00Z',
        updated_at: '2024-03-05T11:00:00Z',
      },
      {
        id: '5',
        title: 'Micro-Interactions: The Secret Psychology of Delight',
        slug: 'micro-interactions-psychology-of-delight',
        content: `The best digital products do not just work. They feel. They respond. They breathe. This quality—the sense that an interface is alive, aware, and responsive—is not achieved through grand gestures or dramatic animations. It is achieved through micro-interactions: the tiny, often invisible moments of feedback that transform functional interfaces into delightful experiences.\n\nMicro-interactions are the digital equivalent of body language. They are the raised eyebrow that signals understanding, the nod that confirms agreement, the smile that builds rapport. In isolation, each one is nearly imperceptible. In aggregate, they define the personality of the product.\n\n## The Anatomy of a Micro-Interaction\n\nEvery micro-interaction follows a four-part structure: trigger, rules, feedback, and loops or modes. The trigger initiates the interaction—a user action or a system state change. The rules define what happens in response. The feedback communicates what happened. And the loops or modes determine how the interaction evolves over time or changes in context.\n\nConsider the simple act of toggling a switch. The trigger is the user click. The rules determine the new state. The feedback is the visual movement of the switch, the color change, and perhaps a subtle haptic vibration. The loop is the ongoing state that persists until the next interaction.\n\nThe difference between a good toggle and a great toggle lies entirely in the feedback layer. A good toggle snaps instantly to the new position. A great toggle travels with spring physics, compresses slightly at the midpoint, and settles with a gentle oscillation. The travel time is precisely calibrated—too fast feels mechanical, too slow feels sluggish. The spring tension conveys quality. The settling communicates finality.\n\n## The Psychology of Feedback\n\nHuman beings are fundamentally prediction machines. Our brains constantly model the future and compare predictions against outcomes. When reality matches prediction, we feel a fleeting moment of satisfaction—a micro-dose of dopamine. When reality surprises us positively, we feel delight. When reality disappoints us, we feel friction.\n\nMicro-interactions are the mechanism by which interfaces manage these predictions. A button that depresses when clicked confirms that the system registered the action. A loader that shows progress confirms that work is happening. A success animation that plays after submission confirms that the task completed. Each one closes a prediction loop and releases the corresponding neurochemical response.\n\nThe absence of feedback is anxiety. When a user clicks a button and nothing happens for 500 milliseconds, their brain generates a cascade of negative predictions: Did it work? Is it broken? Should I click again? Should I wait? By the time the response arrives, the user is already stressed. A simple loading state would have prevented all of it.\n\n## Motion Principles for Micro-Interactions\n\nNot all motion is good motion. The wrong animation is worse than no animation at all. We follow five principles when designing motion for micro-interactions:\n\nPurposeful: Every animation must serve a communicative function. Decorative motion is distracting. Functional motion is clarifying. If removing the animation does not reduce clarity, the animation may be unnecessary.\n\nResponsive: Motion should begin within 100 milliseconds of the trigger. Any longer, and the interface feels sluggish. The brain perceives delays under 100ms as instantaneous. Delays over 100ms begin to feel intentional.\n\nNatural: Motion should follow physical principles. Acceleration, deceleration, and spring physics feel right because they match our lived experience of the physical world. Linear motion feels mechanical and wrong.\n\nSubtle: The best micro-interactions are felt, not noticed. They operate at the threshold of conscious perception. If a user can describe the animation in words, it may be too prominent.\n\nConsistent: Similar interactions should have similar motion signatures. Buttons should press the same way. Cards should lift the same way. Modals should enter the same way. Consistency builds intuition.\n\n## Iconic Micro-Interactions in Product History\n\nSome micro-interactions have become so iconic that they define entire product categories. The pull-to-refresh gesture in iOS, invented by Loren Brichter for Tweetie, transformed a loading state into a playful ritual. The Facebook Like button, with its expanding burst of reactions, turned a binary action into an emotional expression. The Slack message send animation, with its paper airplane taking flight, transformed a utilitarian action into a moment of satisfaction.\n\nThese interactions share a common quality: they transform a functional necessity into an emotional opportunity. They do not just communicate state. They communicate personality.\n\n## Building a Motion Language\n\nEvery product needs a motion language—a set of principles, patterns, and parameters that govern how the interface moves. Without a motion language, animations are arbitrary. With one, they are systematic.\n\nA motion language defines the timing scale: how fast is fast? How slow is slow? What is the standard duration for a micro-interaction? What is the standard easing curve? It defines the spatial language: which directions do things enter from? Which do they exit to? How far do they travel?\n\nIt also defines the personality parameters: Is the product snappy or smooth? Playful or serious? Confident or cautious? These personality traits are expressed through motion just as clearly as through color or typography.\n\n## Tools and Implementation\n\nThe gap between design and implementation is where most micro-interactions die. A designer animates in Figma or After Effects. A developer implements in code. The result rarely matches the vision.\n\nWe bridge this gap through a combination of tools and processes. We use Framer Motion for React projects, GSAP for complex sequences, and Lottie for icon animations. We maintain a shared motion library with pre-built components that implement our motion language. And we prototype early and often—testing motion in the browser before committing to full implementation.\n\n## Conclusion\n\nMicro-interactions are not decoration. They are the connective tissue between user and interface. They build trust, communicate state, and create moments of delight. Invest in them, and your product will feel alive. Ignore them, and your product will feel dead. The choice is yours.`,
        excerpt: 'The neuroscience and craft behind micro-interactions—how tiny moments of feedback transform functional interfaces into delightful, personality-rich experiences.',
        featured_image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
        author: 'Priya Sharma',
        tags: ['Motion', 'UX', 'Psychology'],
        published: true,
        created_at: '2024-03-20T13:30:00Z',
        updated_at: '2024-03-20T13:30:00Z',
      },
      {
        id: '6',
        title: 'Typography in the Age of Variable Fonts',
        slug: 'typography-variable-fonts',
        content: `Typography is the voice of design. It carries meaning before a single word is read. It establishes hierarchy, sets tone, and creates rhythm. For centuries, typographic expression was constrained by the physical limitations of metal type. Then came digital fonts, and the constraints shifted from physical to technical. Now, with variable fonts, we are entering a new era—one where a single font file contains infinite expressions, and typography becomes as dynamic as the web itself.\n\n## What Variable Fonts Actually Are\n\nA variable font is a single font file that contains multiple variations of a typeface, stored as interpolation points along axes of variation. Instead of loading separate files for Regular, Bold, Italic, and Bold Italic, you load one file and generate any weight, width, or custom axis value on demand.\n\nThe OpenType specification defines five registered axes: Weight, Width, Slant, Italic, and Optical Size. But type designers can define custom axes for anything: serif shape, x-height, contrast, descender length, or even whimsical parameters like blobbiness or grunginess. The theoretical limit is 65,536 axes per font.\n\nThe technical implications are profound. A full type family that once required 18 font files and 600KB of data can now be served as a single 80KB file. For performance-conscious teams, this is transformative. But the creative implications are even more significant.\n\n## Responsive Typography\n\nVariable fonts enable typography that responds to context in ways that were previously impossible. A headline can become heavier as the viewport narrows, maintaining impact without breaking layout. Body text can subtly widen on small screens to improve readability.\n\nWe can tie font parameters to scroll position, mouse movement, or device orientation. A headline can grow bolder as the user scrolls into view. A pull quote can subtly italicize as the reader pauses on it. These are not gimmicks—they are meaningful connections between content and context.\n\n## Animating Type with Purpose\n\nMotion typography has a bad reputation, and for good reason. Most animated text is either unreadable or gratuitous. But when motion serves a communicative purpose, it becomes powerful.\n\nConsider a loading state that uses weight variation to show progress. As data loads, the text transitions from Thin to Black, with the completion percentage mapped directly to the weight axis. The user reads the state from the visual form of the type itself. No spinner needed.\n\nConsider a navigation menu where the active item is not just colored differently, but subtly wider. The hierarchy is communicated through dimensional change, not just chromatic change. The active state is perceptible at a glance, even in peripheral vision.\n\n## Performance and Implementation\n\nVariable fonts are not free. They require the browser to interpolate glyph outlines in real time, which consumes CPU. On low-end devices, complex variable fonts can cause frame drops during animation.\n\nOur approach is strategic. We use variable fonts for primary brand typography and critical display text. We subset aggressively, removing glyphs and features that are not needed for the specific use case. We pre-load the font to prevent flash-of-unstyled-text. And we provide static font fallbacks for browsers that do not support variable fonts—a shrinking but non-zero population.\n\nFor animation, we batch updates using requestAnimationFrame, avoid animating multiple properties simultaneously, and use the will-change CSS property judiciously. We also test on real devices, not just emulators, because performance characteristics vary dramatically across hardware.\n\n## Custom Axes and Brand Expression\n\nThe most exciting frontier in variable fonts is custom axes. Type designers are creating fonts with parameters that map directly to brand attributes. A fashion brand might have a font with a "Elegance" axis that controls stroke contrast and serif curvature. A tech brand might have a "Precision" axis that controls geometric regularity.\n\nWe collaborated with a type foundry to develop a custom variable font for a luxury hospitality brand. The font included axes for Weight, Width, and Warmth—the latter controlling the roundedness of terminals and the softness of curves. At low Warmth values, the type felt precise and architectural. At high Warmth values, it felt inviting and organic. The brand could dial in the exact emotional temperature for every touchpoint.\n\n## The Future of Type on the Web\n\nVariable fonts are not a trend. They are a platform shift. As browser support reaches ubiquity, as design tools integrate variable font controls natively, and as type foundries release increasingly sophisticated variable families, the default expectation for web typography will change.\n\nStatic fonts will not disappear. They remain the right choice for many applications. But the ability to create responsive, expressive, and performant typography with a single file is too compelling to ignore.\n\nThe designers who master variable fonts today will define the typographic landscape of the next decade. The question is not whether to adopt them. The question is how quickly you can begin exploring their potential.`,
        excerpt: 'How variable fonts are transforming web typography—from responsive weight and width to custom brand axes and performant animation.',
        featured_image: 'https://images.unsplash.com/photo-1461301214746-1e790926d323?w=800',
        author: 'Alex Thompson',
        tags: ['Typography', 'Development', 'Design'],
        published: true,
        created_at: '2024-04-10T09:00:00Z',
        updated_at: '2024-04-10T09:00:00Z',
      },
      {
        id: '7',
        title: 'The Business Case for Creative Excellence',
        slug: 'business-case-creative-excellence',
        content: `There is a pervasive myth in business that creative work is a luxury—that design is something you invest in when times are good and cut when times are hard. This myth is not just wrong. It is dangerously wrong. The data is overwhelming: companies that invest in creative excellence consistently outperform their peers across virtually every metric that matters.\n\n## The McKinsey Design Index\n\nIn 2018, McKinsey published the results of a five-year study tracking the design practices of 300 publicly listed companies across multiple industries. The findings were striking. The top quartile of design performers grew revenues and total returns to shareholders at nearly twice the rate of their industry peers. The correlation between design maturity and business performance was stronger than the correlation between R&D spending and business performance.\n\nThis was not a small study. It was rigorous, longitudinal, and cross-industry. And the conclusion was unambiguous: design is not a cost center. It is a growth engine.\n\n## Design-Driven Companies Dominate Markets\n\nThe evidence extends far beyond a single study. In the ten years following the 2008 financial crisis, design-driven companies outperformed the S&P 500 by 219%. Airbnb, which began as a side project with hand-drawn illustrations, is now valued at over $100 billion. Stripe, whose obsessive attention to developer experience design redefined payments infrastructure, is one of the most valuable private companies in history.\n\nThe mechanism is straightforward but profound. In a world of abundance, attention is the scarcest resource. Design is the mechanism by which products capture attention, build trust, and create preference. A well-designed product does not just work better. It feels better. And feeling is the foundation of loyalty.\n\n## The ROI of User Experience\n
Forrester Research has quantified the return on investment for user experience improvements across industries. The results are consistent: every dollar invested in UX generates between $2 and $100 in return. The variance depends on the maturity of the product and the severity of the UX problems being solved, but the direction is universal.\n\nConsider the e-commerce checkout flow. A study by the Baymard Institute found that the average large e-commerce site has 39 usability problems in its checkout process. Fixing these problems can increase conversion rates by 35%. For a site doing $10 million in annual revenue, that is $3.5 million in incremental revenue from UX improvements alone.\n\nWe experienced this firsthand with a client in the subscription software space. Their onboarding flow had a 12% completion rate. Users were dropping off at a form with 14 fields. We redesigned the flow into a three-step progressive disclosure with social proof at each step. Completion rates rose to 67%. Customer acquisition cost dropped by 54%. Annual recurring revenue increased by $2.3 million.\n\n## Design as Competitive Moat\n\nIn commoditized markets, design is often the only sustainable differentiator. When products have feature parity, when pricing is transparent, when distribution is universal, the deciding factor becomes experience. How does it feel to use this product? How confident does it make me? How much do I enjoy the interaction?\n\nApple understood this decades ago. While competitors competed on specs and price, Apple competed on experience. The result is the most valuable company in history. Not because their hardware is objectively superior, but because the total experience of owning, using, and interacting with their products is unmatched.\n\n## The Cost of Bad Design\n\nThe flip side of the business case is equally compelling. Bad design is expensive. Really expensive. A confusing interface generates support tickets. A frustrating checkout flow generates cart abandonment. An unclear value proposition generates missed conversions.\n\nThe total cost of bad design includes not just the immediate lost revenue, but the compounded effect over time. A user who has a bad experience does not just fail to convert. They tell their friends. They leave negative reviews. They become an active detractor. The lifetime cost of a negative experience far exceeds the immediate transaction value.\n\n## Building a Design-Centric Organization\n\nThe companies that derive the most value from design are not those with the largest design teams. They are those with the deepest design integration. Design is not a department. It is a capability that must be distributed across the organization.\n\nThis requires three things: executive sponsorship, cross-functional collaboration, and design literacy. Executive sponsorship ensures that design has a seat at the strategic table. Cross-functional collaboration ensures that design thinking informs product, engineering, and marketing decisions. Design literacy ensures that non-designers understand the principles and can contribute to design quality.\n\nAt NOVA Digital, we work with clients not just to create designs, but to build design capabilities. We run design sprints, establish design systems, train internal teams, and create governance frameworks that sustain creative excellence long after our engagement ends.\n\n## Conclusion\n\nThe business case for creative excellence is not a matter of opinion. It is a matter of evidence. Companies that invest in design grow faster, earn more, and build more durable competitive advantages. The question is not whether your organization can afford to invest in design. The question is whether you can afford not to.`,
        excerpt: 'The overwhelming data proving that design-driven companies outperform their peers—and how to build a business case for creative investment that executives cannot ignore.',
        featured_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
        author: 'Marcus Johnson',
        tags: ['Strategy', 'Business', 'Leadership'],
        published: true,
        created_at: '2024-04-25T14:00:00Z',
        updated_at: '2024-04-25T14:00:00Z',
      },
      {
        id: '8',
        title: 'Emotional Design: Engineering Feelings That Drive Action',
        slug: 'emotional-design-engineering-feelings',
        content: `Every interface creates an emotional response. The question is not whether your product evokes emotion—it absolutely does. The question is whether you are designing that emotion intentionally, or leaving it to chance. Emotional design is the discipline of engineering feelings with the same rigor that engineers apply to functionality. It is not soft. It is not subjective. It is a craft, and it can be taught, measured, and mastered.\n\n## The Three Levels of Emotional Design\n\nDon Norman identified three levels at which design operates emotionally: visceral, behavioral, and reflective. The visceral level is immediate, pre-conscious, and biological. It is the gut reaction you have before your brain has formed a thought. The behavioral level is about use—how the product feels in action, whether it is satisfying, frustrating, or delightful. The reflective level is about meaning—what the product says about you, your values, and your identity.\n\nGreat emotional design operates at all three levels simultaneously. The visceral level captures attention. The behavioral level sustains engagement. The reflective level creates loyalty. Miss any one level, and the emotional experience is incomplete.\n\n## The Visceral Level: Beauty as Function\n\nThe visceral level is where first impressions are formed. Research shows that users form aesthetic judgments about a website within 50 milliseconds. That is faster than conscious thought. The judgment is pre-cognitive, driven by evolutionary wiring that associates symmetry, clarity, and order with safety, health, and competence.\n\nThis means that beauty is not a luxury. It is a functional requirement. An ugly interface triggers the same neurological response as an unclean environment—a subtle but persistent sense of unease that undermines trust and engagement.\n\nBut visceral design is not just about beauty. It is about appropriateness. A fintech app should feel precise and trustworthy. A wellness app should feel calm and organic. A gaming app should feel energetic and immersive. The visceral response must match the product\'s promise.\n\nWe achieve this through what we call "emotional prototyping"—testing visceral responses before a single interaction is built. We show static screens to users and measure their emotional reactions using semantic differential scales. We test color palettes, imagery, and typography in isolation. We refine until the visceral response matches the intended emotion.\n\n## The Behavioral Level: The Psychology of Flow\n\nThe behavioral level is where the product is actually used. This is the domain of interaction design, information architecture, and usability. But it is also the domain of emotion, because the way a product feels to use determines how users feel about it.\n\nMihaly Csikszentmihalyi\'s concept of flow—the state of complete absorption in an activity—is the gold standard for behavioral emotional design. Flow occurs when challenge and skill are balanced, when feedback is immediate, and when goals are clear. A product that creates flow creates joy.\n\nMicro-interactions are the primary mechanism for creating flow. The satisfying click of a well-designed button. The smooth transition between states. The immediate feedback that confirms an action. Each one is a small moment of emotional reward.\n\nBut flow can be broken as easily as it is created. A loading screen with no progress indicator. An error message with no clear path forward. A form that rejects input without explanation. Each one is a moment of frustration that disrupts flow and creates negative emotion.\n\n## The Reflective Level: Identity and Meaning\n\nThe reflective level is the deepest and most durable. It is where products become part of a user\'s identity. The iPhone is not just a phone—it is a statement about who you are. The Patagonia jacket is not just a jacket—it is a statement about what you value. The Peloton bike is not just exercise equipment—it is a statement about your commitment to health.\n\nReflective design requires understanding not just what users want to do, but who they want to be. It requires creating products that align with users\' self-concepts and aspirations.\n\nWe use a framework called "Identity Mapping" to understand this level. We ask: What does using this product say about the user? How does it fit into their self-narrative? What values does it signal? What community does it connect them to?\n\nFor a sustainable fashion brand, the reflective level is about environmental consciousness and ethical consumption. For a productivity tool, it is about ambition and self-improvement. For a social platform, it is about connection and belonging. Each requires a different emotional strategy.\n\n## Measuring Emotional Response\n\nEmotion can be measured. We use a combination of quantitative and qualitative methods to understand how users feel about interfaces.\n\nQuantitative methods include semantic differential scales (users rate interfaces on dimensions like friendly-unfriendly, professional-casual, trustworthy-suspicious), facial expression analysis (using computer vision to detect emotional responses), and galvanic skin response (measuring physiological arousal during interaction).\n\nQualitative methods include emotional journey mapping (tracking emotional states across the user journey), metaphor elicitation (asking users to describe their experience using metaphors), and projective techniques (asking users to assign personalities, animals, or celebrities to interfaces).\n\nThe combination of these methods gives us a rich, multi-dimensional understanding of emotional response. It allows us to design with intention rather than intuition.\n\n## Conclusion\n\nEmotional design is not about manipulation. It is about alignment. It is about creating products that genuinely serve users\' emotional needs as well as their functional ones. It is about understanding that humans are not rational actors—they are emotional beings who use reason to justify emotional decisions.\n\nDesign for emotion, and you design for humans. Design for function alone, and you design for abstractions. The choice is clear.`,
        excerpt: 'How to engineer emotional responses at the visceral, behavioral, and reflective levels—turning interfaces from functional tools into meaningful experiences.',
        featured_image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
        author: 'Elena Rodriguez',
        tags: ['Psychology', 'UX', 'Design'],
        published: true,
        created_at: '2024-05-10T10:00:00Z',
        updated_at: '2024-05-10T10:00:00Z',
      },
    ];
  }

  if (storage.events.length === 0) {
    storage.events = [
      {
        id: '1',
        title: 'Design Systems Workshop',
        description: 'A hands-on workshop covering the fundamentals of building scalable design systems. Learn component architecture, token management, and documentation strategies.',
        location: 'San Francisco, CA',
        event_date: '2024-12-15T09:00:00Z',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        ticket_url: '#',
        capacity: 50,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        title: 'Creative Coding Meetup',
        description: 'Monthly gathering of creative technologists. Share projects, get feedback, and collaborate on experimental work.',
        location: 'Brooklyn, NY',
        event_date: '2024-12-20T18:00:00Z',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
        ticket_url: '#',
        capacity: 100,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '3',
        title: 'UX Research Conference',
        description: 'Join leading UX researchers for a day of insights, case studies, and networking. Topics include qualitative methods, usability testing, and design metrics.',
        location: 'London, UK',
        event_date: '2025-01-10T10:00:00Z',
        image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800',
        ticket_url: '#',
        capacity: 200,
        created_at: '2024-01-01T00:00:00Z',
      },
    ];
  }

  if (storage.products.length === 0) {
    storage.products = [
      {
        id: '1',
        name: 'UI Kit Pro',
        description: 'A comprehensive UI kit with 500+ components, icons, and templates. Built for Figma and Sketch.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600',
        file_url: '#',
        category: 'UI Kits',
        featured: true,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        name: 'Icon Pack Ultimate',
        description: '2000+ vector icons in multiple styles. Fully customizable and ready for any project.',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600',
        file_url: '#',
        category: 'Icons',
        featured: false,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '3',
        name: 'Motion Templates',
        description: '50+ After Effects and Lottie animations for web and mobile apps.',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600',
        file_url: '#',
        category: 'Motion',
        featured: true,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '4',
        name: 'Brand Guidelines Template',
        description: 'Professional brand guidelines template with real-world examples and editable sections.',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600',
        file_url: '#',
        category: 'Templates',
        featured: false,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '5',
        name: '3D Asset Library',
        description: '100+ 3D illustrations and objects for web and presentations. GLB and OBJ formats.',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=600',
        file_url: '#',
        category: '3D',
        featured: true,
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '6',
        name: 'Wireframe Kit',
        description: 'Low and high-fidelity wireframe components for rapid prototyping.',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600',
        file_url: '#',
        category: 'UI Kits',
        featured: false,
        created_at: '2024-01-01T00:00:00Z',
      },
    ];
  }

  if (storage.reviews.length === 0) {
    storage.reviews = [
      {
        id: '1',
        author: 'Alex Thompson',
        rating: 5,
        comment: 'NOVA Digital transformed our online presence completely. Their attention to detail and creative vision exceeded all expectations.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
        created_at: '2024-01-10T00:00:00Z',
      },
      {
        id: '2',
        author: 'Priya Sharma',
        rating: 5,
        comment: 'Working with the team was an absolute pleasure. They delivered a stunning website that perfectly captures our brand essence.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
        created_at: '2024-01-15T00:00:00Z',
      },
      {
        id: '3',
        author: 'James Wilson',
        rating: 4,
        comment: 'Professional, creative, and incredibly responsive. The digital products they created have significantly boosted our conversions.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        created_at: '2024-02-01T00:00:00Z',
      },
      {
        id: '4',
        author: 'Maria Garcia',
        rating: 5,
        comment: 'The design system they built for us has streamlined our entire product development process. Highly recommended!',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
        created_at: '2024-02-20T00:00:00Z',
      },
    ];
  }

  if (storage.gallery_images.length === 0) {
    storage.gallery_images = [
      { id: '1', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600', caption: 'Modern Office Space', category: 'Interior', display_order: 0, created_at: '2024-01-01T00:00:00Z' },
      { id: '2', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600', caption: 'Creative Workspace', category: 'Interior', display_order: 1, created_at: '2024-01-01T00:00:00Z' },
      { id: '3', url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600', caption: 'Brand Identity Project', category: 'Branding', display_order: 2, created_at: '2024-01-01T00:00:00Z' },
      { id: '4', url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600', caption: 'Design Process', category: 'Work', display_order: 3, created_at: '2024-01-01T00:00:00Z' },
      { id: '5', url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600', caption: 'Team Collaboration', category: 'Team', display_order: 4, created_at: '2024-01-01T00:00:00Z' },
      { id: '6', url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600', caption: 'Strategy Session', category: 'Work', display_order: 5, created_at: '2024-01-01T00:00:00Z' },
    ];
  }

  if (storage.showcase_items.length === 0) {
    storage.showcase_items = [
      {
        id: '1',
        title: 'Meridian Finance App',
        description: 'A complete redesign of a financial services platform, focusing on clarity and trust.',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800',
        demoUrl: '/demo/meridian',
        category: 'Fintech',
        client: 'Meridian Capital',
        completion_date: '2024-01-15',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        title: 'Aura Wellness Brand',
        description: 'Brand identity and e-commerce platform for a holistic wellness startup.',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800',
        category: 'Branding',
        client: 'Aura Wellness',
        completion_date: '2024-02-01',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '3',
        title: 'Pixel Games Portfolio',
        description: 'Interactive portfolio website for an indie game development studio.',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
        demoUrl: '/demo/pixel',
        category: 'Entertainment',
        client: 'Pixel Studios',
        completion_date: '2024-02-20',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '4',
        title: 'GreenLeaf E-commerce',
        description: 'Sustainable fashion marketplace with a focus on ethical sourcing transparency.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
        demoUrl: '/demo/greenleaf',
        category: 'E-commerce',
        client: 'GreenLeaf Co.',
        completion_date: '2024-03-01',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '5',
        title: 'SoundWave Music Platform',
        description: 'Streaming platform redesign with immersive audio visualization features.',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
        demoUrl: '/demo/soundwave',
        category: 'Entertainment',
        client: 'SoundWave Inc.',
        completion_date: '2024-03-15',
        created_at: '2024-01-01T00:00:00Z',
      },
      {
        id: '6',
        title: 'MedConnect Healthcare',
        description: 'Patient portal and telemedicine platform for a regional healthcare network.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
        demoUrl: '/demo/medconnect',
        category: 'Healthcare',
        client: 'MedConnect',
        completion_date: '2024-04-01',
        created_at: '2024-01-01T00:00:00Z',
      },
    ];
  }

  saveStorage();
}

seedIfEmpty();

// Blog Posts API
export const blogApi = {
  async getAll(): Promise<BlogPost[]> {
    if (supabase) {
      const { data, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    }
    return [...storage.blog_posts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  async getBySlug(slug: string): Promise<BlogPost | null> {
    if (supabase) {
      const { data, error } = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
      if (error) return null;
      return data;
    }
    return storage.blog_posts.find(p => p.slug === slug) || null;
  },

  async create(post: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>): Promise<BlogPost> {
    const newPost: BlogPost = {
      ...post,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    if (supabase) {
      const { data, error } = await supabase.from('blog_posts').insert(newPost as never).select().single();
      if (error) throw error;
      return data as BlogPost;
    }
    storage.blog_posts.push(newPost as never);
    saveStorage();
    return newPost;
  },

  async update(id: string, updates: Partial<BlogPost>): Promise<BlogPost> {
    const updated = { ...updates, updated_at: new Date().toISOString() };
    if (supabase) {
      const { data, error } = await supabase.from('blog_posts').update(updated as never).eq('id', id).select().single();
      if (error) throw error;
      return data as BlogPost;
    }
    const index = storage.blog_posts.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Post not found');
    storage.blog_posts[index] = { ...storage.blog_posts[index], ...updated } as never;
    saveStorage();
    return storage.blog_posts[index] as BlogPost;
  },

  async delete(id: string): Promise<void> {
    if (supabase) {
      const { error } = await supabase.from('blog_posts').delete().eq('id', id);
      if (error) throw error;
      return;
    }
    storage.blog_posts = storage.blog_posts.filter(p => p.id !== id);
    saveStorage();
  },
};

// Events API
export const eventsApi = {
  async getAll(): Promise<Event[]> {
    if (supabase) {
      const { data, error } = await supabase.from('events').select('*').order('event_date', { ascending: true });
      if (error) throw error;
      return data || [];
    }
    return [...storage.events].sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime());
  },

  async getById(id: string): Promise<Event | null> {
    if (supabase) {
      const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
      if (error) return null;
      return data;
    }
    return storage.events.find(e => e.id === id) || null;
  },
};

// Products API
export const productsApi = {
  async getAll(): Promise<Product[]> {
    if (supabase) {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    }
    return storage.products;
  },

  async getById(id: string): Promise<Product | null> {
    if (supabase) {
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
      if (error) return null;
      return data;
    }
    return storage.products.find(p => p.id === id) || null;
  },
};

// Reviews API
export const reviewsApi = {
  async getAll(): Promise<Review[]> {
    if (supabase) {
      const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    }
    return storage.reviews;
  },
};

// Gallery API
export const galleryApi = {
  async getAll(): Promise<GalleryImage[]> {
    if (supabase) {
      const { data, error } = await supabase.from('gallery_images').select('*').order('display_order', { ascending: true });
      if (error) throw error;
      return data || [];
    }
    return [...storage.gallery_images].sort((a, b) => a.display_order - b.display_order);
  },

  async updateOrder(items: GalleryImage[]): Promise<void> {
    if (supabase) {
      for (const item of items) {
        await supabase.from('gallery_images').update({ display_order: item.display_order } as never).eq('id', item.id);
      }
      return;
    }
    storage.gallery_images = items as never[];
    saveStorage();
  },
};

// Showcase API
export const showcaseApi = {
  async getAll(): Promise<ShowcaseItem[]> {
    if (supabase) {
      const { data, error } = await supabase.from('showcase_items').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    }
    return storage.showcase_items;
  },
};

export default supabase;
