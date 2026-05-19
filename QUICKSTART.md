# Chris Aaron Art - Quick Start Guide

Your project is ready! Here's how to get started:

## ✅ What's Been Set Up

✓ Next.js 14 project with TypeScript and Tailwind CSS
✓ Supabase client setup (Auth, Database, Storage)
✓ Stripe integration ready
✓ Authentication system (login/signup pages)
✓ Commission management structure
✓ Admin dashboard template
✓ Type-safe API functions

## 🚀 Next Steps

### 1. Create Supabase Account
- Go to [supabase.com](https://supabase.com)
- Create a new project
- Copy your `Project URL` and `Anon Key`

### 2. Create Supabase Database Schema

In Supabase console, run this SQL to create tables:

```sql
-- Create users table (extends auth.users)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('admin', 'artist', 'customer')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create commissions table
CREATE TABLE commissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES users(id) ON DELETE CASCADE,
  artist_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  tier TEXT CHECK (tier IN ('sketch', 'illustration', 'painting', 'animation')),
  status TEXT DEFAULT 'inquiry' CHECK (status IN (
    'inquiry', 'quoted', 'deposit_pending', 'in_progress', 
    'revision', 'final_pending', 'completed', 'cancelled'
  )),
  budget DECIMAL(10,2),
  deposit_amount DECIMAL(10,2),
  deposit_paid BOOLEAN DEFAULT false,
  due_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create quotes table
CREATE TABLE quotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  commission_id UUID REFERENCES commissions(id) ON DELETE CASCADE,
  artist_id UUID REFERENCES users(id),
  amount DECIMAL(10,2) NOT NULL,
  description TEXT,
  delivery_days INTEGER,
  valid_until DATE,
  accepted BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create payments table
CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  commission_id UUID REFERENCES commissions(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  type TEXT CHECK (type IN ('deposit', 'final')),
  stripe_payment_id TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create revisions table
CREATE TABLE revisions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  commission_id UUID REFERENCES commissions(id) ON DELETE CASCADE,
  content TEXT,
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE revisions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (example: users can see their own data)
CREATE POLICY "Users can see own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);
```

### 3. Create Stripe Account
- Go to [stripe.com](https://stripe.com)
- Create a developer account
- Get your **Publishable Key** and **Secret Key**

### 4. Set Up Environment Variables

Create `.env.local` in project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Stripe
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=your_stripe_publishable_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
cd ~/chris-aaron-art
npm install  # if needed
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
app/
├── auth/              # Login & signup pages
├── commissions/       # Commission dashboard
├── admin/             # Admin metrics
├── components/        # Reusable components
├── layout.tsx         # App layout
└── page.tsx           # Homepage

lib/
├── api/              # Supabase queries
├── auth/             # Auth context & hooks
├── db/               # Database client
└── types/            # TypeScript types
```

## 🎯 What to Build Next

1. **Commission Creation Flow**
   - Form to submit new commissions
   - File uploads for references
   - Send to artist email

2. **Payment Integration**
   - Stripe checkout for deposits
   - Webhook to update commission status
   - Payment receipt emails

3. **Revision Management**
   - Upload revised artwork
   - Client feedback/comments
   - Version history

4. **Admin Analytics**
   - Revenue by tier
   - Average turnaround time
   - Client satisfaction

5. **WhatsApp Integration** (Future)
   - Send status updates via WhatsApp
   - Receive inquiries from WhatsApp

## 🔗 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 💡 Tips

- Use `npm run build` to check for TypeScript errors
- Use `npm run lint` to check code quality
- Create `.env.local.example` for team sharing (without secrets)
- Test auth flows with test accounts before deployment

## 🚢 Deployment

When ready:

```bash
# Deploy to Vercel
vercel deploy

# Set environment variables in Vercel dashboard
# Link to your Supabase project
```

---

Good luck with Chris Aaron Art! 🎨
