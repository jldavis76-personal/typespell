# TypeSpell Quick Start

Get TypeSpell running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- GitHub account
- Supabase account (free tier works!)
- AWS account with Bedrock access

## Quick Setup

### 1. GitHub (2 minutes)

```bash
# On GitHub: Create new repo called 'typespell'
# Then run locally:
git remote add origin https://github.com/YOUR_USERNAME/typespell.git
git push -u origin main
```

### 2. Supabase (2 minutes)

1. Create project at [supabase.com](https://supabase.com)
2. Copy `.env.example` to `.env`
3. Add your Supabase URL and anon key to `.env`
4. Run migration:
   ```bash
   # Option A: Copy SQL from supabase/migrations/20241104000000_initial_schema.sql
   # and paste into Supabase SQL Editor

   # Option B: Use CLI
   npx supabase link --project-ref YOUR_PROJECT_REF
   npx supabase db push
   ```

### 3. Edge Function (1 minute)

```bash
# Set AWS credentials
npx supabase secrets set AWS_ACCESS_KEY_ID=your_key
npx supabase secrets set AWS_SECRET_ACCESS_KEY=your_secret
npx supabase secrets set AWS_REGION=us-east-1

# Deploy
npx supabase functions deploy generate-sentence
```

### 4. Test Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

### 5. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repo
3. Add environment variables (same as `.env`)
4. Deploy!

## Done! 🎉

Your app is live. Now test it with real spelling words!

## Need Help?

See [SETUP.md](./SETUP.md) for detailed instructions.
