# Twitch Clone - Live Streaming Platform

![Twitch Clone](https://imgix.cosmicjs.com/b6a63ac0-77a2-11f0-a051-23c10f41277a-photo-1542751371-adc38448a05e-1755020116116.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive live streaming platform that recreates the Twitch experience with live streams, streamers, games, and teams. Built with Next.js, TypeScript, and Cosmic CMS.

## Features

- **Live Stream Discovery** - Browse live streams with real-time viewer counts
- **Streamer Profiles** - View detailed streamer information and team affiliations  
- **Game Categories** - Explore streams organized by game genres
- **Team Management** - Browse esports organizations and their members
- **Search & Filtering** - Advanced search across all content types
- **Responsive Design** - Optimized for all screen sizes
- **Real-time Status** - Live indicators for active streams
- **Social Integration** - Links to streamers' social media profiles

## Clone this Bucket and Code Repository

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Bucket and Code Repository](https://img.shields.io/badge/Clone%20this%20Bucket-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmic-staging.com/projects/new?clone_bucket=689b770618f624aec24deef2&clone_repository=689b7c6418f624aec24def1c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> I want to recreate the twitch website https://www.twitch.tv/. Use shadcn ux ui

### Code Generation Prompt

> I want to recreate the twitch website https://www.twitch.tv/. Use shadcn ux ui

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 15** - App Router with Server Components
- **TypeScript** - Strict type safety throughout
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Modern component library
- **Cosmic CMS** - Headless content management
- **Bun** - Fast package manager and runtime

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account and bucket

### Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd twitch-clone
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Cosmic SDK Examples

### Fetching Live Streams
```typescript
import { cosmic } from '@/lib/cosmic'

const streams = await cosmic.objects
  .find({ type: 'streams' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Getting Streamer Data with Team Info
```typescript
const streamer = await cosmic.objects
  .findOne({ type: 'streamers', slug: 'pokimane' })
  .depth(1)
```

### Filtering Streams by Game
```typescript
const gameStreams = await cosmic.objects
  .find({ 
    type: 'streams',
    'metadata.game': gameId 
  })
  .depth(1)
```

## Cosmic CMS Integration

The application uses these Cosmic object types:

- **Streamers** - Content creators with profiles, follower counts, and team affiliations
- **Streams** - Individual stream sessions with viewer counts and live status
- **Games** - Video games with genres, viewer counts, and cover art
- **Teams** - Esports organizations with logos, websites, and member rosters

All content is managed through Cosmic's dashboard with real-time updates reflected in the application.

## Deployment Options

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in project settings
3. Deploy automatically on every push

### Netlify
1. Connect repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `out`
4. Add environment variables

### Other Platforms
The application can be deployed to any platform supporting Next.js static exports or server-side rendering.

For production deployment, ensure all environment variables are properly configured in your hosting platform's settings.
<!-- README_END -->