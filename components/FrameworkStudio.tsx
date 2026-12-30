'use client';

import { useState, useMemo, useCallback, useRef } from 'react';
import { BadgeOptions, BadgeStyle, BadgeShape, BadgeAnimation } from '@/lib/renderer/types';
import { renderBadge } from '@/lib/renderer/svg-engine';
import { ICONS } from '@/lib/renderer/icons';

/** Renders an icon from the ICONS registry — handles both svgContent and path formats */
function FrameworkIcon({ name, size = 16, fill = '#ffffff' }: { name: string; size?: number; fill?: string }) {
  const icon = ICONS[name];
  if (!icon) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <rect x="2" y="2" width="20" height="20" rx="3" fill={fill} opacity="0.4" />
      </svg>
    );
  }
  const vb = icon.viewBox || '0 0 24 24';
  if (icon.svgContent) {
    return (
      <svg viewBox={vb} width={size} height={size} dangerouslySetInnerHTML={{ __html: icon.svgContent }} />
    );
  }
  return (
    <svg viewBox={vb} width={size} height={size}>
      <path d={icon.path || ''} fill={fill} />
    </svg>
  );
}

export interface FrameworkItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'runtime' | 'mobile' | 'cloud' | 'ai' | 'graphics' | 'tooling';
  icon: string;
  color: string;
  labelColor: string;
  defaultVersion: string;
  tagline: string;
  features: string[];
  gradient: {
    from: string;
    to: string;
    angle: number;
  };
}

