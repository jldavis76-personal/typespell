-- Create spelling_lists table
CREATE TABLE IF NOT EXISTS spelling_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  words TEXT[] NOT NULL,
  interests TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create practice_sessions table
CREATE TABLE IF NOT EXISTS practice_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  spelling_list_id UUID NOT NULL REFERENCES spelling_lists(id) ON DELETE CASCADE,
  total_words_typed INTEGER NOT NULL,
  avg_wpm DECIMAL(5, 2) NOT NULL,
  accuracy DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_practice_sessions_spelling_list_id
  ON practice_sessions(spelling_list_id);

CREATE INDEX IF NOT EXISTS idx_spelling_lists_created_at
  ON spelling_lists(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_practice_sessions_created_at
  ON practice_sessions(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE spelling_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE practice_sessions ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a single-family app without auth)
-- In production, you might want to add more restrictive policies
CREATE POLICY "Allow public read access to spelling_lists"
  ON spelling_lists FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to spelling_lists"
  ON spelling_lists FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public read access to practice_sessions"
  ON practice_sessions FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to practice_sessions"
  ON practice_sessions FOR INSERT
  WITH CHECK (true);
