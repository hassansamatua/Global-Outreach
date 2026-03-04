-- Seed data for Global Outreach database

-- Insert sample missionaries
INSERT INTO missionaries (name, bio, photo_url, country, ministry_focus, prayer_requests, support_goal, current_support) VALUES
('John Smith', 'John has been serving in Kenya for 5 years, focusing on church planting and community development. He works with local leaders to establish sustainable ministries that reach remote villages.', '/images/missionaries/john-smith.jpg', 'Kenya', 'Church Planting', ARRAY['Health for family', 'Wisdom in language learning', 'Financial support for new church building'], 5000.00, 3200.00),
('Sarah Johnson', 'Sarah is a medical missionary serving in the Philippines, providing healthcare to underserved communities and training local healthcare workers. She has a passion for combining medical care with spiritual ministry.', '/images/missionaries/sarah-johnson.jpg', 'Philippines', 'Medical Missions', ARRAY['Medical supplies', 'Safety in travel to remote areas', 'Strength for long days'], 8000.00, 6500.00),
('Michael Chen', 'Michael teaches at a seminary in Brazil, training future pastors and church leaders. He is passionate about theological education and helping Brazilians develop sound biblical foundations for ministry.', '/images/missionaries/michael-chen.jpg', 'Brazil', 'Theological Education', ARRAY['Students to grasp complex concepts', 'Cultural adaptation', 'Family adjustment'], 6000.00, 4800.00),
('Emily Rodriguez', 'Emily works with children at risk in Thailand, running after-school programs and providing education support. She has established several centers that serve hundreds of children each week.', '/images/missionaries/emily-rodriguez.jpg', 'Thailand', 'Children Ministry', ARRAY['Volunteers for programs', 'Funding for school supplies', 'Emotional resilience'], 4500.00, 3900.00),
('David Kim', 'David is a technology missionary using digital tools to spread the gospel in restricted access countries. He develops apps and online content that can safely reach people who cannot attend traditional churches.', '/images/missionaries/david-kim.jpg', 'South Korea', 'Digital Ministry', ARRAY['Security and safety', 'Creative content ideas', 'Technical resources'], 7000.00, 5500.00);

-- Insert sample projects
INSERT INTO projects (title, description, image_url, country, category, funding_goal, current_funding, missionary_id) VALUES
('Clean Water Initiative', 'Providing clean water access to rural villages through well drilling and water purification systems. This project will serve 10 villages and impact over 5,000 people with clean drinking water for the first time.', '/images/projects/clean-water.jpg', 'Kenya', 'Community Development', 25000.00, 18500.00, (SELECT id FROM missionaries WHERE name = 'John Smith')),
('Medical Clinic Construction', 'Building a permanent medical clinic in a remote area to provide ongoing healthcare services. The clinic will serve as a base for medical missions and training local healthcare workers.', '/images/projects/medical-clinic.jpg', 'Philippines', 'Healthcare', 35000.00, 28000.00, (SELECT id FROM missionaries WHERE name = 'Sarah Johnson')),
('Seminary Library Project', 'Establishing a comprehensive theological library for the seminary to provide resources for students and pastors. This includes books, digital resources, and study spaces.', '/images/projects/seminary-library.jpg', 'Brazil', 'Education', 15000.00, 12000.00, (SELECT id FROM missionaries WHERE name = 'Michael Chen')),
('Children Education Center', 'Building a dedicated education center for after-school programs and tutoring. The center will include classrooms, a library, and recreational spaces for children.', '/images/projects/children-center.jpg', 'Thailand', 'Education', 20000.00, 16500.00, (SELECT id FROM missionaries WHERE name = 'Emily Rodriguez')),
('Digital Outreach Platform', 'Developing a secure mobile application for sharing gospel content and discipleship materials in restricted areas. The app will include Bible studies, testimonies, and connection tools.', '/images/projects/digital-platform.jpg', 'South Korea', 'Technology', 30000.00, 22000.00, (SELECT id FROM missionaries WHERE name = 'David Kim'));

-- Insert sample blog posts
INSERT INTO blog_posts (title, content, excerpt, author, image_url, published) VALUES
('5 Ways to Support Missionaries This Month', 'Supporting missionaries goes beyond financial giving. Here are five practical ways you can make a difference in the lives of those serving around the world...', 'Discover practical ways to encourage and support missionaries beyond financial giving.', 'Global Outreach Team', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', true),
('Update from Kenya: New Church Planted', 'Exciting news from Kenya! John Smith reports the successful planting of a new church in a remote village. Over 50 people attended the dedication service...', 'Read about the latest developments in our church planting efforts in Kenya.', 'John Smith', 'https://images.unsplash.com/photo-1548484352-ea579e5233a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', true),
('Medical Mission Impact Report', 'Sarah Johnson shares the incredible impact of recent medical missions in the Philippines. Over 500 patients received care and 3 local healthcare workers completed training...', 'See how your support is making a tangible difference in healthcare access.', 'Sarah Johnson', 'https://images.unsplash.com/photo-1538108149793-8bb99d6d8afa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80', true);

-- Update home page with current stats
INSERT INTO home_page (hero_title, hero_subtitle, hero_image_url, stats_missionaries, stats_teams, stats_countries, about_text, about_description)
VALUES (
  'Sending Workers. Supporting the Harvest.',
  'Global Outreach International assists, strengthens, and equips those who are called.',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
  368,
  120,
  68,
  'Global Outreach International is a missions organization that assists, strengthens, and equips missionaries who are called to serve around the world. We provide support, training, and resources to help missionaries fulfill their calling to show and share God''s love across cultures.',
  'Currently, we have 5 missionaries serving in 5 countries, with 15 teams sent out this year.'
);
