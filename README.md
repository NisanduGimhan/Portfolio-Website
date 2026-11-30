# Leland Jansen Portfolio & Reusable Next.js Template

A modern, high-performance portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**.

This project is a pixel-accurate, feature-complete clone of [lelandjansen.com](https://www.lelandjansen.com/) engineered specifically to be used as a **100% customizable template**. You can replace all details simply by editing a single configuration file!

---

## ✨ Features

- **Pixel-Accurate Design**: Faithfully replicates the minimalist typography, subtle letter spacing, signature dark header (`#212121`), clean cards, and layout ratios of Leland Jansen's original website.
- **Single-File Template Customization**: All portfolio data, profile information, navigation links, employment history, projects, bio, photo gallery, payment options, and footer are centralized in `src/config/portfolio.config.ts`.
- **Dynamic Detail Pages**:
  - `/company/[slug]` for deep dives into employment history with previous/next navigation.
  - `/project/[slug]` for full project showcases with media galleries.
- **Interactive Lightbox Photo Gallery**: Smooth fullscreen photography gallery modal with keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Category Filtering**: Interactive project category filters (`Music`, `Engineering`, `Design`, `Mobile`, `Game`, `Video`).
- **Responsive Navigation**: Desktop navigation with outlined action button + animated mobile drawer with backdrop blur.
- **Working Contact & Payment Pages**: Ready-to-use `/contact`, `/pay`, and `/client` portal pages.
- **SEO & Social Sharing**: Preconfigured OpenGraph and Twitter card metadata.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Run the Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the website.

### 3. Build for Production
```bash
pnpm build
pnpm start
```

---

## 🎨 How to Use as a Template

To personalize this website with your own information, you only need to modify:

### 📁 `src/config/portfolio.config.ts`

```typescript
export const portfolioConfig: PortfolioConfig = {
  // 1. Site Metadata
  site: {
    title: "Your Name",
    description: "Your creative and engineering portfolio.",
    author: "Your Name",
    url: "https://yourwebsite.com",
  },

  // 2. Navigation Menu
  navigation: [
    { label: "Home", href: "/" },
    { label: "Employment", href: "/employment" },
    { label: "Projects", href: "/projects" },
    { label: "Resume", href: "https://link-to-your-resume.pdf", isExternal: true },
    { label: "About Me", href: "/about-me", isButton: true },
  ],

  // 3. Profile Info
  profile: {
    name: "Your Name",
    tagline: "Hi, I'm Your Name, a software engineer specializing in...",
    homeAvatar: "https://your-domain.com/avatar.png",
    aboutAvatar: "https://your-domain.com/photo.jpg",
    resumeUrl: "https://link-to-your-resume.pdf",
    socials: {
      email: "hello@yourdomain.com",
      github: "https://github.com/yourhandle",
      linkedin: "https://linkedin.com/in/yourhandle",
    },
  },

  // 4. Employment History
  employment: [
    {
      id: "company-slug",
      company: "Company Name",
      slug: "company-slug",
      role: "Software Engineer on...",
      period: "2022 — Present",
      date: "August 2022",
      description: "Brief summary shown on cards.",
      image: "https://path-to-logo.png",
      featured: true, // true to show on Home page
      fullContent: {
        paragraphs: ["Detailed description of what you accomplished..."],
        sourceLink: "https://...",
      },
    },
  ],

  // 5. Projects
  projects: [
    {
      id: "project-slug",
      title: "Project Name",
      slug: "project-slug",
      category: "Engineering", // Music, Engineering, Design, Mobile, etc.
      date: "2023",
      description: "Short excerpt of your project.",
      image: "https://path-to-screenshot.png",
      featured: true, // true to show on Home page
      fullContent: {
        paragraphs: ["Full writeup about the architecture, tech stack, and impact."],
      },
    },
  ],

  // 6. About Page Bio & Photo Gallery
  about: {
    heading: "Hi, I'm Your Name...",
    paragraphs: ["Your story, background, and personal hobbies..."],
    gallery: [
      { src: "https://image-url-1.jpg", alt: "Photo description" },
      { src: "https://image-url-2.jpg", alt: "Photo description" },
    ],
  },

  // 7. Contact & Payment Info
  contact: {
    heading: "Contact",
    email: "hello@yourdomain.com",
    subtext: "Feel free to reach out directly via email.",
    payment: {
      venmo: "@yourhandle",
      zelle: "your-email@example.com",
      paypalUS: "@yourpaypal",
      paypalCA: "@yourpaypal",
    },
  },

  // 8. Footer
  footer: {
    backToTopText: "Back to Top",
    secondaryNav: [
      { label: "Resume", href: "https://...", isExternal: true },
      { label: "Contact", href: "/contact" },
      { label: "Payment", href: "/pay" },
      { label: "Client Portal", href: "/client" },
    ],
    copyright: "Copyright © Your Name",
  },
};
```

---

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Navbar, Footer, and SEO metadata
│   ├── globals.css             # Tailwind CSS & custom styling
│   ├── page.tsx                # Home page (Hero, Featured Employment, Featured Projects)
│   ├── employment/
│   │   └── page.tsx            # Full employment grid page
│   ├── projects/
│   │   └── page.tsx            # Full projects list with category filters
│   ├── about-me/
│   │   └── page.tsx            # About page with bio & interactive photo gallery
│   ├── contact/
│   │   └── page.tsx            # Contact page with email & functional contact form
│   ├── pay/
│   │   └── page.tsx            # Payment info page (Venmo, Zelle, PayPal)
│   ├── client/
│   │   └── page.tsx            # Client portal page
│   ├── company/[slug]/
│   │   └── page.tsx            # Dynamic company experience detail view
│   └── project/[slug]/
│       └── page.tsx            # Dynamic project showcase detail view
├── components/
│   ├── Navbar.tsx              # Sticky header with desktop nav & mobile drawer
│   ├── Footer.tsx              # Footer with Back to Top, secondary links, and socials
│   ├── EmploymentCard.tsx      # Standard 3:2 aspect ratio employment card
│   ├── ProjectCard.tsx         # Flexible Grid & 35%/65% List project card
│   └── LightboxModal.tsx       # Fullscreen image viewer with keyboard navigation
├── config/
│   └── portfolio.config.ts     # Central template configuration file
└── lib/
    └── utils.ts                # Tailwind class helper (clsx + twMerge)
```

---

## 🚢 Deployment

Deploy in seconds with [Vercel](https://vercel.com):

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project into Vercel.
3. Deploy! Next.js will automatically detect and optimize all routes and assets.

---

## 📄 License

MIT License. Free to use for personal portfolios, client projects, or templates.
