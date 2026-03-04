-- Create header_content table for navigation items and header content
CREATE TABLE IF NOT EXISTS header_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type TEXT NOT NULL CHECK (content_type IN ('nav_item', 'hero_title', 'hero_subtitle', 'hero_cta_text', 'hero_cta_link')),
  title TEXT NOT NULL,
  url TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create footer_content table for footer sections and links
CREATE TABLE IF NOT EXISTS footer_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type TEXT NOT NULL CHECK (content_type IN ('section', 'link', 'contact_info', 'social_link')),
  section_title TEXT,
  title TEXT NOT NULL,
  url TEXT,
  description TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE header_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE footer_content ENABLE ROW LEVEL SECURITY;

-- Create policies for header_content
CREATE POLICY "Public read access for header_content" ON header_content
  FOR SELECT USING (true);

CREATE POLICY "Authenticated full access for header_content" ON header_content
  FOR ALL USING (auth.role() = 'authenticated');

-- Create policies for footer_content
CREATE POLICY "Public read access for footer_content" ON footer_content
  FOR SELECT USING (true);

CREATE POLICY "Authenticated full access for footer_content" ON footer_content
  FOR ALL USING (auth.role() = 'authenticated');

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_header_content_updated_at BEFORE UPDATE ON header_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_footer_content_updated_at BEFORE UPDATE ON footer_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert initial header data
INSERT INTO header_content (content_type, title, url, sort_order) VALUES
('nav_item', 'Home', '/', 1),
('nav_item', 'About', '/about', 2),
('nav_item', 'Missionaries', '/missionaries', 3),
('nav_item', 'Projects', '/projects', 4),
('nav_item', 'Donate', '/donate', 5),
('hero_title', 'Global Outreach International', NULL, 1),
('hero_subtitle', 'Serving communities around the world through faith-driven outreach and sustainable development', NULL, 1),
('hero_cta_text', 'Get Involved', NULL, 1),
('hero_cta_link', '/get-involved', NULL, 1);

-- Insert initial footer data
INSERT INTO footer_content (content_type, section_title, title, url, sort_order) VALUES
('section', NULL, 'Quick Links', NULL, 1),
('link', 'Quick Links', 'Home', '/', 2),
('link', 'Quick Links', 'About Us', '/about', 3),
('link', 'Quick Links', 'Missionaries', '/missionaries', 4),
('link', 'Quick Links', 'Projects', '/projects', 5),
('link', 'Quick Links', 'Donate', '/donate', 6),
('section', NULL, 'Contact', NULL, 7),
('contact_info', 'Contact', 'Email', 'info@globaloutreach.org', 8),
('contact_info', 'Contact', 'Phone', '+1 (555) 123-4567', 9),
('contact_info', 'Contact', 'Address', '123 Mission Street, Outreach City, OC 12345', 10),
('section', NULL, 'Follow Us', NULL, 11),
('social_link', 'Follow Us', 'Facebook', 'https://facebook.com/globaloutreach', 12),
('social_link', 'Follow Us', 'Twitter', 'https://twitter.com/globaloutreach', 13),
('social_link', 'Follow Us', 'Instagram', 'https://instagram.com/globaloutreach', 14);
