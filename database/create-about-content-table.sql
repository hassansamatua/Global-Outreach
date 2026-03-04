-- Create about_content table for managing About page content
-- Run this in Supabase SQL Editor

-- Create the table
CREATE TABLE IF NOT EXISTS about_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content_type VARCHAR(50) NOT NULL, -- 'value', 'leader', 'history_milestone'
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  color VARCHAR(50),
  year VARCHAR(10),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Public read access" ON about_content FOR SELECT USING (true);
CREATE POLICY "Admin full access" ON about_content FOR ALL USING (auth.role() = 'authenticated');

-- Create trigger for updated_at
CREATE TRIGGER update_about_content_updated_at BEFORE UPDATE ON about_content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert initial data
INSERT INTO about_content (content_type, title, description, icon, color, sort_order) VALUES
-- Values
('value', 'God-Centered Mission', 'We believe in the power of God''s love to transform lives and communities through dedicated service.', 'Heart', 'from-red-500 to-pink-500', 1),
('value', 'Partnership Approach', 'We work alongside local churches and leaders to create sustainable, culturally relevant ministries.', 'Users', 'from-blue-500 to-cyan-500', 2),
('value', 'Strategic Impact', 'Every missionary and project is carefully selected to maximize spiritual and community impact.', 'Target', 'from-purple-500 to-indigo-500', 3),
('value', 'Excellence in Service', 'We maintain high standards in training, support, and accountability for all our missionaries.', 'Sparkles', 'from-green-500 to-emerald-500', 4),

-- Leadership Team
('leader', 'Dr. Michael Thompson', 'With over 20 years in missions leadership, Dr. Thompson guides our vision and strategic direction.', 'Award', 'from-blue-500 to-purple-500', 1),
('leader', 'Sarah Martinez', 'Sarah ensures our missionaries receive the support, training, and resources they need to thrive.', 'Award', 'from-purple-500 to-pink-500', 2),
('leader', 'Rev. James Chen', 'James develops and maintains relationships with our global partners and field offices.', 'Award', 'from-green-500 to-teal-500', 3),

-- History Milestones
('history_milestone', '1974', 'Global Outreach International was founded with a vision to support missionaries serving in remote areas.', null, null, 1),
('history_milestone', '1985', 'Expanded to 15 countries and established our first missionary training center.', null, null, 2),
('history_milestone', '2000', 'Launched our digital ministry initiatives and reached 50 countries worldwide.', null, null, 3),
('history_milestone', 'Today', '368 missionaries serving in 68 countries, touching thousands of lives annually.', null, null, 4);

-- Verify the data
SELECT * FROM about_content ORDER BY content_type, sort_order;
