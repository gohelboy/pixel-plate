# Pixel Plate 🍽️

AI-powered menu digitization platform that transforms physical menus into beautiful, interactive digital experiences.

## Features

- 🤖 **AI Menu Extraction** - Upload a photo of your menu, AI extracts all items automatically
- 🎨 **AI Image Generation** - Generate photorealistic food images for menu items
- 📱 **QR Code Menus** - Beautiful, branded QR codes for contactless ordering
- 🌐 **Public Menu Pages** - Mobile-optimized menu pages accessible via QR code
- 🏪 **Shop Branding** - Customize logo, banner, and shop details
- 💰 **Multi-Currency Support** - Support for 20+ currencies
- 🔍 **Search & Filter** - Customers can quickly find menu items
- 📊 **Menu Management** - Easy editing, activation, and organization

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** Shadcn UI + Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **AI:** Google Gemini (Vision & Image Generation)
- **Forms:** React Hook Form + Zod
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Supabase account
- Google AI API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/gohelboy/pixel-plate.git
cd pixel-plate
```

2. Install dependencies:

```bash
bun install
# or
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Add your environment variables to `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google AI
GOOGLE_AI_API_KEY=your_google_ai_api_key

# App URL (optional, defaults to localhost:3000)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Set up Supabase:

   - Run the migrations in `supabase/migrations/` in your Supabase SQL Editor
   - Create a storage bucket named `menu-images` with public access

6. Run the development server:

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Deployment on Vercel

### Quick Deploy

1. **Push to GitHub** (already done ✅)

2. **Import to Vercel:**

   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository: `gohelboy/pixel-plate`
   - Vercel will auto-detect Next.js

3. **Add Environment Variables:**
   In Vercel project settings → Environment Variables, add:

   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GOOGLE_AI_API_KEY=your_google_ai_api_key
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

   **Note:** After first deployment, update `NEXT_PUBLIC_APP_URL` with your actual Vercel URL.

4. **Deploy:**
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Environment Variables Checklist

Make sure to add these in Vercel:

- ✅ `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon/public key
- ✅ `GOOGLE_AI_API_KEY` - Your Google AI Studio API key
- ✅ `NEXT_PUBLIC_APP_URL` - Your Vercel deployment URL (update after first deploy)

### Post-Deployment

1. **Update App URL:**

   - After first deployment, copy your Vercel URL
   - Update `NEXT_PUBLIC_APP_URL` in Vercel environment variables
   - Redeploy (or it will auto-redeploy on next push)

2. **Verify Supabase:**

   - Ensure all migrations are run
   - Storage bucket `menu-images` exists and is public
   - RLS policies are set correctly

3. **Test the deployment:**
   - Visit your Vercel URL
   - Test signup/login
   - Test menu upload
   - Test QR code generation

## Project Structure

```
pixel-plate/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── (auth)/       # Authentication pages
│   │   ├── (dashboard)/  # Dashboard pages
│   │   ├── api/          # API routes
│   │   └── menu/         # Public menu pages
│   ├── components/       # React components
│   ├── lib/              # Utilities and helpers
│   └── hooks/            # Custom React hooks
├── supabase/
│   └── migrations/       # Database migrations
└── public/               # Static assets
```

## Database Schema

- **shops** - Shop information and branding
- **menus** - Menu records with original images
- **menu_items** - Individual menu items with prices and images

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Supabase, and Google AI
