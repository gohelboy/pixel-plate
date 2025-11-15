# Vercel Deployment Guide

## Quick Deployment Steps

### 1. Prerequisites

- ✅ Code pushed to GitHub (already done)
- ✅ Vercel account (sign up at vercel.com if needed)
- ✅ Supabase project set up
- ✅ Google AI API key

### 2. Deploy to Vercel

1. **Go to Vercel Dashboard:**

   - Visit [vercel.com/new](https://vercel.com/new)
   - Sign in with GitHub

2. **Import Repository:**

   - Click "Import Project"
   - Select `gohelboy/pixel-plate`
   - Click "Import"

3. **Configure Project:**

   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)
   - **Install Command:** `npm install` or `bun install`

4. **Add Environment Variables:**

   Click "Environment Variables" and add:

   | Variable                        | Value                         | Description                                 |
   | ------------------------------- | ----------------------------- | ------------------------------------------- |
   | `NEXT_PUBLIC_SUPABASE_URL`      | `https://xxxxx.supabase.co`   | Your Supabase project URL                   |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGc...`                  | Your Supabase anon/public key               |
   | `GOOGLE_AI_API_KEY`             | `AIza...`                     | Your Google AI API key                      |
   | `NEXT_PUBLIC_APP_URL`           | `https://your-app.vercel.app` | Your Vercel URL (update after first deploy) |

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)

### 3. Post-Deployment Setup

1. **Update App URL:**

   - After deployment, copy your Vercel URL (e.g., `pixel-plate.vercel.app`)
   - Go to Project Settings → Environment Variables
   - Update `NEXT_PUBLIC_APP_URL` with your actual URL
   - Redeploy (or push a new commit)

2. **Verify Deployment:**
   - Visit your Vercel URL
   - Test signup/login
   - Test menu upload
   - Test QR code generation

### 4. Environment Variables Details

#### Where to Get Values:

**Supabase:**

- Go to your Supabase project dashboard
- Settings → API
- Copy "Project URL" → `NEXT_PUBLIC_SUPABASE_URL`
- Copy "anon public" key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Google AI:**

- Go to [Google AI Studio](https://aistudio.google.com/)
- Get API Key → `GOOGLE_AI_API_KEY`

**Vercel URL:**

- After first deployment, copy from Vercel dashboard
- Format: `https://your-project-name.vercel.app`

### 5. Continuous Deployment

Vercel automatically deploys on every push to `main` branch:

- Push to GitHub → Vercel auto-deploys
- Preview deployments for pull requests
- Production deployments for main branch

### 6. Troubleshooting

**Build Fails:**

- Check environment variables are set correctly
- Verify all dependencies are in `package.json`
- Check build logs in Vercel dashboard

**API Errors:**

- Verify Supabase environment variables
- Check Supabase RLS policies
- Verify Google AI API key is valid

**QR Codes Not Working:**

- Ensure `NEXT_PUBLIC_APP_URL` is set correctly
- Should be your Vercel URL (not localhost)

### 7. Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_APP_URL` with custom domain

---

**Need Help?** Check Vercel docs: https://vercel.com/docs
