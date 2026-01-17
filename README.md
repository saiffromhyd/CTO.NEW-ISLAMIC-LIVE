# Islamic Article Platform PWA

A modern, RTL-first Progressive Web Application for Islamic articles in Urdu and Arabic.

## 🚀 Features

### RTL Architecture
- ✅ Full RTL layout support with `dir="rtl"` on HTML root
- ✅ CSS Logical Properties throughout (padding-inline, margin-block, etc.)
- ✅ RTL-aware search and input fields
- ✅ Proper text alignment and layout mirroring

### Typography & Theme
- ✅ **Primary Font**: Noto Nastaliq Urdu (headings)
- ✅ **Body Font**: Noto Naskh Arabic (body text)
- ✅ **Theme Colors**:
  - Primary: Soft Green (#2E8B57)
  - Background: Off-white (#F8F8F8)
  - Accent: Gold (#D4AF37)

### Layout Components
- ✅ **Header**: Sticky header with logo and debounced RTL search
- ✅ **Bottom Navigation**: Fixed mobile navigation with 5 items
- ✅ Responsive design (mobile-first, 320px+)

### State Management
- ✅ **Zustand Store** for global state
- ✅ Role-based authentication (Reader, Scholar, Admin)
- ✅ Role-based permissions system

### Mock Data
- ✅ 5 sample articles in Urdu and Arabic
- ✅ Different article statuses (published, draft, review)
- ✅ Complete article metadata

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Fonts**: Google Fonts (next/font)
- **State Management**: Zustand
- **Language**: TypeScript

## 📁 Project Structure

```
/app
  /components
    - Header.tsx          # Header with search
    - BottomNav.tsx       # Bottom navigation
  /debug
    /role-selector        # Debug page for role switching
  /articles              # Articles list page
  /bookmarks             # Bookmarked articles
  /dashboard             # User dashboard
  /profile               # User profile
  - page.tsx             # Home page with article grid
  - layout.tsx           # Root layout with RTL config
  - globals.css          # Global styles & theme

/lib
  - store.ts             # Zustand store & role utilities
  - mockData.ts          # Mock articles data
```

## 🎨 Role-Based Features

### Reader (قاری)
- Read articles
- Bookmark articles
- Download PDFs

### Scholar (عالم)
- All Reader features
- Create new articles
- Edit articles
- Submit for review

### Admin (ایڈمن)
- All Scholar features
- Publish articles
- Delete articles
- Manage users

## 🧪 Testing Roles

Visit `/debug/role-selector` to switch between different user roles and test the UI changes.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📱 Responsive Breakpoints

- Mobile: 320px - 767px (bottom nav visible)
- Tablet: 768px - 1023px
- Desktop: 1024px+ (bottom nav hidden)

## 🌐 RTL Support

The application uses CSS Logical Properties for proper RTL support:

- `padding-inline-start` instead of `padding-left`
- `padding-inline-end` instead of `padding-right`
- `margin-block-start` instead of `margin-top`
- `margin-block-end` instead of `margin-bottom`

## 🎯 Future Enhancements

- [ ] Real authentication system
- [ ] Backend API integration
- [ ] PWA features (offline support, push notifications)
- [ ] Rich text editor for articles
- [ ] Comment system
- [ ] Social sharing
- [ ] Advanced search with filters
- [ ] Multi-language support

## 📝 License

MIT
