# AuraGallery - Premium React.js Image Portal

A modern, professional, fully responsive **Dark Theme Image Gallery** built with **React.js** and integrated with the **Unsplash API**. The application features fluid infinite scrolling, debounced input searches, dynamic suggestions, local search history cache, responsive masonry grids, and a premium lightbox preview modal.

---

## 🌟 Key Features

1. **Seamless Infinite Scroll**
   * Powered by the native **Intersection Observer API** for high performance.
   * Dynamically loads subsequent pages as the user nears the bottom.

2. **Smart Search & Debouncing**
   * Uses a custom `useDebounce` hook with a **500ms delay** to optimize API request counts.
   * Dual-state bypass mechanism: instant query triggering when clicking tags, selecting history, or pressing `Enter`.

3. **Curated Suggestions & Local Search History**
   * Quick-search interactive tags for popular topics (e.g., Nature, Wallpapers, Minimalist).
   * Persisted local storage cache displaying up to 5 of the user's recent search queries, complete with individual clear options.

4. **Responsive CSS Masonry Grid**
   * Fluid columns adapting gracefully from mobile screens (1 column), tablets (2 columns), laptops (3 columns), to wide desktop displays (4 columns).
   * Lazy-loaded images with an elegant fade-in effect to minimize network overhead and layout shifts.

5. **Premium Lightbox Preview Modal**
   * Large high-resolution image views with photographer avatar, full name, likes count, and citation attributions.
   * Full keyboard accessibility: close via `ESC` key, backdrop click, or designated close icon.
   * Custom React hooks that block body scroll while the modal is open.

6. **Rich Aesthetics & Dark Theme (Toggleable)**
   * Sleek dark mode by default (`#0f172a` slate aesthetics).
   * Fluent transition animations, micro-interaction hover scaling, and glassmorphic overlays.
   * Fully responsive light mode companion toggler.

7. **Error States & Loading Skeletons**
   * Custom skeleton-loader cards mimic image containers during initial loads.
   * API rate-limiting warning screens with specialized reload buttons.
   * User-friendly vector illustration fallback when no query results are returned.

---

## 🛠️ Technology Stack

* **Core Framework**: React (Vite-powered environment)
* **HTTP Client**: Axios (with custom request interceptors)
* **Icons**: React Icons (Feather Icons pack)
* **Styling**: Vanilla CSS (Variables, Transitions, Animations, Masonry Columns)
* **API Integration**: Unsplash Developer API

---

## 📂 Folder Structure

```text
src/
├── components/
│   ├── ErrorMessage.jsx     # Handles API failures & retry actions
│   ├── ImageCard.jsx        # Individual image container with hover states & overlays
│   ├── ImageGrid.jsx        # Responsive Masonry Layout Grid
│   ├── ImageModal.jsx       # Fullscreen photo detail Lightbox
│   ├── Loader.jsx           # Grid skeleton cards and infinite loading spinners
│   ├── NoResults.jsx        # Empty state screen
│   └── SearchBar.jsx        # Header wrapper with input, toggler & suggestions
│
├── hooks/
│   ├── useDebounce.js       # Input debounce handler
│   └── useInfiniteScroll.js # Intersection Observer hook
│
├── pages/
│   └── Gallery.jsx          # Main page coordinator & State engine
│
├── services/
│   └── unsplashApi.js       # Axios configurations and endpoint handlers
│
├── styles/
│   ├── ErrorMessage.css
│   ├── Gallery.css
│   ├── global.css           # Core styling tokens & animations
│   ├── ImageCard.css
│   ├── ImageGrid.css
│   ├── ImageModal.css
│   ├── Loader.css
│   ├── NoResults.css
│   └── SearchBar.css
│
├── App.jsx                  # Root layout renderer
└── main.jsx                 # Entrypoint
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v16.x or newer) installed on your system.

### 2. Clone and Install Dependencies
Navigate to the root directory and run:
```bash
npm install
```

### 3. Configure the Unsplash API Key
1. Go to the [Unsplash Developer Portal](https://unsplash.com/developers) and create a free developer account.
2. Register a new application to retrieve your **Access Key**.
3. Create a `.env` file in the root of the project:
   ```bash
   cp .env.example .env
   ```
4. Open `.env` and replace the placeholder with your actual Access Key:
   ```env
   VITE_UNSPLASH_ACCESS_KEY=your_actual_access_key_here
   ```

### 4. Run the Development Server
Launch the project locally:
```bash
npm run dev
```
Open your browser and navigate to the port indicated in the console (usually `http://localhost:5173`).

### 5. Build for Production
To bundle the application into static assets ready for deployment:
```bash
npm run build
```
The output assets will be generated inside the `dist/` directory.

---

## 🌟 Submission & Verification Notes

* **API Key Safe Check**: The application validates whether the developer key is properly setup. If it's empty or still a placeholder, it guides the developer with clear UI warnings rather than crashing with unhandled network logs.
* **Axios Interceptor**: API requests are formatted through a central interceptor where Access Key headers are appended uniformly.
* **Performance**: Grid images use Unsplash's `small` format, and modals load `regular` images. This ensures fast page loading and low data usage.
