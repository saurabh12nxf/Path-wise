# PathWise - AI-Powered Learning Path Generator

Generate personalized learning roadmaps with AI, track your progress, and achieve your goals.

## Features

- 🎯 AI-generated personalized learning roadmaps
- 📚 Step-by-step guidance with resources
- 📈 Progress tracking with visual indicators
- 🔐 Secure authentication with Supabase
- 💾 Save and manage multiple learning paths
- 📱 Fully responsive design

## Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Vercel Serverless Functions
- **Database & Auth**: Supabase (Postgres + Auth)
- **AI**: Hugging Face Inference API (Mistral-7B)
- **Deployment**: Vercel (free tier)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account (free tier)
- Hugging Face account (free tier)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd pathwise
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key
```

4. Set up Supabase database:

Run these SQL commands in your Supabase SQL Editor:

```sql
-- Create users table (handled by Supabase Auth)

-- Create roadmaps table
CREATE TABLE roadmaps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  goal TEXT NOT NULL,
  roadmap_json JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create progress table
CREATE TABLE progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  roadmap_id UUID REFERENCES roadmaps(id) ON DELETE CASCADE,
  step_id INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(roadmap_id, step_id)
);

-- Enable Row Level Security
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

-- Create policies for roadmaps
CREATE POLICY "Users can view their own roadmaps"
  ON roadmaps FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own roadmaps"
  ON roadmaps FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own roadmaps"
  ON roadmaps FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own roadmaps"
  ON roadmaps FOR DELETE
  USING (auth.uid() = user_id);

-- Create policies for progress
CREATE POLICY "Users can view progress for their roadmaps"
  ON progress FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = progress.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert progress for their roadmaps"
  ON progress FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = progress.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

CREATE POLICY "Users can update progress for their roadmaps"
  ON progress FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = progress.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));
```

5. Get your Hugging Face API key:
   - Go to https://huggingface.co/settings/tokens
   - Create a new token with read access
   - Copy the token to your `.env` file

6. Run the development server:
```bash
npm run dev
```

7. Open http://localhost:3000 in your browser

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Project Structure

```
pathwise/
├── src/
│   ├── api/              # API functions
│   │   ├── generateRoadmap.js
│   │   ├── saveRoadmap.js
│   │   └── updateProgress.js
│   ├── components/       # React components
│   │   ├── Navbar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── RoadmapCard.jsx
│   ├── hooks/           # Custom hooks
│   │   └── useAuth.jsx
│   ├── lib/             # Utilities
│   │   └── supabase.js
│   ├── pages/           # Page components
│   │   ├── Dashboard.jsx
│   │   ├── GenerateRoadmap.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── RoadmapView.jsx
│   │   └── Signup.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Usage

1. **Sign Up**: Create an account with email/password
2. **Generate Roadmap**: Enter your learning goal
3. **View Roadmap**: See AI-generated learning steps
4. **Track Progress**: Check off completed steps
5. **Dashboard**: View all your learning paths

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning and building!

## Support

For issues and questions, please open an issue on GitHub.
