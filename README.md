# Global Outreach International Website

A modern, dynamic website for Global Outreach International built with Next.js and Supabase. This platform allows missionaries to share their stories and supporters to find and fund mission projects around the world.

## Features

- **Public Website**: Beautiful homepage with hero section, statistics, and missionary information
- **Missionary Profiles**: Detailed pages for missionaries with support tracking
- **Project Listings**: Browse and support specific mission projects
- **Admin Panel**: Dynamic content management system for missionaries and projects
- **Supabase Integration**: Real-time database with authentication and row-level security
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **UI Components**: Radix UI, Lucide React icons
- **Authentication**: Supabase Auth

## Getting Started

### Prerequisites

1. Create a [Supabase account](https://supabase.com)
2. Create a new project in Supabase
3. Run the SQL schema from `database/schema.sql` in your Supabase SQL editor

### Environment Setup

1. Copy the environment template:
```bash
cp env.example .env.local
```

2. Update `.env.local` with your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Admin Access

Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to access the admin panel for content management.

## Database Schema

The application uses the following main tables:

- `missionaries`: Stores missionary profiles and information
- `projects`: Mission projects with funding goals
- `blog_posts`: Blog content and updates
- `home_page`: Homepage content management

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin panel
│   ├── missionaries/     # Missionary listing
│   ├── projects/          # Project listing
│   └── page.tsx          # Homepage
├── src/
│   ├── components/        # Reusable React components
│   ├── lib/              # Utilities and Supabase client
│   └── types.ts          # TypeScript type definitions
├── database/
│   └── schema.sql        # Database schema
└── public/               # Static assets
```

## Deployment

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
