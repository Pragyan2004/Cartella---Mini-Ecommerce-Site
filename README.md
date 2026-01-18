# 🛒 Cartella | Premium E-Commerce Platform

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_&_DB-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-ff0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

**Cartella** is a premium, full-stack e-commerce platform crafted for a high-fidelity shopping experience.  
It blends a **Minimalist Organic UI**, **AI-powered intelligence**, and **real-time backend services** to deliver modern luxury commerce.

---

## 📸 Application Preview

<img width="1397" height="853" alt="Screenshot 2026-01-08 135651" src="https://github.com/user-attachments/assets/59aa2bb0-5c69-41fc-9a8b-9370e2857cfa" />
<img width="1278" height="860" alt="Screenshot 2026-01-08 135746" src="https://github.com/user-attachments/assets/6a8f3f57-ca5f-483a-a20f-7292b1affea4" />
<img width="1240" height="858" alt="Screenshot 2026-01-08 135800" src="https://github.com/user-attachments/assets/fb9fa176-2065-4fa3-934d-22572e12f0b7" />
<img width="1264" height="862" alt="Screenshot 2026-01-08 135813" src="https://github.com/user-attachments/assets/74a9bc83-5b29-40c0-8560-1cb4a40a5fa7" />
<img width="1268" height="863" alt="Screenshot 2026-01-08 135830" src="https://github.com/user-attachments/assets/81371e1d-18b8-4429-897b-1e1634c65339" />
<img width="941" height="805" alt="Screenshot 2026-01-08 140043" src="https://github.com/user-attachments/assets/df57a9bb-1808-4a6f-9ca0-71fe8ded3392" />
<img width="1302" height="732" alt="Screenshot 2026-01-08 135847" src="https://github.com/user-attachments/assets/97fe527b-c15a-4352-8f41-a551e192c1ca" />
<img width="942" height="814" alt="Screenshot 2026-01-08 140030" src="https://github.com/user-attachments/assets/d27428d4-45df-4a8e-918f-24b5c8db5da4" />
<img width="1250" height="632" alt="Screenshot 2026-01-08 135911" src="https://github.com/user-attachments/assets/c2ee62a8-3a8d-41de-9496-071a33e6b6da" />
<img width="979" height="727" alt="Screenshot 2026-01-08 140017" src="https://github.com/user-attachments/assets/2e11078d-cd7d-49cd-a273-8d03850b2056" />
<img width="1288" height="813" alt="Screenshot 2026-01-08 135931" src="https://github.com/user-attachments/assets/13663b17-49a3-42fb-9e09-9c3e34c22409" />
<img width="1292" height="860" alt="Screenshot 2026-01-08 135954" src="https://github.com/user-attachments/assets/902f6bb9-edd8-4353-9f54-63be0ebaae10" />
<img width="961" height="754" alt="Screenshot 2026-01-08 140004" src="https://github.com/user-attachments/assets/1824ceb3-f06a-4920-b384-d2f90681fc09" />

## ✨ Core Features & Functionalities


### 🛍️ Premium Shopping Experience
- Fluid product browsing with pagination & filtering
- High-quality product cards with hover animations
- Dynamic image galleries with smooth transitions
- Micro-interactions for buttons, cards, and navigation

### 👤 User-Centric Backend
- Firebase Authentication (Email/Password)
- Real-time session management
- Global state using Context API:
  - Auth
  - Cart
  - Orders
  - Toast Notifications
- Secure multi-step checkout flow
- Form validation using **Zod + React Hook Form**

### 🤖 Intelligent & AI-Powered Features
- AI Shopping Assistant (chat-based recommendations)
- Smart search with instant filtering
- URL-based search using Next.js routing
- Context-aware Dark / Light theme support
- Smooth theme transitions respecting system preferences

---

## 📐 Project Structure

```text
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Login / Signup
│   ├── products/           # Product detail pages ([id])
│   ├── shop/               # Product listing & filters
│   ├── checkout/           # Checkout flow
│   ├── api/                # API routes
│   └── globals.css         # Tailwind v4 global styles
│
├── componentsBase/
│   ├── ui/                 # Atomic UI components
│   ├── ecommerce/          # Cart, ProductCard, Grid
│   ├── home/               # Hero, banners, sections
│   └── ai/                 # AI assistant logic
│
├── contexts/
│   ├── AuthContext.tsx
│   ├── CartContext.tsx
│   ├── OrderContext.tsx
│   └── ToastContext.tsx
│
├── lib/
│   ├── firebase.ts         # Firebase initialization
│   ├── data.ts             # Mock & API data mapping
│   └── validations/        # Zod schemas
│
└── types/                  # Global TypeScript types
```
## 🛠️ Tech Stack
Frontend

```
Next.js 15+ (App Router)

React 19

Tailwind CSS v4

Framer Motion

Lucide Icons
```

Backend & Services

```
Firebase Authentication

Firebase Firestore

AI Chat Assistant Integration
```

Developer Experience

```

TypeScript (end-to-end type safety)

React Hook Form

Zod validation

Tailwind Merge

Intersection Observer animations
```
---

## 🚀 Getting Started
Prerequisites

Node.js 18+

Firebase project (Auth + Firestore enabled)

---
## Installation

```
git clone https://github.com/Pragyan2004/Cartella---Mini-Ecommerce-Site.git
cd Cartella---Mini-Ecommerce-Site
npm install

```

##  Environment Variables

Create a .env file:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

Run Locally
npm run dev


App will be available at:
```
    👉 http://localhost:3000
```
##  🗺️ Roadmap & Future Enhancements

 Razorpay / Stripe payment integration

 Multi-vendor seller dashboard

 AR-based product preview

 Progressive Web App (PWA)

 Advanced recommendation engine

 Order tracking & invoices

---

##  📄 License

This project is licensed under the MIT License.
See the LICENSE file for details.
