# TypeSpell

A typing tutor that turns weekly spelling words into engaging practice using AI-generated sentences.

## Tech Stack

- **Frontend**: Vite + React 18, React Router v6, TanStack Query
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **AI**: AWS Bedrock + LangChain (via Supabase Edge Function)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Core Features

- **Simple Setup**: Parents enter 5-10 spelling words and select kid interests
- **AI-Generated Sentences**: Each spelling word gets a custom sentence based on interests
- **Real-Time Feedback**: Live WPM and accuracy tracking during typing
- **Session Summary**: View stats after completing 10 sentences

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- AWS Bedrock access (for AI sentence generation)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/typespell.git
cd typespell
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Add your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up Supabase:
```bash
# Initialize Supabase locally (optional for development)
npx supabase init

# Run migrations
npx supabase db push
```

5. Deploy Edge Function:
```bash
npx supabase functions deploy generate-sentence
```

Set Edge Function secrets:
```bash
npx supabase secrets set AWS_ACCESS_KEY_ID=your_key
npx supabase secrets set AWS_SECRET_ACCESS_KEY=your_secret
npx supabase secrets set AWS_REGION=us-east-1
```

6. Run development server:
```bash
npm run dev
```

## Project Structure

```
typespell/
├── src/
│   ├── routes/              # Page components
│   │   ├── Home.jsx         # Spelling word entry
│   │   ├── Practice.jsx     # Typing practice
│   │   └── Summary.jsx      # Session results
│   ├── components/          # Reusable components
│   ├── hooks/               # TanStack Query hooks
│   ├── lib/                 # Supabase client
│   └── App.jsx              # Router setup
├── supabase/
│   └── functions/           # Edge Functions
│       └── generate-sentence/
└── public/
```

## Database Schema

```sql
-- spelling_lists
id: uuid (primary key)
words: text[] (array of spelling words)
interests: text[] (array of selected interests)
created_at: timestamp

-- practice_sessions
id: uuid (primary key)
spelling_list_id: uuid (foreign key)
total_words_typed: int
avg_wpm: decimal
accuracy: decimal
created_at: timestamp
```

## Deployment

Deploy to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## MVP Scope

This is an MVP focused on core functionality:
- ✅ Spelling word input and interest selection
- ✅ AI-generated practice sentences
- ✅ Real-time typing metrics (WPM, accuracy)
- ✅ Session summary

**Not included in MVP:**
- ❌ User authentication
- ❌ Historical progress tracking
- ❌ Multiple user profiles
- ❌ Gamification/rewards

## License

MIT
