# TypeSpell Setup Guide

This guide will walk you through setting up TypeSpell on GitHub and deploying it to production.

## Step 1: Create GitHub Repository

1. **Go to GitHub** and sign in to your account

2. **Create a new repository:**
   - Click the "+" icon in the top right → "New repository"
   - Repository name: `typespell`
   - Description: "A typing tutor that turns weekly spelling words into engaging practice using AI-generated sentences"
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (already created locally)
   - Click "Create repository"

3. **Connect your local repository to GitHub:**
   ```bash
   # Add the remote (replace YOUR_USERNAME with your GitHub username)
   git remote add origin https://github.com/YOUR_USERNAME/typespell.git

   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

## Step 2: Set Up Supabase

1. **Create a Supabase project:**
   - Go to [https://supabase.com](https://supabase.com)
   - Sign in or create an account
   - Click "New Project"
   - Choose an organization
   - Enter project details:
     - Name: `typespell`
     - Database Password: (generate a strong password and save it)
     - Region: Choose closest to your location
   - Click "Create new project"

2. **Run database migrations:**

   Once your project is ready, you have two options:

   **Option A: Using the Supabase CLI (Recommended)**
   ```bash
   # Install Supabase CLI (if not already installed)
   npm install -g supabase

   # Link to your project
   npx supabase link --project-ref your-project-ref

   # Push migrations
   npx supabase db push
   ```

   **Option B: Manual SQL execution**
   - Go to your Supabase project dashboard
   - Click "SQL Editor" in the left sidebar
   - Copy the contents of `supabase/migrations/20241104000000_initial_schema.sql`
   - Paste into the SQL editor and click "Run"

3. **Get your Supabase credentials:**
   - In your Supabase project dashboard
   - Go to "Settings" → "API"
   - Copy the following:
     - **Project URL** (looks like: `https://xxxxx.supabase.co`)
     - **anon public** key (under "Project API keys")

4. **Create environment variables:**
   ```bash
   # Copy the example file
   cp .env.example .env

   # Edit .env and add your credentials
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## Step 3: Deploy Supabase Edge Function

1. **Authenticate Supabase CLI:**
   ```bash
   npx supabase login
   ```

2. **Link your project:**
   ```bash
   npx supabase link --project-ref your-project-ref
   ```

   Find your project ref in the Supabase dashboard URL:
   `https://supabase.com/dashboard/project/[PROJECT_REF]`

3. **Set up AWS Bedrock credentials:**

   You'll need AWS credentials with Bedrock access. If you don't have these yet:
   - Go to AWS Console → IAM
   - Create a new user with programmatic access
   - Attach the `AmazonBedrockFullAccess` policy
   - Save the Access Key ID and Secret Access Key

4. **Set Edge Function secrets:**
   ```bash
   npx supabase secrets set AWS_ACCESS_KEY_ID=your_aws_access_key
   npx supabase secrets set AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   npx supabase secrets set AWS_REGION=us-east-1
   ```

5. **Deploy the Edge Function:**
   ```bash
   npx supabase functions deploy generate-sentence
   ```

## Step 4: Deploy to Vercel

1. **Install Vercel CLI (optional):**
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard (Recommended for first time):**
   - Go to [https://vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New..." → "Project"
   - Import your `typespell` repository
   - Configure project:
     - **Framework Preset**: Vite
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Add environment variables:
     - `VITE_SUPABASE_URL`: Your Supabase project URL
     - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
   - Click "Deploy"

3. **Or deploy via CLI:**
   ```bash
   vercel
   ```

   Follow the prompts and add environment variables when asked.

## Step 5: Test Your Deployment

1. **Visit your Vercel URL** (e.g., `https://typespell.vercel.app`)

2. **Test the flow:**
   - Add 5-10 spelling words
   - Select at least one interest
   - Click "Start Practice"
   - Type the generated sentence
   - Complete 10 sentences
   - View the summary

## Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Test Supabase Edge Function locally
npx supabase functions serve generate-sentence
```

## Project Structure

```
typespell/
├── src/
│   ├── routes/              # Page components (Home, Practice, Summary)
│   ├── components/          # Reusable UI components
│   ├── hooks/               # TanStack Query hooks
│   ├── lib/                 # Supabase client
│   ├── App.jsx              # Router setup
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── supabase/
│   ├── functions/           # Edge Functions (AWS Bedrock integration)
│   ├── migrations/          # Database schema
│   └── config.toml          # Supabase config
├── public/                  # Static assets
├── .env                     # Environment variables (not in git)
├── .env.example             # Environment template
└── package.json
```

## Troubleshooting

### Edge Function Errors

**Problem**: "Error generating sentence"

**Solutions**:
1. Check AWS credentials are set correctly:
   ```bash
   npx supabase secrets list
   ```

2. Verify AWS Bedrock access in your region:
   - Claude models need to be enabled in AWS Console → Bedrock → Model access

3. Check Edge Function logs:
   - Go to Supabase Dashboard → Edge Functions → generate-sentence → Logs

### Database Connection Issues

**Problem**: "Missing Supabase environment variables"

**Solutions**:
1. Verify `.env` file exists and has correct values
2. Restart development server after adding env variables
3. For Vercel, check environment variables in project settings

### Build Errors

**Problem**: Build fails on Vercel

**Solutions**:
1. Check all environment variables are set in Vercel
2. Verify build command is `npm run build`
3. Check output directory is `dist`

## Next Steps

Once deployed, you can:

1. **Test with your kids** - This is the MVP, gather feedback!
2. **Monitor usage** - Check Supabase dashboard for session data
3. **Customize interests** - Edit `src/components/InterestCheckbox.jsx` to add more
4. **Adjust difficulty** - Modify the prompt in the Edge Function

## Support

- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)
- **Vercel Docs**: [https://vercel.com/docs](https://vercel.com/docs)
- **AWS Bedrock**: [https://docs.aws.amazon.com/bedrock/](https://docs.aws.amazon.com/bedrock/)

## Contributing

This is an MVP. Feel free to:
- Add more interests
- Customize the design
- Add new features (but keep it simple!)

Remember: The goal is to ship quickly and validate with real users (your kids!).
