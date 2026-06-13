# Emmanuel Ogezi - Portfolio Website

> A modern, responsive portfolio website showcasing projects, writing, and technical competencies.

## Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Troubleshooting](#troubleshooting)
- [Contact](#contact)

## Features
- **Responsive Design**: Mobile-friendly, works seamlessly across all device sizes
- **Modern UI**: Built with Next.js, React, Tailwind CSS
- **Scroll Animations**: Smooth reveal animations for sections
- **Navigation**: Sticky navbar with mobile hamburger menu
- **Sections**: Hero, Competencies, Projects, Writing, Footer
- **Analytics**: Vercel Analytics integration
- **Interactive Modals**: Project deep dive writeups in modal views

## Prerequisites
To run this project, you need the following installed:
- Node.js >= 20.x
- npm or yarn or pnpm
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Dependencies
This project uses:
- **Next.js 16.2.6** - Framework for React applications
- **React 19** - UI library
- **Tailwind CSS 4.2.0** - Utility-first CSS framework
- **Lucide React 1.16.0** - Icon library
- **Vercel Analytics** - Analytics integration

## Installation & Setup

### Step 1: Clone the repository
```bash
git clone github.com/Ogezi-Emmanuel/portfolio-website
cd portfolio-website
```

### Step 2: Install dependencies
```bash
npm install
# or with yarn
yarn install
# or with pnpm
pnpm install
```

### Step 3: Run development server
```bash
npm run dev
# or with yarn
yarn dev
# or with pnpm
pnpm dev
```

The application will start on `http://localhost:3000`!

## Configuration
This project doesn't require any special configuration by default, but if you want to customize:

### Environment Variables
Create a `.env.local` file in the project root for environment-specific settings:
```env
NEXT_PUBLIC_VERCEL_ANALYTICS_ID="your-analytics-id"
```

## Usage
### Available Scripts
- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check for code issues

### Production Build
To build the application for production:
```bash
npm run build
npm run start
```

## Project Structure
```
portfolio-website/
├── public/                   # Static assets
│   ├── apple-icon.png       # Apple touch icon
│   ├── hero.jpeg            # Hero section banner
│   ├── icon-dark-32x32.png  # Dark mode favicon
│   ├── icon-light-32x32.png # Light mode favicon
│   ├── icon.svg             # SVG icon
│   └── ogezi.jpg            # Profile/Logo image
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── competencies-section.tsx # Competencies section
│   ├── footer.tsx           # Footer component
│   ├── hero.tsx             # Hero section
│   ├── navigation.tsx       # Navigation bar
│   ├── project-modal.tsx    # Project writeup modal
│   ├── projects-section.tsx # Projects showcase
│   ├── scroll-reveal.tsx    # Scroll animation component
│   └── writing-section.tsx  # Articles section
├── hooks/                   # Custom React hooks
│   ├── use-mounted.tsx      # Client-side mounted state
│   └── use-intersection-observer.tsx
├── app/                     # App Router (Next.js 13+)
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Contributing
We welcome contributions! Here's how:

1. Fork the repo
2. Create a branch: `git checkout -b your-branch-name`
3. Make your changes and commit them: `git commit -m "your-commit-message"`
4. Push to your fork: `git push origin your-branch-name`
5. Open a pull request

Please ensure all tests pass and linting is clean:
```bash
npm run lint
```

## License
This project is open-source and available under the MIT License.

## Troubleshooting
### Issue: Port 3000 is already in use
Solution: Use a different port:
```bash
npm run dev -- -p 3001
```

### Issue: Hydration errors
Solution: Check if any components are using browser-only APIs on initial render (we already handle this with our `use-mounted` hook!)

### Issue: Images not loading
Solution: Ensure all image files are present in the `public` directory and file paths are correct.

## Contact
For any questions, feel free to reach out to the maintainer:
- **Name**: Emmanuel Ogezi
- **Email**: emmanuel@emmanuelogezi.cv
- **GitHub**: [Ogezi-Emmanuel](https://github.com/Ogezi-Emmanuel)
- **LinkedIn**: [Emmanuel Ogezi](https://www.linkedin.com/in/emmanuel-ogezi-2501932b6/)
- **Twitter/X**: [@Emmysuxess](https://x.com/Emmysuxess)
