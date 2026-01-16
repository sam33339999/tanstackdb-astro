# Astro Framework Reference Guide

> Reference document for Claude Code to review when working with Astro projects.
> Last updated: 2025-01-16

---

## Quick Start

### Installation & Setup

```bash
# Create new Astro project
npm create astro@latest

# Navigate and install dependencies
cd astro-project
npm install

# Start dev server
npm run dev
```

### Basic Project Structure

```
├── public/          # Static assets (served as-is)
├── src/
│   ├── components/  # Reusable Astro/UI components
│   ├── content/     # Markdown/MDX content collections
│   ├── layouts/     # Page layout templates
│   ├── pages/       # File-based routing
│   └── styles/      # Global stylesheets
├── astro.config.mjs # Astro configuration
├── package.json
└── tsconfig.json    # TypeScript config with path aliases
```

---

## Core Concepts

### File-Based Routing

- `src/pages/` directory defines routes
- `index.astro` → `/`
- `about.astro` → `/about`
- `blog/post.astro` → `/blog/post`

### Dynamic Routes

```astro
---
// src/pages/blog/[id].astro
const { id } = Astro.params;

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map(post => ({
    params: { id: post.id },
    props: { post }
  }));
}

const { post } = Astro.props;
---
```

### Component Structure (The "Fence")

```astro
---
// Server-side code (runs at build time)
const title = "Hello";
---

<!-- Template (renders to HTML) -->
<h1>{title}</h1>

<style>
  /* Scoped CSS by default */
  h1 { color: red; }
</style>
```

---

## Content Collections

### Define Collections with Schema

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    draft: z.boolean().optional(),
    publishDate: z.coerce.date(),
    description: z.string().max(160),
    tags: z.array(z.string()).default([]),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }).optional(),
  }),
});

export const collections = { blog };
```

### Using Glob Loaders

```typescript
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/data/blog'
  }),
  schema: z.object({
    title: z.string(),
    permalink: z.string().optional(),
  }),
});
```

### Query Collections

```astro
---
import { getCollection } from 'astro:content';

const posts = await getCollection('blog');
// Filter out drafts
const publishedPosts = posts.filter(post => !post.data.draft);
---
```

---

## Islands Architecture

### Client Directives

```astro
---
import ReactComponent from './ReactComponent.jsx';
import VueComponent from './VueComponent.vue';
---

<!-- Load on page load -->
<ReactComponent client:load />

<!-- Load when browser is idle -->
<VueComponent client:idle />

<!-- Load when visible -->
<ReactComponent client:visible />

<!-- Client-only rendering (no server HTML) -->
<VueComponent client:only="vue" />
```

### Mixing Frameworks

```astro
---
import MyReactComponent from '../components/MyReactComponent.jsx';
import MySvelteComponent from '../components/MySvelteComponent.svelte';
import MyVueComponent from '../components/MyVueComponent.vue';
---
<div>
  <MySvelteComponent client:idle />
  <MyReactComponent client:visible />
  <MyVueComponent client:load />
</div>
```

---

## Built-in Components

### Image Optimization

```astro
---
import { Image, Picture } from 'astro:assets';
import myImage from '../assets/image.png';
---

<!-- Single optimized image -->
<Image
  src={myImage}
  alt="Description"
  width={800}
  height={600}
/>

<!-- Responsive with multiple formats -->
<Picture
  src={myImage}
  alt="Description"
  formats={['avif', 'webp', 'jpeg']}
/>
```

### View Transitions

```astro
---
import { ViewTransitions } from 'astro:transitions';
---
<html lang="en">
<head>
  <ViewTransitions />
  <!-- Enables smooth SPA-like navigation -->
</head>
</html>
```

---

## Styling

### Scoped Styles (Default)

```astro
<style>
  h1 { color: red; }  /* Automatically scoped */
</style>
```

### Global Styles

```astro
<style is:global>
  body { margin: 0; }  /* Global scope */
</style>
```

### CSS Modules

```css
/* styles.module.css */
.error { color: red; }
```

```astro
---
import styles from './styles.module.css';
---
<div class={styles.error}>Error message</div>
```

### Tailwind CSS

```css
/* styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## SSR & Deployment

### Enable SSR (Node.js)

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  output: 'server',  // or 'hybrid'
  adapter: node({ mode: 'standalone' }),
});
```

### Netlify SSR

```javascript
import netlify from '@astrojs/netlify/functions';

export default defineConfig({
  output: 'server',
  adapter: netlify(),
});
```

### Hybrid Rendering

```javascript
export default defineConfig({
  output: 'hybrid',
});
```

```astro
---
// Pre-render this page
export const prerender = true;
---
```

---

## Data Fetching

### At Build Time (Default)

```astro
---
// Fetches once at build time
const data = await fetch('https://api.example.com/data')
  .then(r => r.json());
---
```

### With Dynamic Routes

```astro
---
export async function getStaticPaths() {
  const articles = await getArticles();
  return articles.map(article => ({
    params: { path: article.slug },
    props: { article }
  }));
}
---
```

---

## TypeScript Configuration

### Path Aliases

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@components/*": ["./src/components/*"],
      "@layouts/*": ["./src/layouts/*"],
      "@/*": ["./src/*"]
    }
  }
}
```

### Typed Frontmatter Props

```astro
---
import type { MarkdownLayoutProps } from 'astro';

type Props = MarkdownLayoutProps<{
  title: string;
  author: string;
  date: string;
}>;

const { frontmatter, url } = Astro.props;
---
```

---

## Common Patterns

### Layout Component

```astro
---
// src/layouts/Layout.astro
const { title } = Astro.props;
---
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body>
    <slot />
  </body>
</html>
```

### Fetch with Redirect

```astro
---
const post = await getPost(Astro.params.id);

if (!post) {
  return Astro.redirect('/404');
}
---
<h1>{post.title}</h1>
```

---

## Configuration File

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [react(), tailwind(), mdx()],
  site: 'https://example.com',
  base: '/blog',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
```

---

## Key Integrations

| Integration | Purpose |
|------------|---------|
| `@astrojs/react` | React support |
| `@astrojs/vue` | Vue support |
| `@astrojs/svelte` | Svelte support |
| `@astrojs/tailwind` | Tailwind CSS |
| `@astrojs/mdx` | MDX support |
| `@astrojs/node` | Node.js SSR adapter |
| `@astrojs/netlify` | Netlify adapter |
| `@astrojs/vercel` | Vercel adapter |

---

## Important Notes

- **Zero JS by default**: Only hydrate components with client directives
- **Scoped CSS**: All `<style>` tags are scoped by default
- **Server-first**: Code in the fence runs at build time (or server time with SSR)
- **Type safety**: Use Zod schemas for content collections
- **Performance**: Pre-rendering is default, SSR is opt-in

---

## Resources

- Official docs: https://docs.astro.build
- Integrations: https://astro.build/integrations
- Themes: https://astro.build/themes
- Discord: https://astro.build/chat