export const FRAMEWORK_PRESETS: FrameworkItem[] = [
  // Frontend & UI
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    icon: 'nextjs',
    color: '#000000',
    labelColor: '#111827',
    defaultVersion: 'v15.2.0',
    tagline: 'The React Framework for the Web',
    features: ['App Router', 'Server Actions', 'Turbopack'],
    gradient: { from: '#000000', to: '#374151', angle: 135 }
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: 'react',
    color: '#00D8FF',
    labelColor: '#20232a',
    defaultVersion: 'v19.0.0',
    tagline: 'The library for web and native user interfaces',
    features: ['Server Components', 'Hooks', 'Concurrent'],
    gradient: { from: '#00D8FF', to: '#0070F3', angle: 135 }
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    icon: 'vue',
    color: '#42b883',
    labelColor: '#35495e',
    defaultVersion: 'v3.5.0',
    tagline: 'The Progressive JavaScript Framework',
    features: ['Composition API', 'Vite-powered', 'Reactivity'],
    gradient: { from: '#42b883', to: '#35495e', angle: 135 }
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'frontend',
    icon: 'vite',
    color: '#646CFF',
    labelColor: '#1e1b4b',
    defaultVersion: 'v6.0.0',
    tagline: 'Next Generation Frontend Tooling',
    features: ['Lightning Fast HMR', 'Rollup Plugins', 'ESM Native'],
    gradient: { from: '#646CFF', to: '#41B883', angle: 135 }
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: 'tailwind',
    color: '#38BDF8',
    labelColor: '#0F172A',
    defaultVersion: 'v4.0.0',
    tagline: 'Utility-first CSS framework',
    features: ['Oxide Engine', 'Zero Config', 'CSS First'],
    gradient: { from: '#38BDF8', to: '#0284C7', angle: 135 }
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    icon: 'typescript',
    color: '#3178C6',
    labelColor: '#1e293b',
    defaultVersion: 'v5.8.2',
    tagline: 'JavaScript with syntax for types',
    features: ['Type-Safe', 'Zero Overhead', 'Modern ECMAScript'],
    gradient: { from: '#3178C6', to: '#235A97', angle: 135 }
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    icon: 'javascript',
    color: '#F7DF1E',
    labelColor: '#1e293b',
    defaultVersion: 'ES2025',
    tagline: 'The Language of the Web',
    features: ['Dynamic', 'Universal', 'Standard'],
    gradient: { from: '#F7DF1E', to: '#F59E0B', angle: 135 }
  },

  // Backend & Fullstack
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    icon: 'nodejs',
    color: '#5FA04E',
    labelColor: '#1e293b',
    defaultVersion: 'v22.14.0 LTS',
    tagline: 'JavaScript runtime built on Chrome V8',
    features: ['Event-Driven', 'Non-blocking I/O', 'npm Ecosystem'],
    gradient: { from: '#5FA04E', to: '#336633', angle: 135 }
  },
  {
    id: 'bun',
    name: 'Bun',
    category: 'backend',
    icon: 'bun',
    color: '#FBF0DF',
    labelColor: '#18181b',
    defaultVersion: 'v1.2.4',
    tagline: 'Incredibly fast all-in-one JavaScript runtime',
    features: ['Native Bundler', 'Test Runner', 'Package Manager'],
    gradient: { from: '#F472B6', to: '#FBF0DF', angle: 135 }
  },
  {
    id: 'golang',
    name: 'Go',
    category: 'backend',
    icon: 'golang',
    color: '#00ADD8',
    labelColor: '#0f172a',
    defaultVersion: 'v1.24.0',
    tagline: 'Open source programming language supported by Google',
    features: ['Goroutines', 'Blazing Fast', 'Static Binary'],
    gradient: { from: '#00ADD8', to: '#007D9C', angle: 135 }
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'backend',
    icon: 'rust',
    color: '#CE412B',
    labelColor: '#1e293b',
    defaultVersion: '2024 Edition',
    tagline: 'Reliable and memory-safe systems programming',
    features: ['Zero Cost Abstractions', 'Memory Safe', 'Concurrency'],
    gradient: { from: '#CE412B', to: '#8B1E0F', angle: 135 }
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    icon: 'python',
    color: '#3776AB',
    labelColor: '#1e293b',
    defaultVersion: 'v3.13.2',
    tagline: 'Expressive and powerful programming language',
    features: ['Batteries Included', 'AI & ML Standard', 'Clean Syntax'],
    gradient: { from: '#3776AB', to: '#FFD43B', angle: 135 }
  },
  {
    id: 'ruby',
    name: 'Ruby',
    category: 'backend',
    icon: 'ruby',
    color: '#CC342D',
    labelColor: '#1e293b',
    defaultVersion: 'v3.4.1',
    tagline: 'Programmer happiness oriented dynamic language',
    features: ['Rails Ecosystem', 'Metaprogramming', 'Elegant'],
    gradient: { from: '#CC342D', to: '#8B1E0F', angle: 135 }
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    icon: 'java',
    color: '#007396',
    labelColor: '#1e293b',
    defaultVersion: 'JDK 21 LTS',
    tagline: 'Reliable, secure, and cross-platform architecture',
    features: ['Spring Boot', 'Virtual Threads', 'Enterprise Standard'],
    gradient: { from: '#007396', to: '#ED8B00', angle: 135 }
  },
  {
    id: 'csharp',
    name: 'C# / .NET',
    category: 'backend',
    icon: 'csharp',
    color: '#512BD4',
    labelColor: '#1e293b',
    defaultVersion: '.NET 9',
    tagline: 'Modern, object-oriented, and type-safe platform',
    features: ['High Performance', 'Cross-Platform', 'C# 13'],
    gradient: { from: '#9B4F96', to: '#512BD4', angle: 135 }
  },

  // Runtime & System
  {
    id: 'linux',
    name: 'Linux',
    category: 'runtime',
    icon: 'linux',
    color: '#FCC624',
    labelColor: '#1e293b',
    defaultVersion: 'Kernel 6.13',
    tagline: 'The World Leading Open-Source Kernel',
    features: ['Unix-like', 'Multi-Architecture', 'Server Backbone'],
    gradient: { from: '#FCC624', to: '#EA580C', angle: 135 }
  },
  {
    id: 'debian',
    name: 'Debian',
    category: 'runtime',
    icon: 'debian',
    color: '#A80030',
    labelColor: '#1e293b',
    defaultVersion: 'Debian 12',
    tagline: 'The Universal Operating System',
    features: ['Rock-Solid Stability', 'APT Ecosystem', 'Production Ready'],
    gradient: { from: '#A80030', to: '#D70A53', angle: 135 }
  },
  {
    id: 'bash',
    name: 'Bash',
    category: 'runtime',
    icon: 'bash',
    color: '#4EAA25',
    labelColor: '#293138',
    defaultVersion: 'GNU bash 5.2',
    tagline: 'Standard CLI Shell for Linux and Unix',
    features: ['Automation', 'POSIX Compatible', 'Scripting Engine'],
    gradient: { from: '#4EAA25', to: '#293138', angle: 135 }
  },
  {
    id: 'wasm',
    name: 'WebAssembly',
    category: 'runtime',
    icon: 'wasm',
    color: '#654FF0',
    labelColor: '#1e293b',
    defaultVersion: 'Wasm 2.0',
    tagline: 'Near-native execution speed in web browsers',
    features: ['Sandboxed', 'Multi-Language', 'Stack-based VM'],
    gradient: { from: '#654FF0', to: '#9B51E0', angle: 135 }
  },
  {
    id: 'chromium',
    name: 'Chromium',
    category: 'runtime',
    icon: 'chromium',
    color: '#1972E7',
    labelColor: '#0f172a',
    defaultVersion: 'v133.0',
    tagline: 'Open-source web platform engine',
    features: ['V8 Engine', 'Blink Renderer', 'Web Standards'],
    gradient: { from: '#1972E7', to: '#4285F4', angle: 135 }
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'runtime',
    icon: 'cpp',
    color: '#00599C',
    labelColor: '#1a4674',
    defaultVersion: 'C++23',
    tagline: 'Extreme performance systems and gaming language',
    features: ['Hardware-level Control', 'Modules', 'Zero Cost'],
    gradient: { from: '#00599C', to: '#649AD2', angle: 135 }
  },
  {
    id: 'clang',
    name: 'C',
    category: 'runtime',
    icon: 'clang',
    color: '#A9BACD',
    labelColor: '#1e293b',
    defaultVersion: 'C23',
    tagline: 'The foundational language of modern computing',
    features: ['Lightweight', 'Portable', 'Deterministic'],
    gradient: { from: '#A9BACD', to: '#475569', angle: 135 }
  },

  // Mobile & Desktop
  {
    id: 'tauri',
    name: 'Tauri',
    category: 'mobile',
    icon: 'tauri',
    color: '#24C8D8',
    labelColor: '#18181b',
    defaultVersion: 'v2.0.0',
    tagline: 'Build ultra-lean desktop and mobile apps with Rust',
    features: ['Tiny Binary (~5MB)', 'OS Webview', 'Mobile Support'],
    gradient: { from: '#24C8D8', to: '#FFC131', angle: 135 }
  },
  {
    id: 'electron',
    name: 'Electron',
    category: 'mobile',
    icon: 'electron',
    color: '#47848F',
    labelColor: '#1e293b',
    defaultVersion: 'v34.0.0',
    tagline: 'Cross-platform desktop apps with JS, HTML, and CSS',
    features: ['Native APIs', 'Chromium + Node', 'Mature Ecosystem'],
    gradient: { from: '#47848F', to: '#2B2E3A', angle: 135 }
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'mobile',
    icon: 'kotlin',
    color: '#7F52FF',
    labelColor: '#1e293b',
    defaultVersion: 'v2.1.10',
    tagline: 'Multiplatform programming language for Android & beyond',
    features: ['Null-Safety', 'Coroutines', 'KMP Ready'],
    gradient: { from: '#7F52FF', to: '#C711E1', angle: 135 }
  },
  {
    id: 'swift',
    name: 'Swift',
    category: 'mobile',
    icon: 'swift',
    color: '#F05138',
    labelColor: '#1e293b',
    defaultVersion: 'v6.0',
    tagline: 'Fast and safe language for Apple platforms',
    features: ['SwiftUI', 'Actor Concurrency', 'Modern Syntax'],
    gradient: { from: '#F05138', to: '#FA7343', angle: 135 }
  },
  {
    id: 'qt',
    name: 'Qt',
    category: 'mobile',
    icon: 'qt',
    color: '#41CD52',
    labelColor: '#1e293b',
    defaultVersion: 'Qt 6.8 LTS',
    tagline: 'Leading cross-platform UI and device development',
    features: ['QML', 'Native Performance', 'Embedded to Desktop'],
    gradient: { from: '#41CD52', to: '#1B822A', angle: 135 }
  },

  // Cloud & DevOps
  {
    id: 'docker',
    name: 'Docker',
    category: 'cloud',
    icon: 'docker',
    color: '#2496ED',
    labelColor: '#0c2340',
    defaultVersion: 'v27.5.0',
    tagline: 'Standard platform for building and shipping containers',
    features: ['Compose v2', 'Multi-stage Builds', 'OCI Compliant'],
    gradient: { from: '#2496ED', to: '#1D63ED', angle: 135 }
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'cloud',
    icon: 'cloudflare',
    color: '#F38020',
    labelColor: '#1e293b',
    defaultVersion: 'Workers & Pages',
    tagline: 'Global edge network and serverless developer platform',
    features: ['0ms Cold Start', 'Global CDN', 'D1 & R2 Ready'],
    gradient: { from: '#F38020', to: '#FAAD3F', angle: 135 }
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'cloud',
    icon: 'vercel',
    color: '#000000',
    labelColor: '#1e293b',
    defaultVersion: 'Edge Cloud',
    tagline: 'The Frontend Cloud platform for web innovation',
    features: ['Instant Deploys', 'Edge Middleware', 'Global Analytics'],
    gradient: { from: '#000000', to: '#333333', angle: 135 }
  },
  {
    id: 'netlify',
    name: 'Netlify',
    category: 'cloud',
    icon: 'netlify',
    color: '#00C7B7',
    labelColor: '#1e293b',
    defaultVersion: 'Edge Core',
    tagline: 'Modern composable web architecture platform',
    features: ['Deploy Previews', 'Edge Handlers', 'Instant CDN'],
    gradient: { from: '#00C7B7', to: '#008080', angle: 135 }
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'cloud',
    icon: 'gitlab',
    color: '#FC6D26',
    labelColor: '#1e293b',
    defaultVersion: 'Pipelines',
    tagline: 'Comprehensive DevOps lifecycle platform',
    features: ['Built-in CI/CD', 'Auto DevOps', 'Security Scanning'],
    gradient: { from: '#FC6D26', to: '#E24329', angle: 135 }
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'cloud',
    icon: 'github',
    color: '#24292f',
    labelColor: '#0f172a',
    defaultVersion: 'Actions',
    tagline: 'Where the world builds software',
    features: ['CI/CD Workflows', 'Packages', 'Code Scanning'],
    gradient: { from: '#24292f', to: '#475569', angle: 135 }
  },

  // AI & Data
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    category: 'ai',
    icon: 'aistudio',
    color: '#4285F4',
    labelColor: '#1e293b',
    defaultVersion: 'Gemini 2.5',
    tagline: 'Fastest way to build with state-of-the-art Gemini models',
    features: ['Multimodal', '1M+ Context', 'Structured Output'],
    gradient: { from: '#4285F4', to: '#9B51E0', angle: 135 }
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'ai',
    icon: 'huggingface',
    color: '#FFD21E',
    labelColor: '#1e293b',
    defaultVersion: 'Transformers v4.49',
    tagline: 'The AI community building open models and datasets',
    features: ['Pretrained Hub', 'Inference API', 'Spaces Demo'],
    gradient: { from: '#FFD21E', to: '#FF9D00', angle: 135 }
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'ai',
    icon: 'tensorflow',
    color: '#FF6F00',
    labelColor: '#1e293b',
    defaultVersion: 'v2.18.0',
    tagline: 'End-to-end open source machine learning platform',
    features: ['Keras 3', 'TensorRT Ready', 'Production Serving'],
    gradient: { from: '#FF6F00', to: '#FFA800', angle: 135 }
  },
  {
    id: 'rlang',
    name: 'R Language',
    category: 'ai',
    icon: 'rlang',
    color: '#276DC3',
    labelColor: '#1e293b',
    defaultVersion: 'v4.4.2',
    tagline: 'Language and environment for statistical computing',
    features: ['Data Science', 'Tidyverse', 'ggplot2 Graphics'],
    gradient: { from: '#276DC3', to: '#1E40AF', angle: 135 }
  },

  // Graphics & Gaming
  {
    id: 'blender',
    name: 'Blender',
    category: 'graphics',
    icon: 'blender',
    color: '#EA7600',
    labelColor: '#265787',
    defaultVersion: 'v4.3 LTS',
    tagline: 'Open source 3D rendering and animation suite',
    features: ['Cycles X', 'Geometry Nodes', 'Python Scripting'],
    gradient: { from: '#EA7600', to: '#265787', angle: 135 }
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'graphics',
    icon: 'figma',
    color: '#F24E1E',
    labelColor: '#1e293b',
    defaultVersion: 'Plugin API',
    tagline: 'Leading collaborative design and prototyping platform',
    features: ['Auto Layout', 'Component Sets', 'Variables'],
    gradient: { from: '#F24E1E', to: '#A259FF', angle: 135 }
  },
  {
    id: 'opengl',
    name: 'OpenGL',
    category: 'graphics',
    icon: 'opengl',
    color: '#5586A4',
    labelColor: '#1e293b',
    defaultVersion: 'OpenGL 4.6',
    tagline: 'Standard 2D and 3D graphics rendering API',
    features: ['Shaders (GLSL)', 'Cross-Language', 'Hardware Accelerated'],
    gradient: { from: '#5586A4', to: '#0B2341', angle: 135 }
  },
  {
    id: 'love2d',
    name: 'LÖVE 2D',
    category: 'graphics',
    icon: 'love2d',
    color: '#E91E63',
    labelColor: '#1e293b',
    defaultVersion: 'v11.5',
    tagline: 'Awesome 2D game framework powered by Lua',
    features: ['Fast Prototyping', 'Physics (Box2D)', 'Audio Engine'],
    gradient: { from: '#E91E63', to: '#9C27B0', angle: 135 }
  },
  {
    id: 'monogame',
    name: 'MonoGame',
    category: 'graphics',
    icon: 'monogame',
    color: '#E73C00',
    labelColor: '#1e293b',
    defaultVersion: 'v3.8.2',
    tagline: 'Powerful C# game framework backing award-winning titles',
    features: ['DirectX & OpenGL', 'Cross-Platform', 'Pure Code Control'],
    gradient: { from: '#E73C00', to: '#FF7043', angle: 135 }
  },

  // Tooling & Packages
  {
    id: 'pnpm',
    name: 'pnpm',
    category: 'tooling',
    icon: 'pnpm',
    color: '#F69220',
    labelColor: '#1e293b',
    defaultVersion: 'v10.4.0',
    tagline: 'Fast, disk space efficient package manager',
    features: ['Hard-linked node_modules', 'Monorepo First', 'Fast Install'],
    gradient: { from: '#F69220', to: '#4A4A4A', angle: 135 }
  },
  {
    id: 'yarn',
    name: 'Yarn',
    category: 'tooling',
    icon: 'yarn',
    color: '#2C8EBB',
    labelColor: '#1e293b',
    defaultVersion: 'v4.6.0',
    tagline: 'Safe, stable, reproducible package dependency manager',
    features: ['Zero-Installs (PnP)', 'Constraints Engine', 'Modern Plugins'],
    gradient: { from: '#2C8EBB', to: '#1E6482', angle: 135 }
  },
  {
    id: 'ffmpeg',
    name: 'FFmpeg',
    category: 'tooling',
    icon: 'ffmpeg',
    color: '#007808',
    labelColor: '#1e293b',
    defaultVersion: 'v7.1',
    tagline: 'Universal multimedia processing framework',
    features: ['Hardware Transcoding', 'Filters Suite', 'Codec Powerhouse'],
    gradient: { from: '#007808', to: '#00B010', angle: 135 }
  },
  {
    id: 'cmake',
    name: 'CMake',
    category: 'tooling',
    icon: 'cmake',
    color: '#064F8C',
    labelColor: '#1e293b',
    defaultVersion: 'v3.31',
    tagline: 'Cross-platform build system generator',
    features: ['Ninja & Makefiles', 'CTest & CPack', 'Universal Toolchain'],
    gradient: { from: '#064F8C', to: '#249847', angle: 135 }
  },
];

