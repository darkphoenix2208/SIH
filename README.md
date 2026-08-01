# 🧠 SensEase: AI-Powered Mental Health Platform

SensEase is a comprehensive, multi-tenant mental health platform designed to bridge the gap between students and mental health professionals. It provides AI-driven companions, real-time tele-counseling, interactive journaling, and community spaces, all wrapped in a highly accessible and secure architecture.

## 🚀 Features

- **Multi-Tier Role-Based Access (RBAC):** Distinct, secure workflows and dashboards tailored for Students, Counsellors, Admins, and Superadmins.
- **AI Companion & Transcription:** Intelligent AI support powered by Google Generative AI and OpenAI, offering 24/7 conversational assistance and real-time session transcription.
- **Real-Time Video Consultations:** Integrated, secure remote tele-counseling capabilities powered by WebSockets.
- **Interactive Journaling Engine:** Mood tracking and reflective journaling modules with historical insights.
- **Community Memory Wall:** A safe, moderated community space for shared experiences and peer support.
- **Built-in Accessibility:** First-class support for high contrast modes, dynamic typography scaling, and keyboard navigation.
- **Multi-Tenant Architecture:** Secure data isolation allowing multiple institutions or schools to operate independently on the same instance.

## 🛠️ Tech Stack

**Frontend (Client)**
- **Core:** React 19, Vite, React Router DOM
- **Styling & UI:** TailwindCSS, Radix UI (shadcn/ui), Framer Motion
- **State Management:** React Query (@tanstack/react-query)
- **Forms & Validation:** React Hook Form, Zod
- **Real-time:** Socket.IO Client

**Backend (API & Services)**
- **Core:** Node.js, Express.js
- **Database & Auth:** Supabase (PostgreSQL), JWT, bcryptjs
- **Real-time:** Socket.IO
- **AI Integration:** `@google/generative-ai`, `openai`
- **Security:** Helmet, Express Rate Limit, CORS
- **Logging:** Winston, Morgan

## ⚙️ Installation & Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn
- A Supabase Project
- API Keys for OpenAI / Google Generative AI

### 1. Clone the repository
```bash
git clone <repository-url>
cd SIH_FINAL-main/SIH_FINAL-main
```

### 2. Setup the Backend
```bash
cd SIH-Backend
npm install

# Configure Environment Variables
cp .env.example .env
# Edit .env with your specific keys (Supabase, JWT secrets, AI API keys)

# Start the development server
npm run dev
```

### 3. Setup the Frontend
```bash
cd ../SIH-Frontend
npm install

# Configure Environment Variables
cp .env.example .env
# Edit .env with your API URL and frontend-specific keys

# Start the Vite development server
npm run dev
```

## 📂 Architecture & Structure

SensEase employs a decoupled Client-Server architecture. The frontend is a React Single Page Application (SPA) that communicates with a Node.js RESTful API. Real-time features such as video signaling and live chats are handled via Socket.IO. The backend relies on Supabase for robust PostgreSQL data storage and authentication, utilizing custom Express middleware to enforce tenant isolation and role-based access.

### High-Level Architecture Diagram

```mermaid
graph TD
    Client[Client Browser/Device]
    
    subgraph Frontend [React SPA - Vite]
        UI[Tailwind + Radix UI]
        State[React Query]
        Routing[React Router]
        UI --> State
        State --> Routing
    end
    
    subgraph Backend [Node.js / Express API]
        AuthMid[Auth & RBAC Middleware]
        TenantMid[Tenant Isolation Middleware]
        Controllers[API Controllers]
        Sockets[Socket.IO Server]
        
        AuthMid --> TenantMid
        TenantMid --> Controllers
    end
    
    subgraph External Services
        Supabase[(Supabase - PostgreSQL & Auth)]
        AI[Google GenAI / OpenAI]
    end

    Client <-->|HTTPS / WSS| Frontend
    Frontend <-->|REST API| AuthMid
    Frontend <-->|WebSockets| Sockets
    
    Controllers <--> Supabase
    Controllers <--> AI
    Sockets <--> Supabase
```

### Directory Structure Overview
- **`SIH-Frontend/src/`**: Contains the React application. Organized by feature (`components/dashboard`, `components/ai`, `components/wellness`) and cross-cutting concerns (`context`, `hooks`, `services`).
- **`SIH-Backend/src/`**: Houses the Express application. Divided into `controllers`, `models`, `routes`, `middleware`, and `sockets` to ensure a clean separation of concerns and scalable business logic.
