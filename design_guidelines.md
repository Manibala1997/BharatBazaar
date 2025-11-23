# Design Guidelines: Indian E-Commerce Platform

## Design Approach

**Selected Approach**: Reference-Based, drawing from Amazon, Flipkart (India's leading e-commerce platform), and Shopify stores.

**Key Design Principles**:
- Product-first visual hierarchy with prominent imagery
- Dense information architecture balanced with breathing room
- Mobile-first responsive design (80% of Indian users shop on mobile)
- Trust-building through reviews, ratings, and clear pricing
- Fast visual scanning with card-based layouts

## Typography

**Font Families** (Google Fonts):
- Primary: Inter (clean, modern, excellent readability at all sizes)
- Accent: Poppins (headings and category labels - popular in Indian market)

**Type Scale**:
- Hero/Headers: text-4xl to text-6xl, font-bold (Poppins)
- Product Titles: text-lg to text-xl, font-semibold (Inter)
- Prices: text-2xl to text-3xl, font-bold (Inter) - dominant visual element
- Body Text: text-base, font-normal (Inter)
- Small Labels: text-sm, font-medium (Inter)
- Category Tags: text-xs, uppercase, font-semibold (Poppins)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Tight spacing: p-2, gap-2 (within cards)
- Standard: p-4, gap-4 (general layout)
- Generous: p-8, p-12 (section padding)
- Large: p-16, p-20 (hero sections)

**Grid Systems**:
- Product Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4
- Category Cards: grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6
- Container: max-w-7xl mx-auto
- Sidebar Layout: 64-column main + 16-column sidebar on desktop

## Component Library

### Navigation
**Header**: Sticky top navigation with three tiers
- Top bar: Delivery location, account menu, returns & orders
- Middle: Logo (left) + Search bar (center, 50% width) + Cart icon with badge (right)
- Bottom: Category mega-menu with horizontal scrolling on mobile

**Search Bar**: Full-width on mobile, prominent center placement on desktop with rounded corners and subtle shadow

### Product Cards
- Aspect ratio: 1:1 for product images
- Stack: Image → Rating stars → Title (2 lines, truncated) → Price (₹) → Discount badge → Add to Cart button
- Hover state: Subtle lift with shadow (desktop only)
- Corner badges for "Bestseller", "Deal of the Day", "Limited Stock"

### Shopping Cart
- Floating cart icon with item count badge
- Side drawer/panel (not full page) on mobile
- Full sidebar on desktop (320px width)
- Each item: Thumbnail (80px) + Details + Quantity selector + Remove button

### Product Page Layout
- 2-column desktop: 40% image gallery + 60% details
- Mobile: Stacked layout
- Image gallery with thumbnails below main image
- Sticky "Add to Cart" section on scroll
- Tabs: Description, Specifications, Reviews
- Review section: 5-star breakdown + written reviews with verified purchase badges

### Category Pages
- Banner image at top (16:5 aspect ratio)
- Filters sidebar (collapsible on mobile, left aligned on desktop)
- Sort dropdown (Price, Rating, Newest)
- Breadcrumb navigation
- Results count and active filters display

### Homepage Sections (in order)
1. **Hero Carousel**: 3-5 rotating banners (16:7 aspect ratio), auto-play with indicators and arrows
2. **Category Grid**: 6-8 circular category icons with labels, 2 rows on mobile, 1 row on desktop
3. **Deals Section**: Horizontal scrolling cards with countdown timer, 4-6 products
4. **Featured Products**: Grid of product cards, "Shop Now" CTAs
5. **Banner Strip**: Full-width promotional banner between sections
6. **Top Rated**: Grid layout showcasing highest rated products
7. **Recently Viewed**: Horizontal scroll (if user has browsed)

### Footer
- 4-column layout on desktop, stacked on mobile
- Columns: About Us, Customer Service, Payment Partners (logos), Download App (QR code + store badges)
- Payment method icons row
- Copyright and links row at bottom

### Forms & Inputs
- Address Form: Indian format (Pincode, State, District, House No., Locality, Landmark)
- Text inputs: border rounded-lg, px-4 py-3
- Dropdowns: Chevron icon, rounded-lg
- Checkboxes: Larger size (w-5 h-5) for touch targets
- Error states: Red border with error message below

### Buttons & CTAs
- Primary CTA (Add to Cart): Large, rounded-lg, px-8 py-3, full-width on mobile
- Secondary (Buy Now): Outlined variant
- Icon buttons: Square with subtle background, rounded
- Sizes: Small (px-4 py-2), Medium (px-6 py-3), Large (px-8 py-4)

### Icons
**Library**: Heroicons (outline for general UI, solid for filled states)
- Shopping cart, heart (wishlist), star (ratings), search, filter, user, location pin, menu, chevrons

### Badges & Tags
- Discount: Small pill shape, positioned top-right on product images
- Stock status: "In Stock" / "Only 2 left" with appropriate styling
- Rating: Star icons + numeric value (e.g., "4.3 ★")

## Images

**Homepage Hero Carousel**: 5 large promotional banners showcasing:
1. Electronics sale with smartphones/laptops
2. Fashion collection with models/apparel
3. Home appliances with kitchen/living room scenes
4. Book sale with stack of books
5. Festive/seasonal offers with appropriate imagery

**Category Icons**: 8 circular images representing Electronics, Fashion, Home & Kitchen, Books, Beauty, Sports, Toys, Groceries

**Product Images**: High-quality product photography, white background, minimum 800x800px, with zoom functionality on product pages

**Banner Strips**: 2-3 full-width promotional banners (1440x200px) between homepage sections showcasing specific deals or categories

**Trust Badges**: Payment partner logos, secure checkout icons, delivery guarantee imagery in footer

**No Background Images**: All buttons maintain solid backgrounds with blur effect when overlaying images for legibility

This design creates a familiar yet distinctly Indian e-commerce experience with dense product display, clear pricing, trust indicators, and mobile optimization.