export const CURATED_GRADIENTS = [
  { name: 'Aurora Borealis', from: '#4ade80', to: '#06b6d4', angle: 135 },
  { name: 'Cyber Neon', from: '#00f0ff', to: '#a855f7', angle: 135 },
  { name: 'React Cyan', from: '#00D8FF', to: '#0070F3', angle: 135 },
  { name: 'Vue Emerald', from: '#42b883', to: '#35495e', angle: 135 },
  { name: 'Vite Violet', from: '#646CFF', to: '#41B883', angle: 135 },
  { name: 'Tailwind Sky', from: '#38BDF8', to: '#0284C7', angle: 135 },
  { name: 'Rust Ember', from: '#CE412B', to: '#E55A38', angle: 135 },
  { name: 'Bun Sakura', from: '#F472B6', to: '#FBF0DF', angle: 135 },
  { name: 'Sunset Gold', from: '#f97316', to: '#ec4899', angle: 135 },
  { name: 'Hologram Hyper', from: '#6366f1', to: '#a855f7', angle: 135 },
  { name: 'Matrix Terminal', from: '#10b981', to: '#064e3b', angle: 135 },
  { name: 'Crimson Ruby', from: '#ef4444', to: '#881337', angle: 135 },
  { name: 'Cosmic Violet', from: '#7c3aed', to: '#c084fc', angle: 135 },
  { name: 'Deep Space', from: '#1e1b4b', to: '#4338ca', angle: 135 },
  { name: 'Monochrome Pro', from: '#18181b', to: '#3f3f46', angle: 135 },
  { name: 'Golden Hour', from: '#f59e0b', to: '#d97706', angle: 135 },
];

