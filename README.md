# FreeAPI Explorer - ChaiCode React Assignment

A professional, unified dashboard built with React to explore various endpoints of the FreeAPI ecosystem. This project demonstrates the ability to transform API documentation into clean, structured, and user-friendly interfaces.

**Live Demo:** [Insert your Vercel URL here]
**GitHub Repository:** [Insert your GitHub URL here]

---

## 🎨 Design Philosophy: "Subtle Nature"
The project adheres to a strict **Beige and Forest Green** aesthetic, explicitly avoiding pure white to create a soft, professional, and accessible visual experience.

- **Theme:** Subtle Cream Beige (`#faf8f0`) and Professional Forest Green (`#2e7d32`).
- **Contrast:** Low-contrast UI with reduced opacity for secondary elements to minimize eye strain.
- **Layout:** Fully centered `max-w-7xl` layout with a condensed hero section to prioritize data visibility.
- **Components:** Minimalist cards and a clean, unified design system.

## 🚀 Key Features & Architecture
While the assignment suggested separate projects for each API, this implementation provides a **unified explorer hub** gated by a global authentication system:

- **Global Authentication:** Site-wide access control. Users must register/login to access the dashboard.
- **Service Layer:** Centralized API logic in `authService.js` for clean separation of concerns.
- **Custom Hooks:** 
  - `useAuth`: Manages global user state, session persistence, and auth methods.
  - `useFetch`: Handles paginated data retrieval for all API modules.
- **Unified Dashboard:** Direct access to 7+ API modules through a high-performance grid layout.
- **Professional Pagination:** Integrated pagination with dynamic states (disabled/active/loading).
- **Responsive Design:** Fluid grid and flexbox layouts optimized for all screen sizes.

## 🛠️ Integrated API Modules
The application seamlessly integrates the following FreeAPI endpoints:

1.  **Authentication:** Complete flow with registration, login, logout, and persistent sessions.
2.  **Random Users:** Detailed user profiles with geographic and contact data.
3.  **YouTube Content:** Trending video streams with interactive previews.
4.  **Product Catalog:** Random product listings with category metadata.
5.  **Quotes:** Curated inspirational wisdom and daily quotes.
6.  **Meals:** Global culinary recipes and cuisines.
7.  **Jokes:** Chuck Norris facts and community-driven humor.
8.  **Cats:** Random feline discovery with high-quality visual content.

## 💻 Tech Stack
- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (Modern utility-first architecture)
- **Icons:** Lucide React
- **Deployment:** Vercel

## 📖 How to Run Locally
1. Clone the repository: `git clone <repo-url>`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Build for production: `npm run build`

---
**Created as part of the ChaiCode React Cohort Assignment.**
