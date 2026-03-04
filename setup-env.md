# Environment Setup Instructions

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_ADMIN_EMAILS=admin@example.com,another-admin@example.com
```

## How to Get Supabase Credentials

1. **Create a Supabase Account**
   - Go to [https://supabase.com](https://supabase.com)
   - Sign up for a free account

2. **Create a New Project**
   - Click "New Project"
   - Choose your organization
   - Set project name and database password
   - Wait for project to be created

3. **Get Your Credentials**
   - Go to Project Settings → API
   - Copy the **Project URL** (this is your `NEXT_PUBLIC_SUPABASE_URL`)
   - Copy the **anon public** key (this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - Copy the **service_role** key (this is your `SUPABASE_SERVICE_ROLE_KEY`)

4. **Set Up Database**
   - Go to the SQL Editor in your Supabase project
   - Copy and paste the contents of `database/schema.sql`
   - Run the SQL script to create all tables
   - Then run `database/seed-data.sql` to populate with sample data

5. **Configure Admin Access**
   - Add your admin email(s) to `NEXT_PUBLIC_ADMIN_EMAILS`
   - Separate multiple emails with commas
   - These emails will have access to the admin panel

## Example .env.local

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_ADMIN_EMAILS=admin@globaloutreach.org,webmaster@globaloutreach.org
```

## Admin Setup

1. **Create Admin User**
   - Go to Authentication → Users in your Supabase project
   - Create a new user with your admin email
   - Set a password for the admin account

2. **Test Admin Access**
   - Navigate to `/admin/login` on your website
   - Login with your admin credentials
   - You should be redirected to the admin panel

## Important Notes

- Never commit your `.env.local` file to version control
- The `NEXT_PUBLIC_` prefix makes variables available in the browser
- The `SUPABASE_SERVICE_ROLE_KEY` should only be used on the server-side
- Keep your service role key and admin emails secure
- Only users listed in `NEXT_PUBLIC_ADMIN_EMAILS` can access the admin panel

## Database Content

The database includes:
- **5 Sample Missionaries** with profiles and support tracking
- **5 Sample Projects** with funding goals and progress
- **3 Sample Blog Posts** for content management
- **Home Page Content** with current statistics

All content is fully manageable through the admin panel once authenticated!
