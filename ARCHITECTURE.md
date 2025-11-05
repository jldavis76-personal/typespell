# TypeSpell Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         TypeSpell MVP                            │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Frontend   │────────▶│   Supabase   │────────▶│ AWS Bedrock  │
│  (Vercel)    │◀────────│  (Backend)   │◀────────│   (Claude)   │
└──────────────┘         └──────────────┘         └──────────────┘
```

## Technology Stack

### Frontend (Vercel)
- **Framework**: Vite + React 18
- **Routing**: React Router v6
- **State/Data**: TanStack Query (React Query)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

### Backend (Supabase)
- **Database**: PostgreSQL
- **Edge Functions**: Deno runtime
- **Real-time**: Not used in MVP
- **Storage**: Not used in MVP

### AI (AWS Bedrock)
- **Model**: Claude 3 Haiku
- **Integration**: LangChain (optional)
- **Purpose**: Generate age-appropriate sentences

## Data Flow

### 1. Setup Flow (Home Page)

```
User enters words + selects interests
              ↓
    React state management
              ↓
   Click "Start Practice"
              ↓
 TanStack Query mutation
              ↓
  Supabase: INSERT into spelling_lists
              ↓
    Navigate to /practice
```

### 2. Practice Flow

```
Load Practice page
        ↓
Pick random word + interest
        ↓
Call Supabase Edge Function
        ↓
Edge Function → AWS Bedrock
        ↓
Bedrock generates sentence
        ↓
Display sentence to user
        ↓
User types sentence
        ↓
Real-time WPM/accuracy calculation
        ↓
Click "Next" (repeat 10 times)
        ↓
Navigate to /summary
```

### 3. Summary Flow

```
Receive session stats from Practice
        ↓
Display stats to user
        ↓
TanStack Query mutation
        ↓
Supabase: INSERT into practice_sessions
        ↓
User can start new practice
```

## Component Architecture

### Page Components (Routes)

```
App.jsx
├── Home.jsx (/)
│   ├── WordInput.jsx
│   └── InterestCheckbox.jsx
├── Practice.jsx (/practice)
│   └── TypingArea.jsx
└── Summary.jsx (/summary)
```

### Data Flow Components

```
useGenerateSentence (hook)
        ↓
Supabase Edge Function
        ↓
AWS Bedrock API
```

## Database Schema

### Table: spelling_lists

```sql
id          | uuid      | Primary Key
words       | text[]    | Array of spelling words
interests   | text[]    | Array of selected interests
created_at  | timestamp | Auto-generated
```

### Table: practice_sessions

```sql
id                  | uuid      | Primary Key
spelling_list_id    | uuid      | Foreign Key → spelling_lists
total_words_typed   | integer   | Total words in session
avg_wpm            | decimal   | Average words per minute
accuracy           | decimal   | Average accuracy percentage
created_at         | timestamp | Auto-generated
```

## API Endpoints

### Supabase REST API (Auto-generated)

```
POST   /rest/v1/spelling_lists
GET    /rest/v1/spelling_lists?id=eq.{id}
POST   /rest/v1/practice_sessions
GET    /rest/v1/practice_sessions?spelling_list_id=eq.{id}
```

### Supabase Edge Function

```
POST   /functions/v1/generate-sentence
Body:  { spellingWord: string, interest: string }
Returns: { sentence: string }
```

## State Management

### TanStack Query Keys

```javascript
// Mutation for creating spelling list
useMutation(['create-spelling-list'])

// Mutation for generating sentence
useMutation(['generate-sentence'])

// Mutation for saving session
useMutation(['save-practice-session'])
```

### React Router State

```javascript
// Passed via navigate() state
{
  spellingListId: uuid,
  words: string[],
  interests: string[],
  totalWords: number,
  avgWpm: number,
  avgAccuracy: number
}
```

## Real-time Calculations

### WPM (Words Per Minute)

```javascript
wordsTyped = typedText.split(/\s+/).length
timeElapsedMinutes = (now - startTime) / 1000 / 60
wpm = Math.round(wordsTyped / timeElapsedMinutes)
```

### Accuracy

```javascript
correctChars = 0
for (i = 0; i < typedText.length; i++) {
  if (typedText[i] === targetSentence[i]) {
    correctChars++
  }
}
accuracy = (correctChars / typedText.length) * 100
```

## Security Model

### Supabase Row Level Security (RLS)

```sql
-- Public read/write for MVP (single family device)
-- No authentication required

CREATE POLICY "Allow public access"
ON spelling_lists
FOR ALL
USING (true);

CREATE POLICY "Allow public access"
ON practice_sessions
FOR ALL
USING (true);
```

### Environment Variables

```bash
# Frontend (exposed to browser)
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxx (safe to expose)

# Backend (Edge Function secrets)
AWS_ACCESS_KEY_ID=xxx (server-side only)
AWS_SECRET_ACCESS_KEY=xxx (server-side only)
AWS_REGION=us-east-1
```

## Performance Optimizations

### Frontend
- React Router lazy loading (future enhancement)
- TanStack Query caching (5-minute stale time)
- Minimal re-renders (React.memo where needed)

### Backend
- Edge Functions (low latency, runs close to user)
- Supabase connection pooling (automatic)
- PostgreSQL indexes on foreign keys

### AI
- Claude 3 Haiku (fastest, cheapest model)
- Max 100 tokens (keeps responses short)
- No streaming (simpler implementation)

## Deployment Architecture

```
Developer
    ↓
  GitHub
    ↓
  Vercel (auto-deploy on push)
    ↓
Production (https://typespell.vercel.app)
```

### Supabase Edge Function Deployment

```
Developer
    ↓
Supabase CLI
    ↓
Supabase Cloud (manual deploy)
```

## Monitoring & Logs

### Vercel
- Build logs
- Runtime logs
- Analytics (optional)

### Supabase
- Database logs
- Edge Function logs
- API logs

### AWS Bedrock
- CloudWatch logs
- Usage metrics
- Cost monitoring

## Cost Estimate (Monthly)

### Free Tier Usage (Expected for Family Use)
- **Vercel**: Free (hobby tier)
- **Supabase**: Free (up to 500MB database, 2GB bandwidth)
- **AWS Bedrock**: ~$0.01 per session (Claude 3 Haiku)

**Estimated Monthly Cost**: $0-5 for typical family usage

## Scalability Considerations

### Current MVP (Single Family)
- No authentication needed
- No user management
- Simple RLS policies
- Single device assumption

### Future Scaling (Multi-Family)
- Add Supabase Auth
- User-specific RLS policies
- Multi-tenant data model
- Rate limiting on Edge Functions

## Future Enhancements (Not in MVP)

- [ ] User authentication
- [ ] Historical progress tracking
- [ ] Multiple user profiles
- [ ] Gamification
- [ ] Audio pronunciation
- [ ] Difficulty levels
- [ ] Custom themes
- [ ] Parent dashboard

---

## Key Design Decisions

### Why Vite?
- Fast dev server
- Modern build tool
- Great React support

### Why TanStack Query?
- Simplifies data fetching
- Built-in caching
- Mutation handling

### Why Supabase?
- Free tier is generous
- Built-in database + API
- Edge Functions for custom logic
- No backend code needed

### Why AWS Bedrock?
- Claude 3 Haiku is fast and cheap
- High-quality, age-appropriate content
- Serverless (pay per use)

### Why Vercel?
- Free for hobby projects
- Auto-deploy from GitHub
- Great Vite support
- Edge network (fast globally)

## Questions?

See [SETUP.md](./SETUP.md) for implementation details.
