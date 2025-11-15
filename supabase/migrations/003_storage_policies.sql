-- Storage Bucket Policies for menu-images
-- These policies allow authenticated users to upload and manage files

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Authenticated users can upload menu images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can read their menu images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update their menu images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete their menu images" ON storage.objects;
DROP POLICY IF EXISTS "Public can read menu images" ON storage.objects;

-- Policy: Allow authenticated users to upload files to menu-images bucket
CREATE POLICY "Authenticated users can upload menu images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'menu-images');

-- Policy: Allow authenticated users to read files from menu-images bucket
CREATE POLICY "Authenticated users can read menu images"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'menu-images');

-- Policy: Allow authenticated users to update files in menu-images bucket
CREATE POLICY "Authenticated users can update menu images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'menu-images');

-- Policy: Allow authenticated users to delete files from menu-images bucket
CREATE POLICY "Authenticated users can delete menu images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'menu-images');

-- Policy: Allow public to read files (for public menu viewing)
CREATE POLICY "Public can read menu images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'menu-images');
