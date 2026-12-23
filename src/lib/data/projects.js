import { caseStudyTemplate } from './caseStudyTemplate.js';
import RushHourVid from '$lib/assets/channels/RushHour.mp4';
import RushHourPoster from '$lib/assets/channels/RushHour.jpg';
import PunchInVid from '$lib/assets/channels/PunchIn.mp4';
import PunchInPoster from '$lib/assets/channels/PunchIn.jpg';
import AboutMiiVid from '$lib/assets/channels/AboutMii.mp4';
import AboutMiiPoster from '$lib/assets/channels/AboutMii.jpg';
import SliderVid from '$lib/assets/channels/Slider.mp4';
import SliderPoster from '$lib/assets/channels/Slider.jpg';
import LoadingIconVid from '$lib/assets/channels/LoadingIcon.mp4';
import LoadingIconPoster from '$lib/assets/channels/LoadingIcon.jpg';
import DontDieVid from '$lib/assets/channels/DontDie.mp4';
import DontDiePoster from '$lib/assets/channels/DontDie.jpg';
import ResumeVid from '$lib/assets/channels/Resume.mp4';
import ResumePoster from '$lib/assets/channels/Resume.jpg';
import ThrowbackVid from '$lib/assets/channels/Throwback.mp4';
import ThrowbackPoster from '$lib/assets/channels/Throwback.jpg';
import DashboardVid from '$lib/assets/channels/Dashboard3DW.mp4';
import DashboardPoster from '$lib/assets/channels/Dashboard3DW.jpg';
import WebsiteVid from '$lib/assets/channels/Website3DW.mp4';
import WebsitePoster from '$lib/assets/channels/Website3DW.jpg';
import TractVid from '$lib/assets/channels/Tract.mp4';
import TractPoster from '$lib/assets/channels/Tract.jpg';
import Not404Vid from '$lib/assets/channels/Not404.mp4';
import Not404Poster from '$lib/assets/channels/Not404.jpg';
import PartyIslandsVid from '$lib/assets/channels/PartyIslands.mp4';
import PartyIslandsPoster from '$lib/assets/channels/PartyIslands.jpg';