export type BadgeArchetype =
  | 'tech-stack'
  | 'framework-version'
  | 'built-with'
  | 'architecture'
  | 'ecosystem'
  | 'custom';

export const ARCHETYPES: { id: BadgeArchetype; label: string; description: string }[] = [
  { id: 'tech-stack', label: 'Tech Stack Pill', description: 'Single unified block with logo & name' },
  { id: 'framework-version', label: 'Framework + Version', description: 'Left: Framework | Right: Semantic Version' },
  { id: 'built-with', label: 'Built With', description: 'Left: built with | Right: Framework Name' },
  { id: 'architecture', label: 'Architecture & Tag', description: 'Framework name paired with core architectural paradigm' },
  { id: 'ecosystem', label: 'Ecosystem Status', description: 'Production ready / enterprise verified badge' },
  { id: 'custom', label: 'Custom Freeform', description: 'Fully custom label and message' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All Frameworks' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'backend', label: 'Backend & Stack' },
  { id: 'runtime', label: 'Runtime & System' },
  { id: 'mobile', label: 'Mobile & Desktop' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'graphics', label: 'Graphics & Game' },
  { id: 'tooling', label: 'Tooling & Package' },
];

const STYLES: { value: BadgeStyle; label: string }[] = [
  { value: 'hyggshi', label: '✦ Hyggshi' },
  { value: 'gradient', label: 'Gradient' },
  { value: 'glass', label: 'Glass' },
  { value: 'neon', label: 'Neon' },
  { value: 'flat', label: 'Flat' },
  { value: 'plastic', label: 'Plastic' },
  { value: 'flat-square', label: 'Flat Square' },
];

const SHAPES: { value: BadgeShape; label: string }[] = [
  { value: 'cyberpunk', label: 'Cyber' },
  { value: 'pill', label: 'Pill' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'hexagon', label: 'Hex' },
  { value: 'shield', label: 'Shield' },
  { value: 'square', label: 'Square' },
];

const ANIMATIONS: { value: BadgeAnimation; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'gradient-shift', label: 'Gradient Shift' },
  { value: 'glow', label: 'Neon Glow' },
  { value: 'shine', label: 'Shine Sweep' },
  { value: 'pulse', label: 'Pulse' },
];

