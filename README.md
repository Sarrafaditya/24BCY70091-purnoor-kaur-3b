# Library Management System

A modern web application for managing library books, members, and lending operations. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 📚 Book catalog management
- 👥 Member registration and management
- 🔄 Book lending and return tracking
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Server-side rendering with Next.js
- 🛡️ Type-safe development with TypeScript

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16.1.6
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) v4
- **UI Components**: [Radix UI](https://www.radix-ui.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Package Manager**: [pnpm](https://pnpm.io)

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn/bun)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd library-management-system
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── library-button.tsx # Custom button component
│   └── ui/               # UI component library
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
├── lib/                   # Utility functions
│   └── utils.ts          # Helper functions
├── public/               # Static assets
└── tailwind.config.ts    # Tailwind configuration
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Development

The project uses Tailwind CSS for styling with automatic class merging via `tailwind-merge`. Component development follows a modular approach with reusable UI components in the `components/ui/` directory.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
