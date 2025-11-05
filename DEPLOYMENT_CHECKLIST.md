# Deployment Checklist

Use this checklist to ensure everything is set up correctly before going live.

## Pre-Deployment

### Local Development
- [ ] `npm install` runs without errors
- [ ] `npm run dev` starts development server
- [ ] Can navigate to all three routes (/, /practice, /summary)
- [ ] `.env` file created with Supabase credentials

### GitHub Repository
- [ ] Repository created on GitHub
- [ ] Local repo connected to GitHub remote
- [ ] Code pushed to GitHub (`git push -u origin main`)
- [ ] README.md displays correctly on GitHub

### Supabase Setup
- [ ] Supabase project created
- [ ] Database migration run successfully
- [ ] Tables visible in Supabase dashboard:
  - [ ] `spelling_lists` table exists
  - [ ] `practice_sessions` table exists
- [ ] Row Level Security (RLS) policies enabled
- [ ] Supabase URL and anon key added to `.env`

### Edge Function
- [ ] AWS Bedrock access configured
- [ ] Claude 3 Haiku model enabled in AWS Bedrock
- [ ] AWS credentials set as Supabase secrets:
  - [ ] `AWS_ACCESS_KEY_ID`
  - [ ] `AWS_SECRET_ACCESS_KEY`
  - [ ] `AWS_REGION`
- [ ] Edge function deployed: `npx supabase functions deploy generate-sentence`
- [ ] Edge function tested (optional):
  ```bash
  curl -X POST https://YOUR_PROJECT.supabase.co/functions/v1/generate-sentence \
    -H "Authorization: Bearer YOUR_ANON_KEY" \
    -H "Content-Type: application/json" \
    -d '{"spellingWord":"happy","interest":"soccer"}'
  ```

## Vercel Deployment

### Initial Setup
- [ ] Vercel account created
- [ ] GitHub repository connected to Vercel
- [ ] Project imported in Vercel dashboard

### Configuration
- [ ] Framework preset: **Vite**
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] Node.js version: 18.x or higher

### Environment Variables
- [ ] `VITE_SUPABASE_URL` set in Vercel
- [ ] `VITE_SUPABASE_ANON_KEY` set in Vercel
- [ ] Environment variables available for all environments (Production, Preview, Development)

### Build & Deploy
- [ ] First deployment successful
- [ ] No build errors in Vercel logs
- [ ] Production URL accessible

## Post-Deployment Testing

### Smoke Tests
- [ ] Production site loads without errors
- [ ] Home page displays correctly
- [ ] Can add spelling words (test with 5 words)
- [ ] Can select interests (test with at least 1)
- [ ] "Start Practice" button works
- [ ] Practice page loads
- [ ] Sentence generation works (AI generates sentence)
- [ ] Typing interface works
- [ ] WPM and accuracy update in real-time
- [ ] "Next Sentence" button works
- [ ] Can complete all 10 sentences
- [ ] Summary page displays with correct stats
- [ ] "Practice More Words" returns to home

### Database Verification
- [ ] Check Supabase dashboard for new `spelling_lists` entry
- [ ] Check Supabase dashboard for new `practice_sessions` entry
- [ ] Verify data is correctly stored

### Error Scenarios
- [ ] Test with 0 words (should show error)
- [ ] Test with 4 words (should show error - need at least 5)
- [ ] Test with no interests selected (should show error)
- [ ] Check browser console for errors
- [ ] Check Vercel function logs for errors
- [ ] Check Supabase Edge Function logs

## Performance Check

- [ ] Home page loads in < 2 seconds
- [ ] Sentence generation completes in < 5 seconds
- [ ] Typing is responsive with no lag
- [ ] Navigation between pages is instant
- [ ] Mobile responsive (test on phone/tablet)

## Security Review

- [ ] `.env` file is in `.gitignore`
- [ ] No secrets committed to GitHub
- [ ] Supabase RLS policies are enabled
- [ ] AWS credentials are stored as secrets (not in code)
- [ ] Vercel environment variables are secure

## User Testing

- [ ] Test with real spelling words from your kids' homework
- [ ] Test on devices your kids will use (tablet/laptop)
- [ ] Verify sentences are age-appropriate
- [ ] Check that interests generate relevant sentences
- [ ] Confirm WPM calculation makes sense
- [ ] Verify accuracy percentage is correct

## Optional Enhancements

- [ ] Custom domain configured (optional)
- [ ] Analytics added (Vercel Analytics, Google Analytics, etc.)
- [ ] Error tracking (Sentry, LogRocket, etc.)
- [ ] Monitor AWS Bedrock costs
- [ ] Monitor Supabase usage

## Launch Day

- [ ] Share URL with family
- [ ] Test with your 5 and 8-year-old
- [ ] Gather feedback
- [ ] Note any issues or feature requests
- [ ] Celebrate! 🎉

## Maintenance

- [ ] Check Supabase usage weekly
- [ ] Check AWS Bedrock costs weekly
- [ ] Review Vercel analytics
- [ ] Monitor error logs
- [ ] Update spelling words as needed

---

## Troubleshooting

If any checklist item fails, see [SETUP.md](./SETUP.md) for detailed troubleshooting steps.

## Quick Commands

```bash
# Local development
npm run dev

# Build locally
npm run build

# Deploy Edge Function
npx supabase functions deploy generate-sentence

# Deploy to Vercel (via CLI)
vercel --prod

# View Supabase logs
npx supabase functions logs generate-sentence

# Push database changes
npx supabase db push
```

Good luck! Remember: ship fast, learn from your kids, iterate! 🚀