// Every channel on the Wii Menu, in order. This is the single source of truth:
// the grid, the channel popup ("Details") and the case-study pages all read from here.
//
// - preview:     looping video + poster frame shown on the tile and in the popup
// - description: short blurb shown under "Details" in the popup
// - route:       optional custom page (e.g. /resume). Otherwise, a channel with
//                `sections` opens its case study at /projects/<slug>, and a channel
//                without `sections` shows "Coming soon" when you press Start.
export const projects = [
    {
        slug: "about",
        name: "About Mii",
        preview: { video: AboutMiiVid, poster: AboutMiiPoster },
        description: "Who I am, how I found UI/UX design, and how to reach me.",
        route: "/about"
    },
    {
        slug: "resume",
        name: "Resume",
        preview: { video: ResumeVid, poster: ResumePoster },
        description: "My resume. View it here or download the PDF.",
        route: "/resume"
    },
    {
        slug: "tract",
        name: "trACT",
        preview: { video: TractVid, poster: TractPoster },
        tagline: "Redesigning a startup's website from an audit up, and moving it off an expensive website builder without losing what the owner relied on.",
        coverImage: "/projects/tract/cover.webp",
        linkPreview: "/projects/tract/preview.jpg",
        description: "A full redesign of trACT Software's website, from a site audit to a new sitemap, every page, and an analytics dashboard. Live since November 2026.",
        role: "UI/UX Designer & Front-End Developer · Team of 2",
        timeline: "May – November 2026 · launched November 2026",
        tools: ["Figma", "FigJam", "Next.js", "Tailwind CSS"],
        liveLink: "https://tractsoftware.ca",
        liveLinkLabel: "Visit the Live Site",

        overview: "trACT is a Canadian startup that makes workplace investigation software for HR professionals. Its website was built and hosted on Wix, which was costly for a small company and still had design, mobile and SEO problems. With my teammate Sam Deitz, I audited the site and presented our findings and a plan to the owner, then redesigned it from the sitemap up: every page, new logo and favicon options, the header and navigation, cookie consent, and an analytics dashboard to replace what Wix gave them. I designed all of it myself in Figma, built the analytics dashboard's front end, and built the website's front end together with Sam, including the final polish and edits. Sam built the content system, analytics pipeline and hosting. The new site launched at the end of November 2026, and we still meet with the owner to help with updates.",

        sections: [
            {
                heading: "Starting With an Audit",
                blocks: [
                    { type: "text", content: "Before designing anything, Sam and I reviewed the site against checklists for design and layout, functionality, mobile, content, site features and technical SEO, and checked where it ranked for its key searches. We presented the results to the owner as a written assessment: what the site did well, what it didn't, and specific recommendations for each page.\n\nThe site was fast and its content was clear and concise. The problems were in how it was laid out and navigated:" },
                    {
                        type: "list",
                        items: [
                            "A thick header pushed the main message and the \"Register for free\" button below the fold, and the headline sat on a busy photo with clashing colours.",
                            "The Login link looked like part of the menu but went to a different site, and there was no logo linking back home.",
                            "On phones, the submenu was hard to tap and the pricing cards scrolled inside their own box, so prices looked cut off.",
                            "The contact form was solid orange, and the FAQ and Blog pages used thin grey text that strayed from the brand and was hard to read.",
                            "Inconsistent page titles, missing page headings and \"Tract\" vs \"trACT\" spellings weakened both trust and search results."
                        ]
                    },
                    { type: "image", src: "/projects/tract/audit-design.webp", caption: "One page of our assessment: the design and layout checklist and what we observed.", narrow: true }
                ]
            },
            {
                heading: "A Plan the Owner Could Afford",
                blocks: [
                    { type: "text", content: "Wix was the biggest cost, but it also gave the owner two things she relied on: editing the site herself, and analytics. Our plan had to keep both while cutting the cost. We presented the options side by side, with what each one could and couldn't do for her." },
                    {
                        type: "decision",
                        decision: "A custom site with a content editor, on services the company already paid for",
                        why: "The owner can still update blog posts, FAQs, pricing and images herself through a content editor, without touching code. Hosting moved onto cloud services the company was already paying for, instead of a website-builder subscription.",
                        tradeoff: "Editors control the content but not the layout, so they can't drag sections around like in Wix."
                    },
                    {
                        type: "decision",
                        decision: "Replace Wix analytics by combining three free tools into one dashboard",
                        why: "I researched what Google Analytics, Google Search Console and Microsoft Clarity each offer for free. Together they cover visitors, search performance and pain points like rage clicks and dead clicks, so the owner keeps everything Wix showed her in one place.",
                        tradeoff: "Each service limits how often its data can be requested, so the dashboard updates daily rather than live."
                    },
                    { type: "image", src: "/projects/tract/plan-analytics.webp", caption: "From our plan presentation: weighing analytics options for the owner.", narrow: true }
                ]
            },
            {
                heading: "Redesigning Every Page",
                blocks: [
                    { type: "text", content: "I reorganized the sitemap around what visitors come for: Tutorials, Pricing, Resources, FAQ, Blog and Contact. Then I redesigned every page in Figma, keeping trACT's green and orange but giving each page more white space, clearer hierarchy and a layout that holds up on phones. I also designed several new logo and favicon options, since trACT's two sites shared one favicon that was too small to read." },
                    {
                        type: "decision",
                        decision: "A thinner header, a logo that goes home, and Login as its own button",
                        why: "I explored several header and menu ideas to simplify the old one. The final header is thinner, so the main message fits above the fold. The logo links home, which freed a menu slot. Login became a separate orange button, because it leads to trACT's app on another site and shouldn't look like a page of this one.",
                        tradeoff: "One more distinct button competing for attention in the header."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/tract/before-home.webp", caption: "Before: a thick header, and a headline that is hard to read over the photo" },
                            { src: "/projects/tract/after-home.webp", caption: "After: a thinner header, with the message and button on a plain background" }
                        ]
                    },
                    {
                        type: "decision",
                        decision: "Watch Now became Tutorials, with a list to jump to each video",
                        why: "The old page opened on one long column of videos. A short list of every tutorial at the top lets visitors jump straight to the one they need.",
                        tradeoff: "Visitors have to choose a video instead of starting one straight away."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/tract/before-watch.webp", caption: "Before: Watch Now" },
                            { src: "/projects/tract/after-tutorials.webp", caption: "After: Tutorials, with every video one click away" }
                        ]
                    },
                    { type: "text", content: "The same principles carried through the rest of the site: a softer two-column contact form, FAQ questions you can scan at a glance, and Blog and FAQ pages that finally match the brand." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/tract/before-contact.webp", caption: "Before: a solid orange contact form" },
                            { src: "/projects/tract/after-contact.webp", caption: "After: a calmer form in two columns" }
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/tract/before-faq.webp", caption: "Before: thin grey FAQ text" },
                            { src: "/projects/tract/after-faq.webp", caption: "After: questions you can scan and open" }
                        ]
                    }
                ]
            },
            {
                heading: "An Analytics Dashboard for the Owner",
                blocks: [
                    { type: "text", content: "I sketched low-fidelity wireframes of the dashboard on my iPad, deciding which of the three tools' numbers the owner actually needs and how to group them, then turned them into a high-fidelity prototype in Figma. It lives in a private admin area of the site, alongside account screens where team members update their profile and, with permission, invite new users. I built the dashboard's whole front end myself, so I could keep refining the design in the browser. Lots of trial and error went into the buttons and animations across the site and dashboard." }
                ]
            },
            {
                heading: "Privacy and Search",
                blocks: [
                    {
                        type: "decision",
                        decision: "Visitors choose before any analytics run",
                        why: "Moving to our own analytics meant handling cookie consent ourselves. I researched the requirements and designed a banner that explains in one sentence what's collected, with Decline and Accept given equal weight. The site remembers the choice, and analytics follow it.",
                        tradeoff: "Some visitors will decline, so the dashboard won't count everyone."
                    },
                    { type: "image", src: "/projects/tract/cookie-banner.webp", caption: "The cookie choice on the new home page." },
                    { type: "text", content: "I also worked on search: one title format for every page, shorter meta descriptions, a main heading on every page and alt text on images, all from our audit, plus making the site easy for AI search tools to understand." }
                ]
            },
            {
                heading: "Where It Stands",
                blocks: [
                    { type: "text", content: "The new site launched at the end of November 2026 at tractsoftware.ca. Sam and I still meet with the owner every so often to help with anything she wants to change, update or add.\n\nThe audit set the tone for everything after it. Showing the owner what worked, what didn't and why turned the redesign into a shared plan instead of a matter of taste. Next, I'd use the new analytics and Clarity's session data to see how visitors actually move through the redesigned pages." }
                ]
            }
        ]
    },
    {
        slug: "not404",
        name: "Not 404",
        preview: { video: Not404Vid, poster: Not404Poster },
        tagline: "See the turn before you reach it: 3D maps of real buildings, made by the people who know them and opened from a link.",
        coverImage: "/projects/not404/cover.webp",
        linkPreview: "/projects/not404/preview.jpg",
        description: "A 3D indoor wayfinding app my team built in 36 hours at Hack Western 13. I named it, designed the brand and designed every screen visitors and map owners see.",
        role: "Design Lead · Team of 4",
        timeline: "36 hours · Hack Western 13 · November 2026",
        tools: ["Figma"],
        liveLink: "https://not404-alpha.vercel.app",
        liveLinkLabel: "Try the Live Demo",

        overview: "Not 404 turns a phone's LiDAR scan of a building into a 3D map that anyone can open from a link and use to find their way, with no app and no account. My team of four built it in 36 hours at Hack Western 13, under the theme \"Discover the unknown.\" I led design: I named the product, created the brand and design system, and designed everything a visitor or map owner sees, from the landing page to the 3D map viewer, with accessibility built in from the start.",

        sections: [
            {
                heading: "The Problem",
                blocks: [
                    { type: "text", content: "People get lost inside unfamiliar buildings, and the tools they have stop at the front door. Map apps show the outside of a building. Floor plans are flat, hard to read and quickly out of date. Even an \"accessible\" checkmark doesn't tell you where the elevator is or whether the hallway turns.\n\nWe felt it at the hackathon itself, watching first-time visitors hunt for rooms, booths and washrooms, and it's the same on campuses, in hospitals and on trails. The theme pushed us toward one question: what if you could see the turn before you reach it? Accessibility was part of the idea from the start. Someone who uses a wheelchair needs to know about stairs and elevators before they arrive, not after." },
                    { type: "quote", content: "Never 404 in real life.", attribution: "Our tagline. A 404 is the web's \"not found\" error, and Not 404 makes real places findable." }
                ]
            },
            {
                heading: "How It Works",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Scan: a map owner walks the space with a LiDAR iPhone, and our capture app records its 3D shape, colour and photos.",
                            "Share: they upload the scan, choose Public, Unlisted or Private, and get a link and a QR code.",
                            "Open: a visitor opens the link in their phone's browser, signed out, and sees the real space in 3D. They can orbit it or walk inside, like Street View.",
                            "Navigate: they pick a start and a destination and follow a route with step-by-step directions. \"Avoid stairs\" changes the route for that trip.",
                            "Landmarks: AI suggests cues like \"Turn left at the purple mural,\" and the owner approves each one before visitors see it."
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/not404/scanning.webp", caption: "Scanning a staircase with our iPhone capture app, built by Anish Jami" },
                            { src: "/projects/not404/walk-inside.webp", caption: "A visitor walking inside the shared scan" }
                        ]
                    },
                    { type: "text", content: "My teammates owned the rest: Sam Deitz built the backend, automatic routing and walk-inside mode, Krishna Panicker built the AI landmark service and named places, and Anish Jami built the iPhone capture app." }
                ]
            },
            {
                heading: "Scoping 36 Hours",
                blocks: [
                    {
                        type: "decision",
                        decision: "Ranked every feature by what the demo needed, and cut the rest",
                        why: "Our first feature list (accounts, public and private maps, community search, events, live alerts) was weeks of work. I ranked features by what a judge needed to see the idea work: the shared map viewer, upload and sharing, landmark review and the landing page. Comments, feeds and a calendar were cut.",
                        tradeoff: "Map owners got fewer tools, but the demo was finished instead of half-built."
                    }
                ]
            },
            {
                heading: "A Brand That Reads Like Signage",
                blocks: [
                    { type: "text", content: "I named the product, wrote the tagline and designed the logo, where the 0 is a coral \"you are here\" ring. The design system pairs a cream, forest green and coral palette with type that feels like wayfinding." },
                    {
                        type: "decision",
                        decision: "Kept the team's coral, but only where it passes contrast",
                        why: "I measured every colour pairing instead of trusting the palette. Coral text on cream was only 2.2:1 and white on coral 2.6:1, both failing WCAG. So coral became fills, the route line, and buttons with dark text (6.3:1), and a darker rust (5.1:1) carries coral-coloured text.",
                        tradeoff: "The brightest coral can never be used for text."
                    },
                    {
                        type: "decision",
                        decision: "Road-sign headlines and a typeface made for low-vision readers",
                        why: "Headlines use Overpass, based on the Highway Gothic of road signs, so they read as wayfinding. Body text uses Atkinson Hyperlegible, designed by the Braille Institute for low-vision readers, which fits a product built around accessibility.",
                        tradeoff: "Two typefaces to load instead of one."
                    },
                    { type: "image", src: "/projects/not404/who-its-for.webp", caption: "\"Who it's for\" on the landing page, with road-sign labels for each kind of trip." }
                ]
            },
            {
                heading: "Making Raw Scans Readable",
                blocks: [
                    { type: "text", content: "Real phone scans didn't look like our plans. Ceilings hid the inside, colours came out dull, and scans had holes and floating fragments. I redesigned the map viewer around what the scans actually looked like." },
                    {
                        type: "decision",
                        decision: "A wall cutaway instead of guessing where ceilings are",
                        why: "Visitors can switch between Low walls, No ceiling and Everything, so they can see into the space from above like a dollhouse. I also corrected the scan colours and added a clean-up step that fills small holes and removes floating fragments.",
                        tradeoff: "Low walls hides some of the real detail, so Everything stays one tap away."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/not404/view-everything.webp", caption: "Everything: the raw scan, with its ceiling hiding the inside" },
                            { src: "/projects/not404/view-low-walls.webp", caption: "Low walls: the same space, readable at a glance" }
                        ]
                    },
                    {
                        type: "decision",
                        decision: "Every 3D view sits on a near-black green",
                        why: "Coloured scan points washed out on cream. The landing page alternates cream and dark bands, so the 3D always sits on dark.",
                        tradeoff: "The site switches between light and dark sections instead of keeping one background."
                    },
                    {
                        type: "decision",
                        decision: "Full-screen 3D on phones, with controls within thumb reach",
                        why: "Visitors use it standing in a hallway, often with one hand, so the 3D fills the screen and the controls sit at the bottom.",
                        tradeoff: "Less room for directions on screen at once, so the route card stays compact."
                    }
                ]
            },
            {
                heading: "Designing for Every Visitor",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "An \"Avoid stairs\" switch on every map, plus settings for text size, reduced motion and avoiding stairs by default.",
                            "Words that work for any place: \"map owner,\" not \"organizer,\" and \"Avoid stairs\" never asks why.",
                            "Keyboard controls for the 3D map, a skip link, and focus rings that stay above 3:1 contrast.",
                            "Automated accessibility checks found no WCAG A or AA violations on the main pages."
                        ]
                    },
                    {
                        type: "decision",
                        decision: "Footprints on the landing page, a neutral route line in the app",
                        why: "Footprints sell \"discover the unknown\" on the landing page, but some visitors roll rather than walk, so routes inside the app are a plain line.",
                        tradeoff: "The app loses a bit of the landing page's personality."
                    },
                    {
                        type: "decision",
                        decision: "One animation per section, and nothing takes over scrolling",
                        why: "Motion should explain, not decorate. With reduced motion turned on, every section simply shows its finished state.",
                        tradeoff: "Fewer flashy moments than a typical hackathon landing page."
                    }
                ]
            },
            {
                heading: "Showing It Works at the Judging Table",
                blocks: [
                    {
                        type: "decision",
                        decision: "The landing page hero is the product itself",
                        why: "Instead of a stock illustration, a real scan assembles from scattered points and a route draws through it, so judges see it working before anyone explains it. A QR code lets them open a real map on their own phones, and the hero replays itself after 20 idle seconds so the booth laptop never sat still.",
                        tradeoff: "A live 3D hero is heavier to load than a still image."
                    },
                    { type: "image", src: "/projects/not404/landing-hero.webp", caption: "The landing page hero: a real scan with a route drawn through it, and a QR code to try it on your phone." }
                ]
            },
            {
                heading: "Keeping It Online",
                blocks: [
                    { type: "text", content: "A few weeks after the hackathon, the paid server shut down and the database trial ran out, and most uploaded scans went with them. I had backed up the database, and two real scans survived on my laptop, so I rebuilt Not 404 as a free, view-only demo. The landing page, community maps, the Hack Western event and the 3D viewer all work as before, and I shrank the two scans from about 30 MB each to 3 MB so they open quickly on phones." }
                ]
            },
            {
                heading: "Reflection",
                blocks: [
                    { type: "text", content: "Cutting scope early was a design decision, not a compromise: the ranked feature list is why we demoed a finished product. Measuring the palette before trusting it caught a failing coral before it spread across every screen. And real data changed the design more than any brainstorm did: the wall cutaway, the colour fixes and the dark backgrounds all came from looking at actual scans.\n\nNext, I'd test routes with visitors who use wheelchairs or have low vision, since our accessibility choices haven't been tested with the people they're for yet. I'd also explore capturing spaces with phones that don't have LiDAR, and showing which floor you're on in multi-storey buildings." }
                ]
            }
        ]
    },
    {
        slug: "3dw-dashboard",
        name: "3DW Dashboard",
        tagline: "Turning an unfinished member dashboard into one clear place for Western students to submit and track their 3D prints.",
        coverImage: "/projects/3dw-dashboard/cover.webp",
        linkPreview: "/projects/3dw-dashboard/preview.jpg",
        coverPosition: "left top",
        preview: { video: DashboardVid, poster: DashboardPoster },
        description: "Redesigning and rebuilding 3D Western's member dashboard so students always know what stage their print is in and what to do next. In progress.",
        role: "UI/UX Designer & Front-End Developer",
        timeline: "Oct 2026 – ongoing · pre-launch",
        tools: ["Figma", "FigJam", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],

        overview: "The 3D Western dashboard is where Western students submit and track 3D print jobs at the makerspace. I joined its front-end team in October 2026, just before launch, to fix an experience that was never finished. I'm redesigning and rebuilding it around one question: does a student know what stage their print is in, and what to do next?",

        sections: [
            {
                heading: "The Problem",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Three job pages, two of which showed the same data in different ways.",
                            "A job flow that skipped the real process. Jobs went straight from \"uploaded\" to \"in queue\", even though staff review every print first.",
                            "A create-job form with a red rate-limit warning that made it look like you weren't allowed to submit.",
                            "A look that didn't match the 3D Western website, so the brand felt like two products."
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/before-print-history.webp", caption: "Before: Print History" },
                            { src: "/projects/3dw-dashboard/before-my-jobs.webp", caption: "Before: My Jobs, the same data as a table" }
                        ]
                    }
                ]
            },
            {
                heading: "Designing the Job Flow Around Reality",
                blocks: [
                    { type: "text", content: "I ran a FigJam board with the team to map how a print actually moves through the makerspace: Draft → Submitted for review → In queue → Printing → Ready for pickup, with a Declined branch where staff explain what to fix.\n\nThen I checked every stage and feature against what the backend could support. Much of it didn't exist yet, like the review stage, drafts, priority requests and status emails." },
                    { type: "image", src: "/projects/3dw-dashboard/figjam-lifecycle.webp", caption: "The FigJam board mapping every job stage, what each one needs to show, and ideas for the dashboard home." },
                    {
                        type: "decision",
                        decision: "Turned missing features into backend requests instead of cutting them",
                        why: "I wrote a shared requirements doc with 29 requests for the backend team, each with why the interface needs it. I built every job stage as its own piece of the interface, so a new stage is a small change in one place, not a redesign.",
                        tradeoff: "Some of the designed flow can't launch on day one, but none of it is faked, and it can ship as the backend catches up."
                    }
                ]
            },
            {
                heading: "One Jobs Page, and a Page for Every Job",
                blocks: [
                    { type: "text", content: "I merged the three job pages into one. Every job is a card with a status colour, a plain-English line like \"Your design is printing,\" and one obvious next action." },
                    { type: "image", src: "/projects/3dw-dashboard/my-jobs-list.webp", caption: "The unified My Jobs page." },
                    {
                        type: "decision",
                        decision: "A card list with page numbers, plus a table for power users",
                        why: "Students with 3 jobs never see page numbers, and students with 200 keep their place when they open a job and go back, which \"Load more\" can't do. Heavy users like entrepreneur accounts can switch to a compact table.",
                        tradeoff: "Two layouts to maintain for the same data."
                    },
                    { type: "image", src: "/projects/3dw-dashboard/my-jobs-table.webp", caption: "The compact table view, for students who print a lot." },
                    {
                        type: "decision",
                        decision: "A dedicated page for each job instead of a popup",
                        why: "There's too much per job for a popup on a phone. A real page also gives every job a link that future \"your print is ready\" emails can point to. Its top panel changes with the stage: a progress bar while printing, pickup details when ready, and the reason plus next steps when declined.",
                        tradeoff: "Opening a job is a full page change instead of a quick peek."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/details-printing.webp", caption: "A job that's printing" },
                            { src: "/projects/3dw-dashboard/details-failed.webp", caption: "A failed print, with what went wrong and what to do next" }
                        ]
                    }
                ]
            },
            {
                heading: "A Form That Says Yes",
                blocks: [
                    { type: "text", content: "Every student used to see a red warning that their project was \"subject to heavy rate limiting.\" I replaced it with a neutral meter (\"3 of 5 prints left this month\") so students know where they stand before they start. I also turned form labels into plain questions like \"What's it for?\", with options you tap instead of a dropdown and jargon-heavy radio buttons." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/form-before-top.webp", caption: "Before: the top of the form" },
                            { src: "/projects/3dw-dashboard/form-before-bottom.webp", caption: "Before: a red rate-limit warning, a dropdown and dense radio options" }
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/form-top.webp", caption: "After: the usage meter, shown here for a student who's out of prints" },
                            { src: "/projects/3dw-dashboard/form-bottom.webp", caption: "After: plain questions with tappable choices" }
                        ]
                    }
                ]
            },
            {
                heading: "One Brand Across Two Products",
                blocks: [
                    { type: "text", content: "I brought the design system from my 3D Western website redesign into the dashboard, with the same colours, typefaces, buttons and logos, and added a light mode built from the same palette. I also gave every job stage its own colour, used everywhere a job appears, with text shades adjusted so they stay readable in both modes." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/brand-website.webp", caption: "The 3D Western website" },
                            { src: "/projects/3dw-dashboard/brand-dashboard.webp", caption: "The dashboard, in the same visual language" }
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-dashboard/login-dark.webp", caption: "Dark mode, the default, matching the website" },
                            { src: "/projects/3dw-dashboard/login-light.webp", caption: "Light mode, built from the same palette" }
                        ]
                    }
                ]
            },
            {
                heading: "Where It Stands",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "3 job pages became 1, with a clear stage and next step for every job.",
                            "One visual system across the website and dashboard.",
                            "Thumb-friendly controls from testing the whole flow on a real phone.",
                            "29 backend requests that let the review stage, priority requests and status emails ship next."
                        ]
                    },
                    { type: "text", content: "The biggest lesson: check the design against real data before building it. Doing that early is why the popup became a page and the \"top xx% user\" badge waited (it would have told new users they were in the top 92%). It also turned \"we can't do that yet\" into a plan instead of a dead end." }
                ]
            }
        ]
    },
    {
        slug: "3dwestern",
        name: "3DW Website",
        tagline: "Redesigning 3D Western's website to get students to training and the dashboard fast, while showing sponsors what the makerspaces make possible.",
        coverImage: "/projects/3dw-website/cover.webp",
        linkPreview: "/projects/3dw-website/preview.jpg",
        preview: { video: WebsiteVid, poster: WebsitePoster },
        description: "A full redesign of the 3D Western Makerspaces website, built to route students to training and the dashboard and to show sponsors the community's impact. Launching soon.",
        role: "UI/UX Designer & Front-End Developer",
        timeline: "Summer 2026 – ongoing · launching soon",
        tools: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],

        overview: "3D Western started as a student 3D printing club and has grown into two makerspaces at Western University, partnered with Morrissette Entrepreneurship, where any student can use 3D printers, laser cutters, CNC machines, a waterjet and woodworking tools for free. Its website hadn't grown with it. I redesigned every page and built the site's front end, guided by the president's vision and bi-weekly syncs with the VPs, while a teammate set up the content management system. It launches alongside the new member dashboard.",

        sections: [
            {
                heading: "The Problem",
                blocks: [
                    { type: "text", content: "The old site was visually unpolished, slow to load and didn't give visitors a clear path anywhere. It also had to serve two audiences who want almost opposite things:" },
                    {
                        type: "list",
                        items: [
                            "Students need to get to mandatory safety training and the job dashboard, both of which live on separate platforms, as quickly as possible.",
                            "Sponsors and the university need to see what the makerspaces actually produce, so they keep supporting them."
                        ]
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-website/before-hero.webp", caption: "Before: a 3D model hero that was slow to load" },
                            { src: "/projects/3dw-website/after-hero.webp", caption: "After: a video hero of the machines, with clear next steps" }
                        ]
                    }
                ]
            },
            {
                heading: "A Clear Path for Students",
                blocks: [
                    {
                        type: "decision",
                        decision: "Signposted training and the dashboard instead of rebuilding them",
                        why: "Training lives on Western's learning platform (OWL Brightspace) and print jobs live in the dashboard. Instead of copying either into a marketing site, I made them the two buttons that are always in the header, \"Training\" and \"Go To Dashboard\", so students are one click from where they need to go on every page.",
                        tradeoff: "Students leave the website to finish those tasks, so each destination has to make sense on its own."
                    },
                    { type: "text", content: "I also restructured the navigation around what visitors come for (About Us, Explore, Events, Blog and Projects) and designed a Training page that lays out the path step by step: complete the required Level 1 safety training first, then choose a certification track." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-website/training.webp", caption: "The Training page: Level 1 first, then pick a track" },
                            { src: "/projects/3dw-website/events.webp", caption: "The events calendar, which the dashboard links to" }
                        ]
                    }
                ]
            },
            {
                heading: "Showing Impact Without Metrics",
                blocks: [
                    { type: "text", content: "Sponsors want proof of impact, but the club didn't have hard data yet. So I designed the Explore, Projects and Blog pages to make the case with stories: student project showcases that pair builds with their makers, a rotating student spotlight, announcements and a social feed. I also built a sponsor carousel that sits alongside the projects sponsors help fund. It's ready to fill as the club signs more sponsors." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-website/explore-showcase.webp", caption: "The Projects Showcase on the Explore page" },
                            { src: "/projects/3dw-website/explore-spotlight.webp", caption: "Student Spotlight, telling the story behind a project" }
                        ]
                    }
                ]
            },
            {
                heading: "A Tech-Forward Identity",
                blocks: [
                    {
                        type: "decision",
                        decision: "Moved from a light theme to a dark, tech-forward one",
                        why: "The partnership with Morrissette Entrepreneurship turned a passion club into an official university makerspace, and the site needed to look the part. I built a dark component library from the branding team's colours, with purple accents and three typefaces, that the member dashboard now shares.",
                        tradeoff: "Dark themes make contrast easy to get wrong, so I checked text and buttons against WCAG contrast guidelines throughout."
                    },
                    {
                        type: "decision",
                        decision: "Replaced the 3D model hero with a video of the real machines",
                        why: "The 3D model was a fun novelty, but it delayed the page loading, which is the opposite of what a student trying to reach training needs. A lazy-loaded video loads faster and shows the actual equipment.",
                        tradeoff: "We gave up a memorable interaction in exchange for speed and a more honest picture of the space."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/3dw-website/before-makerspaces.webp", caption: "Before: The Makerspaces section" },
                            { src: "/projects/3dw-website/after-makerspaces.webp", caption: "After: the same content in the new identity" }
                        ]
                    }
                ]
            },
            {
                heading: "Where It Stands",
                blocks: [
                    {
                        type: "list",
                        items: [
                            "Every page redesigned, from the homepage to new Explore, Events, Blog, Projects and Training pages.",
                            "Training and the dashboard are one click away from every page.",
                            "A design system shared with the member dashboard, so both feel like one brand.",
                            "Built from reusable components so the team can keep updating it through the school year. The site launches together with the dashboard."
                        ]
                    },
                    { type: "text", content: "The biggest lesson was designing through indirect communication. I rarely spoke with the president who set the vision, so I worked through bi-weekly syncs with the VPs. High-fidelity prototypes became my best tool: instead of debating abstract ideas, a concrete Figma screen let us test assumptions quickly, scrap what didn't work, and balance what leadership imagined with what was practical to build." }
                ]
            }
        ]
    },
    {
        slug: "throwback",
        name: "Throwback",
        tagline: "A mobile app concept for reconnecting with friends from every school you've been to, from elementary to university, even when their names, faces and handles have changed.",
        coverImage: "/projects/throwback/cover.webp",
        linkPreview: "/projects/throwback/preview.jpg",
        preview: { video: ThrowbackVid, poster: ThrowbackPoster },
        description: "A 24-hour mobile app concept for reconnecting with old school friends. Won Most Accessible at Western Founders Network's Product Design Sprint.",
        role: "Product Designer · Team of 3",
        timeline: "24-hour design sprint · March 2026",
        tools: ["Framer"],
        award: "Most Accessible by Telus, Western Founders Network Product Design Sprint",
        liveLink: "https://beloved-gecko-707341.framer.app/",
        liveLinkLabel: "View Presentation Site",

        overview: "At Western Founders Network's Product Design Sprint, my team had 24 hours to answer an open-ended brief: recapture what made the internet of 2016 feel so alive, in a way that works for people today. We designed Throwback, a free mobile app that helps people find old classmates through the schools and graduating years they shared, not the names and handles they may have changed since, with layered verification so reconnecting stays safe. As the team's designer, I sketched and designed the low-fidelity screens and set the direction, then built the high-fidelity Framer prototype together with my two teammates, who came from development backgrounds. Throwback won the Most Accessible award, presented by Telus, at an event of about 150 participants.",

        sections: [
            {
                heading: "The Brief: Bring Back 2016",
                blocks: [
                    { type: "text", content: "The sprint's brief was intentionally open. 2016 had a distinct texture, and today's internet, smoother, faster and more personalized, has sanded a lot of it away. Our job was to turn that feeling into a how-might-we problem and design a product that brings some of it back for people today. The brief offered threads to pull on, from lo-fi imperfection to serendipity to the archive of our past selves, but we kept coming back to community.\n\nWhen my teammates and I thought back to 2016, we all landed on the same thing: the friends we saw every day in elementary school. Most of us went on to different high schools and slowly lost touch. Nobody had a falling out. We just drifted. And it doesn't stop at elementary school: it happens again between high school and university, and every time someone switches schools or moves.\n\nWhen we talked about actually finding those people again, the problem became clear. Social platforms assume you already know who you're looking for. Ten years later, people look different, they've changed their handles, and some have changed their last names. The thing we still share with them, the school and the year, is the one thing no search bar lets you search by.\n\nWe weren't alone in this. In a 2024 study by psychologists at the University of Sussex and Simon Fraser University, 90% of participants had lost touch with a friend they still cared about, yet most felt hesitant about reaching back out. That told us finding people was only half the problem. Reaching out also had to feel less awkward." },
                    { type: "quote", content: "How might we help people find and reconnect with friends they've lost touch with, when their names, faces and social handles may all have changed?", attribution: "Our problem statement" }
                ]
            },
            {
                heading: "Who We Designed For",
                blocks: [
                    { type: "text", content: "We built our persona, Julie Ferazzo, a 20-year-old second-year Biology student at Western University in London, Ontario. She misses the community she grew up with, but between classes and a busy schedule, she doesn't have the time or nerve for awkward one-off messages to people she hasn't talked to in years." },
                    { type: "image", src: "/projects/throwback/persona.webp", caption: "Julie's needs, goals, pains and concerns." },
                    { type: "text", content: "Each of Julie's needs became a feature we had to answer for:" },
                    {
                        type: "list",
                        items: [
                            "School-specific filtering → Find suggests people by school, graduating class and area.",
                            "Customizable organization → the Throwback Board, a home screen she arranges herself.",
                            "Low-commitment engagement → automatic school group chats and pinned friends, so reconnecting can start in a group instead of a cold message.",
                            "Event transparency → every event shows its host, location, date and who's attending before she RSVPs, which also answers her worry about showing up to an empty party."
                        ]
                    }
                ]
            },
            {
                heading: "The Concern That Reshaped the Brief",
                blocks: [
                    { type: "text", content: "Writing out Julie's concerns surfaced a problem we hadn't planned for: safety and creeps. An app that matches you with people from your past works a lot like a matchmaking app, and that makes it attractive to stalkers and to people who fake an identity to get close to someone. If users couldn't trust that the person messaging them was really their old classmate, the whole idea fell apart.\n\nSo safety became a design requirement, not a feature. We looked at how schools already verify students, and found that every option on its own had a gap. School emails get deleted after you graduate (several of ours, like our old TVDSB accounts, were already gone). Not everyone kept their old student card. Photos alone are easy to fake. We worked through those edge cases on paper, from schools that aren't in our list to names that can't be found in school records." },
                    { type: "image", narrow: true, src: "/projects/throwback/sketch-edge-cases.webp", caption: "Early notes on edge cases: a school that can't be found, a name that isn't in school records, and checking age with ID." },
                    { type: "text", content: "Instead of relying on one check, we layered them:" },
                    {
                        type: "list",
                        items: [
                            "Prove you're you: a government ID, like a driver's licence, confirms a user's real name and age.",
                            "Prove you were there: an old student card or a school email that still works ties a user to the schools on their profile.",
                            "Let people recognize you: every profile pairs a \"then\" photo with a \"now\" photo, so classmates can recognize each other the way they actually remember one another."
                        ]
                    },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/lofi-profile.webp", caption: "Lo-fi profile with the then-and-now photo slots" },
                            { src: "/projects/throwback/profile.webp", caption: "Final profile: then-and-now photos, schools, contacts and polaroid snapshots" }
                        ]
                    }
                ]
            },
            {
                heading: "From Sketches to Structure",
                blocks: [
                    { type: "text", content: "With 24 hours, we kept everything rough until it had to be real. We started on paper with logo directions, account creation, messaging and group chats, then I designed low-fidelity wireframes in GoodNotes on my iPad for the five core screens: the Throwback Board, Friends, Groups, Events and Profile. From there, I handed screens to my teammates to build out in high fidelity while I kept designing, and we brought everything together in Framer.\n\nThe core idea stayed steady through the sprint, so most of our iteration went into making each screen feel familiar enough that nobody would need to learn it." },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/sketch-logo.webp", caption: "Logo sketches: the rewind symbol that became the home button" },
                            { src: "/projects/throwback/sketch-account-messages.webp", caption: "Account creation and messaging" },
                            { src: "/projects/throwback/sketch-group-chats.webp", caption: "Creating and searching for group chats by school" }
                        ]
                    }
                ]
            },
            {
                heading: "The Product",
                blocks: [
                    { type: "subheading", content: "The Throwback Board" },
                    { type: "text", content: "The home screen is a dashboard users make their own. They pin friends for one-tap chats, jump into their school group chats, and see upcoming reunions with a countdown, so the people and plans they care about are the first thing they see." },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/lofi-board.webp", caption: "Lo-fi board" },
                            { src: "/projects/throwback/board.webp", caption: "Final board: group chats, pinned friends and event countdowns" }
                        ]
                    },
                    { type: "subheading", content: "Find" },
                    { type: "text", content: "The heart of the app. Users list every school they've attended, including more than one elementary school if they moved, plus high school and university. Instead of making you search by name, Find suggests people and groups that share your history: the same school, the same graduating class, or people in your area. You can still search for anyone directly, and a hint nudges users to add more profile details for better matches. Unlike a feed's recommendations, every suggestion points back to your own past: someone who may have shared your classroom, your grade or your neighbourhood." },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/lofi-discover.webp", caption: "Lo-fi discovery by school, city and club" },
                            { src: "/projects/throwback/lofi-groups.webp", caption: "Lo-fi groups" },
                            { src: "/projects/throwback/groups.webp", caption: "Final Find Groups: by class, by area, or your own" }
                        ]
                    },
                    { type: "subheading", content: "Events" },
                    { type: "text", content: "A school or any verified former student can organize a reunion, with RSVPs handled in the app and pinned straight to attendees' boards. Organizers decide who's invited by school, location or name, and can make an event invite-only. Before RSVPing, anyone can see the host, place, date and who else is going." },
                    { type: "image", narrow: true, src: "/projects/throwback/lofi-events-flow.webp", caption: "Lo-fi events flow, with my notes on deciding who can see and join an event." },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/events.webp", caption: "Your Events: pinned, invited and discover" },
                            { src: "/projects/throwback/create-event.webp", caption: "Create an Event, with invite-only and audience controls" },
                            { src: "/projects/throwback/event-details.webp", caption: "Event details: host, location, date and attendees" }
                        ]
                    },
                    { type: "subheading", content: "Friends & Chat" },
                    { type: "text", content: "One-on-one messages, custom group chats, and school group chats that are created automatically, so new members have a way into a conversation with their old class from day one. A recommended friends shortcut sits right under the chat list." },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/throwback/lofi-chats.webp", caption: "Lo-fi friends and chats" },
                            { src: "/projects/throwback/friends.webp", caption: "Final Friends: recent chats, search and 28 recommended friends" }
                        ]
                    }
                ]
            },
            {
                heading: "Key Design Decisions",
                blocks: [
                    {
                        type: "decision",
                        decision: "Search by shared history, not by name",
                        why: "The people you've lost touch with are exactly the people whose current names and handles you might not know. Schools, graduating years and neighbourhoods are what you still have in common.",
                        tradeoff: "Suggestions are only as good as the school history users enter, so a sparse profile means weaker matches."
                    },
                    {
                        type: "decision",
                        decision: "Layered verification instead of a single check",
                        why: "Every check had a gap on its own: deleted school emails, lost student cards, fakeable photos. Combining ID, school proof and then-and-now photos covers the gaps each one leaves.",
                        tradeoff: "Verification adds friction to sign-up, which pulls against Julie's need for low-commitment engagement. We accepted that cost because trust is what makes the rest of the app work."
                    },
                    {
                        type: "decision",
                        decision: "Made personal details optional",
                        why: "Old names, social handles, age, relationship status and pets all help people recognize each other, but requiring them would make sign-up feel invasive for an app that depends on trust.",
                        tradeoff: "Less required information means less to match on. We made schools the core of every profile and let everything else add context."
                    },
                    {
                        type: "decision",
                        decision: "Let organizers control who sees each event",
                        why: "A public reunion listing tells anyone where someone will be and when. Inviting by school, location or name, with an invite-only option, keeps that information with the people it's meant for.",
                        tradeoff: "Creating an event takes a few more decisions, since organizers have to choose an audience."
                    },
                    {
                        type: "decision",
                        decision: "Chose familiar patterns over a novel interface",
                        why: "Messaging someone after ten years is already a little awkward, and the interface shouldn't add to it. A consistent bottom bar, labeled forms and simple lists meant there was nothing new to learn.",
                        tradeoff: "The brief celebrated 2016's rough, lo-fi charm, and a clean, conventional layout works against that. We put the nostalgia into the content instead: then-and-now photos, polaroid snapshots with handwritten captions, school names and the rewind logo. The interface stays easy, and the experience still feels like 2016."
                    }
                ]
            },
            {
                heading: "Designing for Accessibility",
                blocks: [
                    { type: "text", content: "Our goal was that nobody should have to learn Throwback before using it. Here's what that looked like in the final screens:" },
                    {
                        type: "list",
                        items: [
                            "High-contrast text: body text uses a dark brown on white, light grey and pastel backgrounds, measuring between 9.8:1 and 20:1, well above the WCAG AAA target of 7:1. Dark brown buttons with white text measure 13.8:1.",
                            "Color is never the only signal: group chats and events are color-coded to tell them apart at a glance, but every item is also labeled with text.",
                            "Visible labels: every form field keeps its label above the input, with helper text where the input could be unclear, like inviting people \"by schools, locations, names\".",
                            "Consistent navigation: the same four-item bottom bar (back, home, profile, settings) appears on every screen, so users always know how to get back.",
                            "Large touch targets: list items, chats and events span the full width of the screen."
                        ]
                    }
                ]
            },
            {
                heading: "Presenting the Work",
                blocks: [
                    { type: "text", content: "A big part of my role was the presentation. Our submission was a Framer site that walks through our process, from the problem and persona to early sketches, wireframes and the final interactive prototype. We had five minutes to pitch it to the judges, followed by their questions and feedback, at an event of about 150 participants.\n\nOut of ten award categories, Throwback won Most Accessible, presented by Telus, which recognized the team that best prioritized inclusive design: easy to use, easy to understand and welcoming for users of all abilities. For us, that came straight from our early decision that nobody should have to learn Throwback before using it." }
                ]
            },
            {
                heading: "Reflection",
                blocks: [
                    { type: "text", content: "Twenty-four hours forces you to decide what matters. For us, that turned out to be trust. The moment we wrote down Julie's concerns, safety stopped being an edge case and started shaping the whole product, from sign-up to who can see an event.\n\nAuditing the screens afterwards, I also found two places we fell short of our own accessibility standard. The white header text sits on an orange gradient that drops to about 2:1 contrast at its lighter end, below the 3:1 minimum for large text, and our secondary grey text, like event details and helper notes, measures about 2.3:1. Next time I'd switch the headers to our dark brown, which passes across the whole gradient, and darken the greys to at least 4.5:1.\n\nIf we took Throwback further, I'd start by testing it with people trying to find real old classmates. Julie came from our own experiences, which let us move fast but also means we designed for people like us. I'd want to learn whether our verification feels reassuring or like a hurdle, explore options like having verified classmates vouch for people who no longer have an old ID, and find out how much people are willing to share before matching starts to feel invasive." }
                ]
            }
        ]
    },
    {
        slug: "party-islands",
        name: "Party Islands",
        preview: { video: PartyIslandsVid, poster: PartyIslandsPoster },
        tagline: "A beach-themed typing race for up to five friends, where the most accurate typist wins, not just the fastest.",
        coverImage: "/projects/party-islands/cover.webp",
        linkPreview: "/projects/party-islands/preview.jpg",
        description: "A multiplayer typing race for up to five players on the same network. I set the concept and designed the game's look, screens and power-ups.",
        role: "UI/UX Designer & Co-Lead · Team of 5",
        timeline: "About 6 weeks · Winter 2026",
        tools: ["Figma", "Java Swing"],
        liveLink: "https://www.youtube.com/watch?v=kVlxYhMhACQ",
        liveLinkLabel: "Watch the Demo",

        overview: "Party Islands is a multiplayer typing race my team of five built in about six weeks. We wanted a game that helps people get better at typing and spelling, but typing practice alone gets boring and lonely, so we made it a race: up to five players on the same network race boats to the finish line across three rounds. As one of three co-leads, I set the core concept and requirements, designed every screen from team-meeting sketches to Figma wireframes that set the island theme, designed the health and power-up systems, and ran our team meetings.",

        sections: [
            {
                heading: "The Challenge",
                blocks: [
                    { type: "text", content: "Most typing games are a solo grind. We wanted something friends would actually choose to play together, without losing the point: getting better at typing and spelling.\n\nThat gave us two goals that pull against each other. A race needs to feel fast and competitive, but rewarding pure speed teaches people to mash keys. Most of my design decisions came down to keeping the race exciting while making accuracy the way to win." },
                    {
                        type: "list",
                        items: [
                            "Real multiplayer over the local network, connecting Mac and Windows players in the same race.",
                            "Three rounds per game, each with harder words than the last.",
                            "A leaderboard after every round, the option to replay a level, and a high-score board on the main menu.",
                            "Player accounts with personal stats, plus a Parent/Teacher area where an adult can look up a player, reset passwords and clear the high-score table."
                        ]
                    }
                ]
            },
            {
                heading: "Wireframes the Whole Team Could Build From",
                blocks: [
                    { type: "text", content: "I mapped every screen and how they connect in Figma, from the main menu and login to hosting a room, racing and the results.\n\nWe'd only planned low-fidelity wireframes, but five people were about to build screens in parallel, and grey boxes don't tell anyone what the game should feel like. So I pulled island colour inspiration and half-coloured a few key screens, swatches and all. That gave everyone the same palette and mood to build toward, so the finished game looked like one product instead of five people's guesses." },
                    { type: "image", src: "/projects/party-islands/flow.webp", caption: "Every screen and how they connect, mapped in Figma.", narrow: true },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/party-islands/gameplay-colour.webp", caption: "The race screen, half-coloured with the island palette and inspiration" },
                            { src: "/projects/party-islands/game-over-colour.webp", caption: "The results screen with colour swatches for the leaderboard" }
                        ]
                    }
                ]
            },
            {
                heading: "Getting Five Friends Into One Race",
                blocks: [
                    { type: "text", content: "Multiplayer only works if joining feels effortless. I designed the flow around two screens: a host creates a room, and everyone else finds it in a room finder that lists the games on their network and how full each one is. Inside the room, everyone can see who has joined and who's hosting, and a live counter shows how many players are ready. A teammate built the network discovery behind it." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/party-islands/open-rooms.webp", caption: "Open Rooms: every game on your network and how full it is" },
                            { src: "/projects/party-islands/waiting-room.webp", caption: "The waiting room, with the host, empty seats and the ready counter" }
                        ]
                    },
                    { type: "image", src: "/projects/party-islands/final-waiting-room.webp", caption: "The finished waiting room. Each player gets a boat colour, and the counter shows who the room is waiting for." },
                    {
                        type: "decision",
                        decision: "The race starts only when every player presses Ready",
                        why: "With up to five people joining from different laptops, someone is always still finding the room. Waiting for everyone means nobody starts a lap behind, and the ready counter shows exactly who the room is waiting on.",
                        tradeoff: "One slow player holds up the whole room."
                    }
                ]
            },
            {
                heading: "Designing the Race",
                blocks: [
                    { type: "text", content: "Each player types the same paragraph while their boat moves toward the finish line, so you can always see where you stand against your friends. Every mistake costs 10 of your 150 health. Run out, and you're out of that round." },
                    { type: "video", src: "/projects/party-islands/race-four-screens.mp4", poster: "/projects/party-islands/race-four-screens.jpg", caption: "A real four-player race, seen from every player's screen. Leo is fast but makes too many mistakes, and is out of the race." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/party-islands/gameplay-hearts.webp", caption: "Wireframe: health shown as hearts" },
                            { src: "/projects/party-islands/final-race.webp", caption: "Finished game: a health bar, mistakes marked in red, and one player already out" }
                        ]
                    },
                    {
                        type: "decision",
                        decision: "Hearts became a health bar",
                        why: "I first showed health as three hearts. Testing showed players needed more room for mistakes, so each heart kept splitting into smaller pieces, and the health power-up made the count even harder to read mid-race. A single bar can hold any amount of health and reads at a glance while your eyes are on the text.",
                        tradeoff: "We lost some of the charm of hearts, which felt more game-like."
                    },
                    {
                        type: "decision",
                        decision: "Power-ups live on the 1, 2 and 3 keys",
                        why: "In a typing race, every second your hands leave the keyboard costs you. Mapping power-ups to number keys keeps them one keystroke away, with each key shown under its button: Boost doubles your points for five seconds, +20 Health gives some health back, and Skip Word fills in the word you're typing, which is handy for long or tricky words.",
                        tradeoff: "Players have to remember which number does what, so the keys stay on screen."
                    },
                    {
                        type: "decision",
                        decision: "Rank by score, not just by who finishes first",
                        why: "Your score has a multiplier that resets every time you make a mistake. Careful typists can beat speed demons, nobody gets discouraged by one fast friend, and it rewards the spelling the game is meant to teach. The results screen puts the ranking next to your own stats, like accuracy and errors, so you can see why you placed where you did.",
                        tradeoff: "Finishing first isn't the same as winning, so the leaderboard has to make the scoring clear."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/party-islands/game-over.webp", caption: "Wireframe: the results screen" },
                            { src: "/projects/party-islands/final-results.webp", caption: "Finished game: the leaderboard, your stats and Ready for the next round" }
                        ]
                    }
                ]
            },
            {
                heading: "Leading the Team",
                blocks: [
                    { type: "text", content: "I was one of three co-leads on a team of five. I organized our meetings, was the team's main point of contact, and wrote the core concept and the functional and non-functional requirements we built from. During final testing, I refined the interface across every screen so the whole game felt like one product." },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/party-islands/parent-controls.webp", caption: "Parent/Teacher controls" },
                            { src: "/projects/party-islands/player-stats.webp", caption: "A player's lifetime stats" }
                        ]
                    }
                ]
            },
            {
                heading: "Reflection",
                blocks: [
                    { type: "text", content: "Our team had a lot of fun making Party Islands, and we raced each other over and over while testing it. It's genuinely fun to play.\n\nThe health bar change taught me to watch how people actually play before committing to a design, even one that looks right on paper. If I took the game further, I'd test it with people outside our team, especially to see whether new players understand why the first boat across the line doesn't always win." }
                ]
            }
        ]
    },
    {
        slug: "punch-in",
        name: "Punch-In",
        preview: { video: PunchInVid, poster: PunchInPoster },
        tagline: "Redesigning the page Market Dental's staff use to punch in and out, so a task they repeat every day is quick and clear.",
        coverImage: "/projects/punch-in/cover.webp",
        linkPreview: "/projects/punch-in/preview.jpg",
        description: "A redesign of the page Market Dental's staff use to punch in and out, made for phones as well as desktops. Try the live demo inside.",
        role: "UI/UX Designer · Team of 2",
        timeline: "July – August 2025",
        tools: ["Figma"],
        liveLink: "/demos/punch-in/index.html",
        liveLinkLabel: "Try the Demo",

        overview: "Market Dental's staff punch in and out on an internal web page. The old one was outdated and didn't adapt to phones. I redesigned it from hand-drawn wireframes to a high-fidelity Figma prototype, and my teammate Sam Deitz and I built it on top of the company's existing system. We refined it with feedback from the client, then handed it over for the company to use internally. The demo runs on made-up staff, so you can try it safely.",

        sections: [
            {
                heading: "One Screen for a Daily Task",
                blocks: [
                    { type: "text", content: "Punching in is a small task, but people do it at the start and end of every shift. Each extra second or moment of doubt gets repeated every day. So the whole job fits on one screen: your name, your password, In or Out, and Punch." },
                    { type: "image", src: "/projects/punch-in/main.webp", caption: "The form and the live staff table, side by side." },
                    {
                        type: "decision",
                        decision: "The form and the staff table share one screen",
                        why: "When you punch, your row in the table changes right beside the form. You can see that it worked without a confirmation page, and anyone can check who is in.",
                        tradeoff: "The table takes up most of the screen, even for someone who only wants to punch in and leave."
                    },
                    {
                        type: "decision",
                        decision: "Search for your name instead of scrolling a list",
                        why: "Typing a letter or two narrows the list, and one tap fills in the rest. It's quicker than a long dropdown and avoids misspelled names.",
                        tradeoff: "Anyone at the page can see everyone's names, which suits an internal tool but not a public one."
                    },
                    {
                        type: "imageRow",
                        images: [
                            { src: "/projects/punch-in/search.webp", caption: "Two letters are enough to find your name" },
                            { src: "/projects/punch-in/errors.webp", caption: "Anything missing is pointed out right where it is" }
                        ]
                    }
                ]
            },
            {
                heading: "Made for Phones Too",
                blocks: [
                    { type: "text", content: "Working on phones was one of the main reasons for the redesign. On a small screen the form comes first, because punching in is what most people are there to do, and the table moves below it." },
                    {
                        type: "decision",
                        decision: "Names stay in place while the table scrolls sideways",
                        why: "A table with a status, time and date doesn't fit on a phone without tiny text. Keeping the names pinned means you always know whose row you're reading.",
                        tradeoff: "You have to scroll to see every column."
                    },
                    {
                        type: "imageRow",
                        compact: true,
                        images: [
                            { src: "/projects/punch-in/phone-form.webp", caption: "The form comes first" },
                            { src: "/projects/punch-in/phone-table.webp", caption: "Scrolled to the times, with names still pinned" }
                        ]
                    }
                ]
            },
            {
                heading: "A Clear Hierarchy",
                blocks: [
                    { type: "text", content: "I used the CRAP principles to decide how everything looks and where it goes:" },
                    {
                        type: "list",
                        items: [
                            "Contrast: the orange Punch button stands out from the dark grey status button above it, and green and red set In apart from Out.",
                            "Repetition: every field and button has the same shape and width, so the form reads as one set of steps.",
                            "Alignment: everything in the form shares the same edges, and each table column lines up under its heading.",
                            "Proximity: the form sits in one panel and the table with its own controls in another, so it's clear what each button affects."
                        ]
                    },
                    {
                        type: "decision",
                        decision: "Office and group stay hidden until someone asks for them",
                        why: "Most of the time, people only need to know who is in. Two buttons under the table add the extra columns when they're useful, and Print Table prints just the table, without the form.",
                        tradeoff: "The extra columns are easy to miss if you don't notice the buttons."
                    },
                    { type: "image", src: "/projects/punch-in/columns.webp", caption: "The table with office and group turned on." }
                ]
            },
            {
                heading: "Reflection",
                blocks: [
                    { type: "text", content: "Working on top of a system that already existed was a good constraint. The logins, staff list and rules were already decided, so the design had to make them easier to use rather than change them.\n\nLooking back, I'd fix the contrast. White text on the company's orange measures 3.3:1 and the red Out status only 2.7:1, both below the 4.5:1 minimum for text this size. I'd darken both, and I'd watch a few staff members punch in on their own phones to see where they slow down." }
                ]
            }
        ]
    },
    {
        slug: "rushhour",
        name: "Rush Hour",
        preview: { video: RushHourVid, poster: RushHourPoster },
        description: "A sliding-car puzzle game with six levels, one of the first games I ever made. Press Start to play it right here.",
        route: "/rushhour"
    },
    {
        slug: "slider",
        name: "Slider",
        preview: { video: SliderVid, poster: SliderPoster },
        description: "My first original game: a sliding-ball puzzle where the path is hidden. Press Start to play it right here.",
        route: "/slider"
    },
    {
        slug: "loadingicon",
        name: "Loading Icon",
        preview: { video: LoadingIconVid, poster: LoadingIconPoster },
        description: "A star that breaks apart, spins and clicks back together. A little animation I made while learning Java.",
        route: "/loadingicon"
    },
    {
        slug: "dontdie",
        name: "Don't Die",
        preview: { video: DontDieVid, poster: DontDiePoster },
        description: "A quick luck game made for a friend's school fair booth. Pick a lane and try to survive three rounds.",
        route: "/dontdie"
    }
];