interface Props {
  onOpenGeneralStudio?: (options: BadgeOptions) => void;
}

export default function FrameworkStudio({ onOpenGeneralStudio }: Props) {
  // Mode: Preset Framework vs Custom Framework
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<string>('nextjs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Custom framework state
  const [customName, setCustomName] = useState('QuantumJS');
  const [customVersion, setCustomVersion] = useState('v1.0.0');
  const [customIcon, setCustomIcon] = useState('hyggshi');
  const [customTagline, setCustomTagline] = useState('Next-gen edge framework');
  const [customStatus, setCustomStatus] = useState('stable');

  // Archetype & Styling state
  const [archetype, setArchetype] = useState<BadgeArchetype>('framework-version');
  const [customLabel, setCustomLabel] = useState('framework');
  const [customMessage, setCustomMessage] = useState('Next.js');
  const [activeStyle, setActiveStyle] = useState<BadgeStyle>('gradient');
  const [activeShape, setActiveShape] = useState<BadgeShape>('cyberpunk');
  const [activeAnimation, setActiveAnimation] = useState<BadgeAnimation>('gradient-shift');
  const [badgeHeight, setBadgeHeight] = useState<number>(24);

  // Gradient state
  const [gradFrom, setGradFrom] = useState('#00D8FF');
  const [gradTo, setGradTo] = useState('#0070F3');
  const [gradAngle, setGradAngle] = useState(135);

  // Canvas Preview & Zoom
  const [zoomLevel, setZoomLevel] = useState<1 | 1.5 | 2 | 3>(1);
  const [canvasBg, setCanvasBg] = useState<'studio' | 'grid' | 'dark' | 'light' | 'checker'>('studio');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Stack Suite Builder state
  const [stackItems, setStackItems] = useState<string[]>(['nextjs', 'react', 'typescript', 'tailwind', 'bun', 'docker']);

  // Selected framework object
  const currentPreset = useMemo(
    () => FRAMEWORK_PRESETS.find(f => f.id === selectedFrameworkId) || FRAMEWORK_PRESETS[0],
    [selectedFrameworkId]
  );

  // Synchronize initial gradient & values when switching preset framework
  const selectFramework = useCallback((item: FrameworkItem) => {
    setSelectedFrameworkId(item.id);
    setIsCustomMode(false);
    setGradFrom(item.gradient.from);
    setGradTo(item.gradient.to);
    setGradAngle(item.gradient.angle);
  }, []);

  // Filtered preset frameworks
  const filteredFrameworks = useMemo(() => {
    return FRAMEWORK_PRESETS.filter(f => {
      const matchCat = selectedCategory === 'all' || f.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.features.some(feat => feat.toLowerCase().includes(searchQuery.toLowerCase())) ||
        f.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Derive current BadgeOptions from configuration
  const currentBadgeOptions: BadgeOptions = useMemo(() => {
    const name = isCustomMode ? (customName || 'Custom') : currentPreset.name;
    const version = isCustomMode ? (customVersion || 'v1.0.0') : currentPreset.defaultVersion;
    const iconName = isCustomMode ? customIcon : currentPreset.icon;
    const primaryColor = isCustomMode ? gradFrom : currentPreset.color;
    const labelColor = isCustomMode ? '#0f172a' : currentPreset.labelColor;

    let label: string | undefined = undefined;
    let message = name;

    switch (archetype) {
      case 'tech-stack':
        label = undefined;
        message = `${name} ${version.replace(/^v/, '')}`;
        break;
      case 'framework-version':
        label = name;
        message = version;
        break;
      case 'built-with':
        label = 'built with';
        message = name;
        break;
      case 'architecture':
        label = name;
        message = isCustomMode ? customTagline : (currentPreset.features[0] || 'Modern Architecture');
        break;
      case 'ecosystem':
        label = name;
        message = isCustomMode ? customStatus : 'Verified Stack';
        break;
      case 'custom':
        label = customLabel || undefined;
        message = customMessage || name;
        break;
    }

    return {
      label,
      message,
      color: primaryColor,
      labelColor,
      style: activeStyle,
      shape: activeShape,
      animation: activeAnimation,
      icon: iconName,
      height: badgeHeight,
      gradient: {
        from: gradFrom,
        to: gradTo,
        angle: gradAngle,
      },
    };
  }, [
    isCustomMode,
    customName,
    customVersion,
    customIcon,
    customTagline,
    customStatus,
    currentPreset,
    archetype,
    customLabel,
    customMessage,
    activeStyle,
    activeShape,
    activeAnimation,
    badgeHeight,
    gradFrom,
    gradTo,
    gradAngle,
  ]);

  // Render preview SVG
  const rendered = useMemo(() => {
    try {
      return renderBadge(currentBadgeOptions);
    } catch {
      return { svg: '', width: 0, height: 0 };
    }
  }, [currentBadgeOptions]);

  // Direct URL string for live badge
  const liveBadgeUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const origin = window.location.origin;
    const p = new URLSearchParams();
    if (currentBadgeOptions.message) p.set('message', currentBadgeOptions.message);
    if (currentBadgeOptions.label) p.set('label', currentBadgeOptions.label);
    if (currentBadgeOptions.color) p.set('color', currentBadgeOptions.color.replace('#', ''));
    if (currentBadgeOptions.labelColor) p.set('labelColor', currentBadgeOptions.labelColor.replace('#', ''));
    if (currentBadgeOptions.style && currentBadgeOptions.style !== 'flat') p.set('style', currentBadgeOptions.style);
    if (currentBadgeOptions.shape && currentBadgeOptions.shape !== 'rounded') p.set('shape', currentBadgeOptions.shape);
    if (currentBadgeOptions.icon) p.set('icon', currentBadgeOptions.icon);
    if (currentBadgeOptions.animation && currentBadgeOptions.animation !== 'none') p.set('animation', currentBadgeOptions.animation);
    if (currentBadgeOptions.height) p.set('height', String(currentBadgeOptions.height));
    if (currentBadgeOptions.gradient?.from) p.set('gradientFrom', currentBadgeOptions.gradient.from.replace('#', ''));
    if (currentBadgeOptions.gradient?.to) p.set('gradientTo', currentBadgeOptions.gradient.to.replace('#', ''));
    if (currentBadgeOptions.gradient?.angle) p.set('gradientAngle', String(currentBadgeOptions.gradient.angle));
    return `${origin}/api/badge?${p.toString()}`;
  }, [currentBadgeOptions]);

  // Copy helper
  const copyToClipboard = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }, []);

  // Download SVG helper
  const downloadSvgFile = useCallback(() => {
    if (!rendered.svg) return;
    const blob = new Blob([rendered.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fileName = `${(isCustomMode ? customName : currentPreset.name).toLowerCase().replace(/\s+/g, '-')}-badge.svg`;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }, [rendered.svg, isCustomMode, customName, currentPreset.name]);

  // Stack Suite rendering
  const stackSvgs = useMemo(() => {
    return stackItems.map(fId => {
      const f = FRAMEWORK_PRESETS.find(x => x.id === fId);
      if (!f) return null;
      const bOpts: BadgeOptions = {
        label: undefined,
        message: f.name,
        color: f.color,
        labelColor: f.labelColor,
        style: activeStyle,
        shape: activeShape,
        icon: f.icon,
        height: 22,
        gradient: f.gradient,
      };
      try {
        const res = renderBadge(bOpts);
        return { item: f, svg: res.svg, width: res.width, height: res.height };
      } catch {
        return null;
      }
    }).filter(Boolean);
  }, [stackItems, activeStyle, activeShape]);

  // Stack Suite Markdown export
  const stackSuiteMarkdown = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const origin = window.location.origin;
    return stackItems
      .map(fId => {
        const f = FRAMEWORK_PRESETS.find(x => x.id === fId);
        if (!f) return '';
        const p = new URLSearchParams({
          message: f.name,
          icon: f.icon,
          style: activeStyle,
          shape: activeShape,
          gradientFrom: f.gradient.from.replace('#', ''),
          gradientTo: f.gradient.to.replace('#', ''),
        });
        return `![${f.name}](${origin}/api/badge?${p.toString()})`;
      })
      .filter(Boolean)
      .join(' ');
  }, [stackItems, activeStyle, activeShape]);

  // Framework icons for icon selector
  const availableIcons = useMemo(() => {
    return Object.keys(ICONS).slice(0, 50);
  }, []);

  return (
    <div className="framework-studio-root">
      {/* Studio Header Bar */}
      <header className="framework-studio-header">
        <div className="framework-studio-header-left">
          <div className="framework-hero-badge">
            <span className="live-dot" />
            <span>Editor Studio · Custom Framework</span>
          </div>
          <h1 className="framework-studio-title">
            Framework & Tech Stack <span>Studio</span>
          </h1>
          <p className="framework-studio-desc">
            Craft high-impact vector badges for frameworks, custom tech stacks, and README suites with custom gradients & live SVG rendering.
          </p>
        </div>

        <div className="framework-studio-header-actions">
          <button
            className={`btn btn-sm ${isCustomMode ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setIsCustomMode(!isCustomMode)}
            id="btn-toggle-custom-framework"
          >
            {isCustomMode ? '← Back to Framework Directory' : '+ Create Custom Framework'}
          </button>

          {onOpenGeneralStudio && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenGeneralStudio(currentBadgeOptions)}
              title="Transfer badge to general studio for fine-grained coordinate tuning"
              id="btn-open-general-studio"
            >
              ⎘ Open in General Studio
            </button>
          )}
        </div>
      </header>

      {/* Main Studio Two-Column Workspace */}
      <div className="framework-studio-grid">
        {/* Left Column: Controls & Selectors */}
        <div className="framework-controls-panel">
          {/* Custom Framework Builder Mode */}
          {isCustomMode ? (
            <div className="control-card custom-framework-card">
              <div className="control-card-header">
                <span className="card-badge">Custom</span>
                <h3 className="card-title">Proprietary Framework Definition</h3>
              </div>

              <div className="fields-grid">
                <div className="field">
                  <label className="label">Framework Name *</label>
                  <input
                    type="text"
                    className="input"
                    value={customName}
                    onChange={e => setCustomName(e.target.value)}
                    placeholder="e.g. AcmeCore, QuantumJS, AuraEngine"
                  />
                </div>

                <div className="field">
                  <label className="label">Version Tag</label>
                  <input
                    type="text"
                    className="input"
                    value={customVersion}
                    onChange={e => setCustomVersion(e.target.value)}
                    placeholder="e.g. v2.4.0, canary, beta, lts"
                  />
                </div>

                <div className="field">
                  <label className="label">Tagline / Architecture</label>
                  <input
                    type="text"
                    className="input"
                    value={customTagline}
                    onChange={e => setCustomTagline(e.target.value)}
                    placeholder="e.g. Edge Native, Zero-Runtime, Microservices"
                  />
                </div>

                <div className="field">
                  <label className="label">Ecosystem Status</label>
                  <select
                    className="select"
                    value={customStatus}
                    onChange={e => setCustomStatus(e.target.value)}
                  >
                    <option value="stable">Stable / Production Ready</option>
                    <option value="enterprise">Enterprise Verified</option>
                    <option value="edge-ready">Edge Runtime Ready</option>
                    <option value="canary">Canary / Experimental</option>
                    <option value="lts">Long Term Support (LTS)</option>
                  </select>
                </div>
              </div>

              {/* Logo / Icon Selector */}
              <div style={{ marginTop: '14px' }}>
                <label className="label">Framework Logo Icon</label>
                <div className="icon-selector-strip">
                  {availableIcons.map(iconName => (
                    <button
                      key={iconName}
                      className={`mini-icon-btn ${customIcon === iconName ? 'selected' : ''}`}
                      onClick={() => setCustomIcon(iconName)}
                      title={iconName}
                    >
                      <FrameworkIcon name={iconName} size={16} fill="currentColor" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Preset Framework Selector */
            <div className="control-card">
              <div className="control-card-header">
                <span className="card-badge">Catalog</span>
                <h3 className="card-title">Select Framework / Stack</h3>
              </div>

              {/* Search & Category Filter */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Search 40+ frameworks (React, Next.js, Bun, Rust, Docker...)"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  id="framework-search-input"
                />

                <div className="category-scroll-bar">
                  {CATEGORIES.map(c => (
                    <button
                      key={c.id}
                      className={`category-pill ${selectedCategory === c.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Framework Directory Grid */}
              <div className="framework-selector-grid">
                {filteredFrameworks.map(f => {
                  const isSelected = !isCustomMode && selectedFrameworkId === f.id;
                  return (
                    <button
                      key={f.id}
                      className={`framework-card-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => selectFramework(f)}
                      id={`framework-select-${f.id}`}
                    >
                      <div
                        className="framework-card-icon"
                        style={{ background: `linear-gradient(135deg, ${f.gradient.from}, ${f.gradient.to})` }}
                      >
                        <FrameworkIcon name={f.icon} size={16} fill="#ffffff" />
                      </div>
                      <div className="framework-card-info">
                        <span className="framework-card-name">{f.name}</span>
                        <span className="framework-card-ver">{f.defaultVersion}</span>
                      </div>
                      {isSelected && <span className="selection-checkmark">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Archetype / Badge Preset Selector */}
          <div className="control-card">
            <div className="control-card-header">
              <span className="card-badge">Archetype</span>
              <h3 className="card-title">Badge Layout & Content</h3>
            </div>

            <div className="archetype-grid">
              {ARCHETYPES.map(a => (
                <button
                  key={a.id}
                  className={`archetype-card ${archetype === a.id ? 'active' : ''}`}
                  onClick={() => setArchetype(a.id)}
                >
                  <div className="archetype-title">{a.label}</div>
                  <div className="archetype-desc">{a.description}</div>
                </button>
              ))}
            </div>

            {archetype === 'custom' && (
              <div className="fields-grid" style={{ marginTop: '12px' }}>
                <div className="field">
                  <label className="label">Custom Left Label</label>
                  <input
                    type="text"
                    className="input"
                    value={customLabel}
                    onChange={e => setCustomLabel(e.target.value)}
                    placeholder="e.g. framework"
                  />
                </div>
                <div className="field">
                  <label className="label">Custom Right Message</label>
                  <input
                    type="text"
                    className="input"
                    value={customMessage}
                    onChange={e => setCustomMessage(e.target.value)}
                    placeholder="e.g. Next.js 15"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Custom Framework Gradient Engine */}
          <div className="control-card">
            <div className="control-card-header">
              <span className="card-badge">Gradients</span>
              <h3 className="card-title">Custom Framework Gradient Engine</h3>
            </div>

            <p className="card-subtitle">
              Choose from 16 high-end curated framework gradients or create a custom angle and stop combo.
            </p>

            {/* Gradient Swatches */}
            <div className="gradient-swatches-grid">
              {CURATED_GRADIENTS.map(g => {
                const isMatch = gradFrom === g.from && gradTo === g.to;
                return (
                  <button
                    key={g.name}
                    className={`gradient-swatch-btn ${isMatch ? 'active' : ''}`}
                    onClick={() => {
                      setGradFrom(g.from);
                      setGradTo(g.to);
                      setGradAngle(g.angle);
                    }}
                    title={g.name}
                  >
                    <div
                      className="swatch-preview"
                      style={{ background: `linear-gradient(${g.angle}deg, ${g.from}, ${g.to})` }}
                    />
                    <span className="swatch-name">{g.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Gradient Pickers */}
            <div className="gradient-sliders-box">
              <div className="gradient-picker-row">
                <div className="color-field">
                  <label className="label">From Color</label>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <input
                      type="color"
                      className="color-input"
                      value={gradFrom.startsWith('#') ? gradFrom : '#00D8FF'}
                      onChange={e => setGradFrom(e.target.value)}
                    />
                    <input
                      type="text"
                      className="input input-mono"
                      value={gradFrom}
                      onChange={e => setGradFrom(e.target.value)}
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                <div className="color-field">
                  <label className="label">To Color</label>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <input
                      type="color"
                      className="color-input"
                      value={gradTo.startsWith('#') ? gradTo : '#0070F3'}
                      onChange={e => setGradTo(e.target.value)}
                    />
                    <input
                      type="text"
                      className="input input-mono"
                      value={gradTo}
                      onChange={e => setGradTo(e.target.value)}
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>
              </div>

              <div className="field" style={{ marginTop: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label className="label">Gradient Angle</label>
                  <span className="slider-val">{gradAngle}°</span>
                </div>
                <input
                  type="range"
                  className="range"
                  min={0}
                  max={360}
                  step={5}
                  value={gradAngle}
                  onChange={e => setGradAngle(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Style, Shape & Animation Settings */}
          <div className="control-card">
            <div className="control-card-header">
              <span className="card-badge">Aesthetics</span>
              <h3 className="card-title">Shape, Style & Motion</h3>
            </div>

            <div className="style-shape-section">
              <label className="label">Badge Style Theme</label>
              <div className="button-group-row">
                {STYLES.map(s => (
                  <button
                    key={s.value}
                    className={`btn btn-xs ${activeStyle === s.value ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveStyle(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="style-shape-section" style={{ marginTop: '12px' }}>
              <label className="label">Outer Contour Shape</label>
              <div className="button-group-row">
                {SHAPES.map(sh => (
                  <button
                    key={sh.value}
                    className={`btn btn-xs ${activeShape === sh.value ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveShape(sh.value)}
                  >
                    {sh.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="style-shape-section" style={{ marginTop: '12px' }}>
              <label className="label">Dynamic SVG Animation</label>
              <div className="button-group-row">
                {ANIMATIONS.map(anim => (
                  <button
                    key={anim.value}
                    className={`btn btn-xs ${activeAnimation === anim.value ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveAnimation(anim.value)}
                  >
                    {anim.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field" style={{ marginTop: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="label">Badge Height</label>
                <span className="slider-val">{badgeHeight}px</span>
              </div>
              <input
                type="range"
                className="range"
                min={18}
                max={36}
                value={badgeHeight}
                onChange={e => setBadgeHeight(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive Preview & Export Canvas */}
        <div className="framework-preview-panel">
          {/* Main Floating Badge Preview */}
          <div className="framework-canvas-container">
            <div className="canvas-header-strip">
              <div className="canvas-meta">
                <span className="badge-meta-tag">{isCustomMode ? 'Custom Framework' : currentPreset.category.toUpperCase()}</span>
                <span className="badge-meta-dim">{rendered.width} × {rendered.height} px</span>
              </div>

              {/* Background switcher and zoom */}
              <div className="canvas-controls">
                <div className="canvas-bg-toggle">
                  {(['studio', 'grid', 'dark', 'light', 'checker'] as const).map(bg => (
                    <button
                      key={bg}
                      className={`canvas-bg-btn ${canvasBg === bg ? 'active' : ''}`}
                      onClick={() => setCanvasBg(bg)}
                      title={`Background: ${bg}`}
                    >
                      {bg === 'studio' && '✦'}
                      {bg === 'grid' && '▦'}
                      {bg === 'dark' && '■'}
                      {bg === 'light' && '□'}
                      {bg === 'checker' && '◫'}
                    </button>
                  ))}
                </div>

                <div className="canvas-zoom-toggle">
                  {([1, 1.5, 2, 3] as const).map(z => (
                    <button
                      key={z}
                      className={`zoom-btn ${zoomLevel === z ? 'active' : ''}`}
                      onClick={() => setZoomLevel(z)}
                    >
                      {z}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Canvas Display */}
            <div className={`canvas-viewport bg-${canvasBg}`}>
              <div
                className="svg-stage-wrapper"
                style={{ transform: `scale(${zoomLevel})` }}
                dangerouslySetInnerHTML={{ __html: rendered.svg }}
              />
            </div>

            {/* Quick Actions & One-Click Copy */}
            <div className="canvas-action-bar">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => copyToClipboard(`![${currentBadgeOptions.message}](${liveBadgeUrl})`, 'md')}
              >
                {copiedKey === 'md' ? '✓ Copied Markdown!' : '📋 Copy Markdown'}
              </button>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => copyToClipboard(`<img src="${liveBadgeUrl}" alt="${currentBadgeOptions.message}" />`, 'html')}
              >
                {copiedKey === 'html' ? '✓ Copied HTML!' : '⟨/⟩ Copy HTML'}
              </button>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => copyToClipboard(liveBadgeUrl, 'url')}
              >
                {copiedKey === 'url' ? '✓ Copied URL!' : '🔗 Copy URL'}
              </button>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => copyToClipboard(rendered.svg, 'svg')}
              >
                {copiedKey === 'svg' ? '✓ Copied SVG Code!' : '◈ Copy SVG'}
              </button>

              <button
                className="btn btn-ghost btn-sm"
                onClick={downloadSvgFile}
                title="Download SVG file to local disk"
              >
                ↓ Download .svg
              </button>
            </div>
          </div>

          {/* Quick Style Showcase for this Framework */}
          <div className="framework-showcase-card">
            <h4 className="showcase-title">Style Variants for {isCustomMode ? customName : currentPreset.name}</h4>
            <div className="showcase-variants-row">
              {['hyggshi', 'gradient', 'glass', 'neon', 'flat'].map(st => {
                const vOpts: BadgeOptions = {
                  ...currentBadgeOptions,
                  style: st as BadgeStyle,
                  animation: st === 'hyggshi' ? 'gradient-shift' : 'none',
                };
                const vRes = renderBadge(vOpts);
                return (
                  <div
                    key={st}
                    className={`variant-pill-box ${activeStyle === st ? 'active' : ''}`}
                    onClick={() => setActiveStyle(st as BadgeStyle)}
                    title={`Click to apply ${st} style`}
                  >
                    <div dangerouslySetInnerHTML={{ __html: vRes.svg }} />
                    <span className="variant-label">{st}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Multi-Badge Stack Suite Builder (Readme Bundle) */}
          <div className="framework-stack-suite-card">
            <div className="stack-suite-header">
              <div>
                <h4 className="showcase-title">Project Stack Suite (README.md Bundle)</h4>
                <p className="card-subtitle" style={{ margin: '2px 0 0' }}>
                  Compose your full tech stack and export a unified row of badges for your repository README.
                </p>
              </div>

              <button
                className="btn btn-primary btn-xs"
                onClick={() => copyToClipboard(stackSuiteMarkdown, 'stack-md')}
              >
                {copiedKey === 'stack-md' ? '✓ Copied Stack Suite!' : '📋 Copy Stack Markdown'}
              </button>
            </div>

            {/* Stack Tags */}
            <div className="stack-tags-bar">
              {FRAMEWORK_PRESETS.slice(0, 16).map(f => {
                const inStack = stackItems.includes(f.id);
                return (
                  <button
                    key={f.id}
                    className={`stack-toggle-tag ${inStack ? 'included' : ''}`}
                    onClick={() => {
                      if (inStack) {
                        if (stackItems.length > 1) {
                          setStackItems(stackItems.filter(id => id !== f.id));
                        }
                      } else {
                        setStackItems([...stackItems, f.id]);
                      }
                    }}
                  >
                    {inStack ? '✓ ' : '+ '}
                    {f.name}
                  </button>
                );
              })}
            </div>

            {/* Live Stack Preview */}
            <div className="stack-preview-container">
              {stackSvgs.map(item => item && (
                <div
                  key={item.item.id}
                  className="stack-preview-item"
                  dangerouslySetInnerHTML={{ __html: item.svg }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
