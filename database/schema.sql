-- Missionaries table
CREATE TABLE missionaries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  bio TEXT NOT NULL,
  photo_url TEXT,
  country TEXT NOT NULL,
  ministry_focus TEXT NOT NULL,
  prayer_requests TEXT[] DEFAULT '{}',
  support_goal DECIMAL(10,2) DEFAULT 0,
  current_support DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  country TEXT NOT NULL,
  category TEXT NOT NULL,
  funding_goal DECIMAL(10,2) DEFAULT 0,
  current_funding DECIMAL(10,2) DEFAULT 0,
  missionary_id UUID REFERENCES missionaries(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  author TEXT NOT NULL,
  image_url TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Home page content table
CREATE TABLE home_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_image_url TEXT,
  stats_missionaries INTEGER DEFAULT 0,
  stats_teams INTEGER DEFAULT 0,
  stats_countries INTEGER DEFAULT 0,
  about_text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE missionaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_page ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access" ON missionaries FOR SELECT USING (true);
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON blog_posts FOR SELECT USING (true);
CREATE POLICY "Public read access" ON home_page FOR SELECT USING (true);

-- Admin access policies
CREATE POLICY "Admin full access" ON missionaries FOR ALL USING (
  auth.email() IN ('admin@example.com', 'user@example.com')
);
CREATE POLICY "Admin full access" ON projects FOR ALL USING (
  auth.email() IN ('admin@example.com', 'user@example.com')
);
CREATE POLICY "Admin full access" ON blog_posts FOR ALL USING (
  auth.email() IN ('admin@example.com', 'user@example.com')
);
CREATE POLICY "Admin full access" ON home_page FOR ALL USING (
  auth.email() IN ('admin@example.com', 'user@example.com')
);

-- Insert initial home page data
INSERT INTO home_page (hero_title, hero_subtitle, hero_image_url, stats_missionaries, stats_teams, stats_countries, about_text, countries_reached, years_of_service)
VALUES (
  'Sending the Workers. Supporting the Harvest.',
  'Global Outreach International assists, strengthens, and equips those who are called.',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
  368,
  120,
  68,
  'Global Outreach International is a missions organization that assists, strengthens, and equips missionaries who are called to serve around the world. We provide support, training, and resources to help missionaries fulfill their calling to show and share God''s love across cultures.',
  50,
  25
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_missionaries_updated_at BEFORE UPDATE ON missionaries FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_home_page_updated_at BEFORE UPDATE ON home_page FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
