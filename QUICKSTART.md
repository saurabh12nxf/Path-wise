# PathWise - Quick Start (5 Minutes)

## Prerequisites
- Node.js 18+ installed
- A code editor (VS Code recommended)

## Fast Setup

### 1. Install (1 min)
```bash
npm install
```

### 2. Get Free API Keys (2 min)

**Supabase** (Database + Auth):
- Visit: https://supabase.com/dashboard
- Click "New project"
- Copy URL and anon key from Settings > API

**Hugging Face** (AI):
- Visit: https://huggingface.co/settings/tokens
- Click "New token" > Read access
- Copy token

### 3. Configure (1 min)
```bash
copy .env.example .env
```

Edit `.env` with your keys:
```env
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
VITE_HUGGINGFACE_API_KEY=your_token_here
```

### 4. Setup Database (1 min)
In Supabase dashboard > SQL Editor, run:

```sql
CREATE TABLE roadmaps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  goal TEXT NOT NULL,
  roadmap_json JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  roadmap_id UUID REFERENCES roadmaps(id) ON DELETE CASCADE,
  step_id INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(roadmap_id, step_id)
);

ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their roadmaps" ON roadmaps
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their progress" ON progress
  FOR ALL USING (EXISTS (
    SELECT 1 FROM roadmaps WHERE roadmaps.id = progress.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));
```

### 5. Run! (30 sec)
```bash
npm run dev
```

Open http://localhost:3000 🎉

## First Use
1. Sign up with email/password
2. Click "Generate" 
3. Enter: "Learn React"
4. Watch AI create your roadmap!

## Deploy (Optional)
```bash
git init
git add .
git commit -m "Initial commit"
# Push to GitHub, then import to Vercel
```

That's it! You're ready to build your learning paths.
