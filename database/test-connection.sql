-- Test database connection and permissions
-- Run this in Supabase SQL Editor to check if policies are working

-- Check current RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('missionaries', 'projects', 'home_page', 'blog_posts');

-- Check if home_page table exists and has data
SELECT COUNT(*) as record_count FROM home_page;

-- Test if we can read from home_page
SELECT * FROM home_page LIMIT 1;

-- Drop and recreate RLS policies for home_page (if needed)
DROP POLICY IF EXISTS "Admin full access" ON home_page;
DROP POLICY IF EXISTS "Public read access" ON home_page;

-- Create simple policies that allow authenticated users
CREATE POLICY "Public read access" ON home_page FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON home_page FOR ALL USING (auth.role() = 'authenticated');
