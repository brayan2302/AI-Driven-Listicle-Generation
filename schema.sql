-- ============================================================
-- Listicle Admin Tool — Supabase Schema
-- ============================================================
-- Ejecuta este script en el SQL Editor de tu proyecto Supabase.
-- ============================================================

-- 1. Crear la tabla 'listicles'
CREATE TABLE IF NOT EXISTS listicles (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  "productName"  TEXT        NOT NULL,
  "productUrl"   TEXT        NOT NULL,
  status      TEXT        NOT NULL DEFAULT 'Pending'
                CHECK (status IN ('Pending', 'In-Progress', 'Completed', 'Failed')),
  url         TEXT        NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Índice para ordenar por fecha de creación (desc)
CREATE INDEX IF NOT EXISTS idx_listicles_created_at
  ON listicles ("createdAt" DESC);

-- 3. Habilitar Row Level Security (buena práctica)
ALTER TABLE listicles ENABLE ROW LEVEL SECURITY;

-- 4. Política pública (para desarrollo — ajustar en producción)
CREATE POLICY "Allow full access" ON listicles
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================================
-- Bucket de Storage: listicles-bucket
-- ============================================================
-- Esto se debe configurar desde el dashboard de Supabase:
--
-- 1. Ve a Storage > Create a new bucket
-- 2. Nombre: listicles-bucket
-- 3. Marcar como "Public bucket"
-- 4. Guardar
--
-- O ejecutar el siguiente SQL:
INSERT INTO storage.buckets (id, name, public)
VALUES ('listicles-bucket', 'listicles-bucket', true)
ON CONFLICT (id) DO NOTHING;

-- Política pública para el bucket (leer y escribir)
CREATE POLICY "Allow public read on listicles-bucket"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'listicles-bucket');

CREATE POLICY "Allow public insert on listicles-bucket"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'listicles-bucket');

CREATE POLICY "Allow public update on listicles-bucket"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'listicles-bucket');
