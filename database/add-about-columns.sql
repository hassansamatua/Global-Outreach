-- Add missing columns for About page content
-- Run this in Supabase SQL Editor

-- Add new columns to home_page table
ALTER TABLE home_page 
ADD COLUMN IF NOT EXISTS countries_reached INTEGER DEFAULT 50,
ADD COLUMN IF NOT EXISTS years_of_service INTEGER DEFAULT 25;

-- Update existing record with default values
UPDATE home_page 
SET countries_reached = 50, years_of_service = 25 
WHERE countries_reached IS NULL OR years_of_service IS NULL;

-- Verify the changes
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'home_page' 
AND table_schema = 'public'
ORDER BY ordinal_position;
