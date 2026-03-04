-- Drop existing admin policies
DROP POLICY IF EXISTS "Admin full access" ON missionaries;
DROP POLICY IF EXISTS "Admin full access" ON projects;
DROP POLICY IF EXISTS "Admin full access" ON blog_posts;
DROP POLICY IF EXISTS "Admin full access" ON home_page;

-- Create new admin policies that allow any authenticated user
-- (Admin checking is done in the application layer)
CREATE POLICY "Admin full access" ON missionaries FOR ALL USING (
  auth.role() = 'authenticated'
);
CREATE POLICY "Admin full access" ON projects FOR ALL USING (
  auth.role() = 'authenticated'
);
CREATE POLICY "Admin full access" ON blog_posts FOR ALL USING (
  auth.role() = 'authenticated'
);
CREATE POLICY "Admin full access" ON home_page FOR ALL USING (
  auth.role() = 'authenticated'
);
