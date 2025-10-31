# PathWise Setup Guide

## Step-by-Step Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to https://supabase.com and create a free account
2. Create a new project
3. Wait for the database to be provisioned (2-3 minutes)

#### Get Your Supabase Credentials

1. Go to Project Settings > API
2. Copy the **Project URL** (VITE_SUPABASE_URL)
3. Copy the **anon/public key** (VITE_SUPABASE_ANON_KEY)

#### Set Up Database Tables

1. Go to SQL Editor in your Supabase dashboard
2. Click "New Query"
3. Copy and paste the SQL from the README.md file (database setup section)
4. Click "Run" to execute

### 3. Set Up Hugging Face API

1. Go to https://huggingface.co and create a free account
2. Go to Settings > Access Tokens
3. Click "New token"
4. Give it a name (e.g., "pathwise-app")
5. Select "Read" access
6. Copy the token (VITE_HUGGINGFACE_API_KEY)

### 4. Configure Environment Variables

1. Copy `.env.example` to `.env`:
```bash
copy .env.example .env
```

2. Edit `.env` and add your credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_HUGGINGFACE_API_KEY=your-hf-token-here
```

### 5. Run the Development Server

```bash
npm run dev
```

The app will open at http://localhost:3000

### 6. Test the Application

1. Click "Sign Up" and create an account
2. Check your email for verification (if required)
3. Sign in with your credentials
4. Click "Generate" or "+ New Roadmap"
5. Enter a learning goal (e.g., "Learn React")
6. Wait for the AI to generate your roadmap
7. View and track your progress!

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo-url
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to https://vercel.com
2. Click "Import Project"
3. Select your GitHub repository
4. Add environment variables:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
   - VITE_HUGGINGFACE_API_KEY
5. Click "Deploy"

Your app will be live in minutes!

## Troubleshooting

### Issue: "Failed to generate roadmap"
- Check your Hugging Face API key is valid
- Ensure you have internet connection
- The free tier has rate limits - wait a minute and try again

### Issue: "Error loading roadmaps"
- Verify Supabase credentials in .env
- Check that database tables are created
- Ensure Row Level Security policies are set up

### Issue: Can't sign up/login
- Check Supabase Auth is enabled
- Verify email confirmation settings in Supabase
- Check browser console for errors

### Issue: Progress not saving
- Verify progress table exists in Supabase
- Check RLS policies are correctly set
- Ensure you're logged in

## Next Steps

- Customize the UI colors in `tailwind.config.js`
- Add more AI models or improve prompts
- Implement gamification features
- Add export to PDF functionality
- Create shareable roadmap links

## Support

For issues, check:
- Browser console for errors
- Supabase logs in dashboard
- Network tab for API failures

Happy learning! 🚀
