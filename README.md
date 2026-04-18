# Farmer Advisory Admin Dashboard (Next.js)

This is the front-end interface for the Voice-to-Voice Farmer Advisory System, now rebuilt using **Next.js 15+ (App Router)** for enhanced scalability and performance.

## ⚠️ Backend Integration Note
**This repository contains ONLY the frontend dashboard.** 

The backend logic, database, and API services are being developed separately by the backend team. All data currently displayed in this application is strictly mocked (via `src/data/mockData.ts`) to demonstrate the UI layout and state transitions. 

Once the backend API is ready for integration, the mock imports in the page components should be replaced with real API calls (e.g., using `fetch`, `SWR`, or `React Query`) to connect to the live data source.

---

## 🛠️ Technology Stack

* **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
* **Core:** React 19
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Language:** TypeScript

---

## 🚀 Getting Started

Follow these instructions to get the frontend running on your local machine.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

### 3. View the Application
Open your browser and navigate to:
```
http://localhost:3000
```
**Login Credentials:** `admin` / `admin`

---

## 📁 Project Structure

* `src/app/`: The core Next.js App Router directory.
  * `layout.tsx`: The Root Layout (Server Component).
  * `page.tsx`: The Dashboard view.
  * `[feature]/page.tsx`: Individual pages for Farmers, Calls, KB, and Helpdesk.
* `src/components/layout/`: Shared layout components (`AppShell.tsx`, `Sidebar.tsx`, `Header.tsx`).
* `src/components/ui/`: Reusable, atomic UI components (`Badge.tsx`, `StatCard.tsx`, etc.).
* `src/data/mockData.ts`: The hardcoded data currently powering the UI.
* `src/types/`: TypeScript definitions for the system's data models.

---

## 🎨 Design System

The application utilizes a **Clean & Spacious B2B SaaS** aesthetic characterized by:
- **Generous Padding**: Large internal card padding and wide layout gutters (`p-10`).
- **Minimalist Styling**: 1px slate borders, white cards, and no heavy drop shadows.
- **Classic Navigation**: Text-based sidebar with a soft green active state.

Modifications to the theme should be made in `src/app/globals.css`.

---

## 📦 Building for Production

To create an optimized production build:
```bash
npm run build
```
The output will be generated in the `.next` directory.
