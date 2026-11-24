# 🧁 Sweet Oven Studio — Luxury Digital Baking Brand & E-Commerce

> *"Every Recipe Has a Little Magic."*

A modern, mobile-responsive website created for **Sweet Oven Studio**, an international baking and dessert brand specializing in digital cookbooks, master recipe guides, and printable baking PDFs.

---

## ✨ Design & Visual Identity

- **Colors:**
  - **Blush Pink:** `#E8A6B8`
  - **Cream:** `#F7EBDD`
  - **White:** `#FFFFFF`
  - **Deep Berry Pink:** `#D94D7D`
  - **Cocoa:** `#8B6258`
  - **Gold Accents:** `#E5B869`
- **Typography:**
  - **Headings:** Playfair Display
  - **Body Text:** Poppins
  - **Branding / Cursive:** Dancing Script
- **Visual Style:** Luxury, clean, elegant, pastel pink ribbons, realistic dessert photography, and appetizing layouts matching your exact mockup images.

---

## 🛒 Gumroad Integration & Purchasing Flow

As requested in the brief:
- **No local payment gateway or complex cart system is required.**
- Every product contains a customizable **Gumroad Link** (e.g. `https://sweetovenstudio.gumroad.com/l/ultimate-dessert-cookbook`).
- When a customer clicks **"Buy on Gumroad"**, **"Add to Cart"**, or **"Instant Download"**, they are immediately redirected to the Gumroad product checkout page.
- **Fulfillment & Security:** Gumroad automatically handles international credit/debit card processing, PayPal, Apple Pay, Google Pay, currency conversion, invoice receipts, and delivers the permanent PDF download link straight to the customer's inbox.

---

## 🚀 Pages Included

1. **Home (`/`)**:
   - Announcement bar with sparkling badges
   - Header with cursive Sweet Oven Studio logo and navigation
   - Large hero section with tagline *"Every Recipe Has a Little Magic. 🤍"*, dual CTAs, and 3 trust badges (Instant Download, Beginner Friendly, Premium Recipes)
   - **Featured Categories** with arched photo windows, ribbon banner, and ribbon bow divider (Cakes, Cupcakes, Cookies, Brownies, Macarons, Pastries)
   - **Our Best Sellers** section with badges (`★ Bestseller`, `Popular`, `New`), pricing, ratings, and bottom feature pills (Printable PDF, Tried & Tested)
   - **Spotlight Showcase** for the 40-page master dessert cookbook
   - **About Sweet Oven Studio** with baker photography, 3 pillars, and mission statement
   - **Latest Recipes & Baking Tips** cards
   - **Customer Testimonials** with 5-star verified buyer reviews
   - **Instagram / Social Community** dessert grid
   - Complete 5-column luxury footer and VIP newsletter subscription

2. **Shop / All Products (`/shop`)**:
   - Top ribbon banner *"Shop Our Collection"*
   - Left sidebar with category filters (Cookbooks, Cakes, Desserts, Cookies & Brownies, Bundles) with live counts
   - Interactive price range filter slider ($4.99–$25.00)
   - Sort dropdown (Best Selling, Price Low to High, Price High to Low, Highest Rated)
   - Grid and List view toggle modes
   - Responsive product cards with Gumroad direct purchase buttons and wishlist toggles

3. **Product Details (`/product/:id`)**:
   - Breadcrumb navigation
   - 3D book mockup, page badges, and interactive gallery thumbnail strip
   - Rating, pricing, and primary **"Buy on Gumroad"** CTA
   - 4 quick feature pills (Instant Download, 40 Pages, 15 Recipes, Printable PDF)
   - **What's Included?** checklist card
   - **Recipe List (15 Recipes)** card with heart bullet points
   - Tabbed sections: Comprehensive Guide, Digital Download Instructions, and Customer Reviews
   - Related products recommendations

4. **Baking Blog & Free Recipes (`/recipes`)**:
   - Top banner *"Baking Blog & Recipes"*
   - Category pill tabs with icons (All Recipes, Cakes, Cupcakes, Cookies, Brownies, Macarons, Baking Tips, Beginner Guides)
   - Live search input
   - Recipe cards with publication dates, read times, and *"Read Recipe"* links

5. **Single Recipe Detail (`/recipe/:id`)**:
   - Recipe metrics (Prep Time, Bake Time, Servings, Skill Level)
   - Print Recipe button (`window.print()` ready)
   - Studio kitchen notes
   - **Interactive Ingredients Checklist** (tap any ingredient to cross it off while baking!)
   - Numbered step-by-step instructions
   - Pastry chef pro tips
   - Gumroad cookbook promo callout

6. **About Us (`/about`)**:
   - Full brand story, vision, 3 pillars, core values, and baker photo in pink apron

7. **Contact Us (`/contact`)**:
   - Contact email (`hello@sweetovenstudio.com`), 24h response time, digital download information, social media links
   - **Send Us a Message** form with input validation and celebration confirmation

8. **Frequently Asked Questions (`/faq`)**:
   - Interactive accordion FAQ covering downloads, device compatibility, Gumroad payments, commercial baking permissions, and troubleshooting

9. **Privacy Policy (`/privacy`)**:
   - Transparent GDPR/CCPA-compliant privacy policy detailing Gumroad payment handling and data safety

10. **Terms & Conditions (`/terms`)**:
    - Digital licenses, personal use terms, and commercial bakery permissions

11. **Refund Policy (`/refund-policy`)**:
    - Clear guidelines on digital download refunds, duplicate purchase protections, and support resolution

12. **Digital Product Disclaimer (`/disclaimer`)**:
    - Delivery terms, allergen warnings (nuts, gluten, dairy), and oven calibration notices

13. **Saved Wishlist (`/wishlist`)**:
    - Allows customers to save products to review or purchase later

14. **Admin Dashboard (`/admin`)**:
    - Live store metrics
    - **Manage Products**: Add, edit, or remove products and update their **Gumroad URLs** at any time
    - **Manage Blog Recipes**: Add or edit recipes
    - **Admin Handover & Gumroad Guide**: In-depth instructions on creating Gumroad products and linking them

---

## 🛠️ Local Development & Scripts

### 1. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Production Build
```bash
npm run build
```
Creates an optimized production bundle in the `dist` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deploying to Production

You can deploy this site in under 2 minutes:

### Option A: Vercel (Recommended)
1. Push your repository to GitHub / GitLab / Bitbucket.
2. Sign in to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Select your repository. Vercel automatically detects Vite. Click **Deploy**.

### Option B: Netlify
1. Run `npm run build`.
2. Drag and drop the generated `dist` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
3. Your website is live with free SSL and global CDN!

---

© 2026 Sweet Oven Studio. All rights reserved.
