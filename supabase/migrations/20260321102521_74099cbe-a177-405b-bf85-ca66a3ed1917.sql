
-- Add striked_price column to products table
ALTER TABLE public.products ADD COLUMN striked_price numeric DEFAULT 0;

-- Add striked_price column to programs table
ALTER TABLE public.programs ADD COLUMN striked_price numeric DEFAULT 0;