// Case studies that are written but don't have a channel tile yet (no preview video).
// They open at /projects/<slug> but stay off the Wii Menu; move one into `projects`
// (with a `preview`) once its tile is ready.
/** @type {any[]} */
export const drafts = [];

/** @param {any} p */
export const hasCaseStudy = (p) => Array.isArray(p?.sections) && p.sections.length > 0;

/**
 * Where pressing Start on a channel goes, or null if it's still coming soon.
 * @param {any} p
 */
export function getChannelRoute(p) {
    if (p.route) return p.route;
    return hasCaseStudy(p) ? `/projects/${p.slug}` : null;
}

/**
 * Case studies don't all share the same optional fields (award, liveLinkLabel, …),
 * so this returns `any` rather than the narrow union TypeScript would infer.
 * @param {string} slug
 * @returns {any}
 */
export function getProjectBySlug(slug) {
    if (slug === caseStudyTemplate.slug) return caseStudyTemplate;
    return [...projects, ...drafts].find(p => p.slug === slug && hasCaseStudy(p));
}

// Prev/next on a case study only cycles through channels that have a case study.
/** @param {string} slug */
export function getAdjacentProjects(slug) {
    const studies = projects.filter(p => hasCaseStudy(p) && !p.route);
    const i = studies.findIndex(p => p.slug === slug);
    if (i === -1 || studies.length < 2) return { prev: null, next: null };
    return {
        prev: studies[(i - 1 + studies.length) % studies.length],
        next: studies[(i + 1) % studies.length]
    };
}
