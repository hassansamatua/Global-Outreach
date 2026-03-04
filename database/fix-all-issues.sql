-- Complete fix for all database issues
-- Run this in Supabase SQL Editor

-- Step 1: Drop all existing policies
DROP POLICY IF EXISTS "Admin full access" ON missionaries;
DROP POLICY IF EXISTS "Admin full access" ON projects;
DROP POLICY IF EXISTS "Admin full access" ON blog_posts;
DROP POLICY IF EXISTS "Admin full access" ON home_page;
DROP POLICY IF EXISTS "Public read access" ON missionaries;
DROP POLICY IF EXISTS "Public read access" ON projects;
DROP POLICY IF EXISTS "Public read access" ON blog_posts;
DROP POLICY IF EXISTS "Public read access" ON home_page;

-- Step 2: Disable RLS temporarily for testing
ALTER TABLE missionaries DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects DISABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts DISABLE ROW LEVEL SECURITY;
ALTER TABLE home_page DISABLE ROW LEVEL SECURITY;

-- Step 3: Clear existing home_page data and insert fresh data
DELETE FROM home_page;

INSERT INTO home_page (hero_title, hero_subtitle, hero_image_url, stats_missionaries, stats_teams, stats_countries, about_text)
VALUES (
  'Sending the Workers.',
  'Supporting the Harvest.',
  '/images/hero-bg-new.jpg',
  368,
  120,
  68,
  'Global Outreach International is a missions organization that assists, strengthens, and equips missionaries who are called to serve around the world.'
);

-- Step 4: Re-enable RLS with simple policies
ALTER TABLE missionaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_page ENABLE ROW LEVEL SECURITY;

-- Step 5: Create simple policies that allow authenticated users
CREATE POLICY "Public read access" ON missionaries FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON missionaries FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON projects FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read access" ON blog_posts FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON blog_posts FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public read access" ON home_page FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON home_page FOR ALL USING (auth.role() = 'authenticated');

-- Step 6: Verify the data
SELECT * FROM home_page;
