# 🍱 Tiffin Tracker


> **A smart, modern way to manage daily meal expenses for roommates and hostels.** > Say goodbye to paper registers and manual calculations.

---

## 🌟 Features

### 👮 Admin Dashboard
- **Glassmorphism UI:** A sleek, modern interface with smooth animations (Framer Motion).
- **Daily Entry Log:** Quickly add Breakfast, Lunch, or Dinner entries for multiple members.
- **Smart Validation:** Prevents accidental duplicates but allows flexible entries (e.g., separate groups for Dinner).
- **Monthly Ledger:** View detailed transaction history by month with a "Copy to Clipboard" feature for WhatsApp sharing.
- **Team Management:** Add, deactivate, or manage members directly from the UI.

### 👤 Member Portal
- **Transparency:** Members can login to see their own attendance and cost history.
- **Mobile First:** Fully responsive design that works perfectly on phones.

---

## 🛠️ Tech Stack

**Frontend:**
- ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) **React + Vite**
- ![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=flat&logo=framer&logoColor=white) **Framer Motion** (Animations)
- 🎨 **Glassmorphism CSS** (Custom Styling)

**Backend & Database:**
- ![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=flat&logo=Cloudflare&logoColor=white) **Cloudflare Workers** (Serverless API)
- 🗄️ **Cloudflare D1** (SQLite Database at the Edge)

---

## 📸 Screenshots


| Admin Dashboard | Member Dashboard |
|:---:|:---:|
| <img src=screenshots\recorder_1.png height="400"> | <img src=screenshots\member.png height="400" /> |

---

## Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18 or higher)
- Cloudflare Wrangler CLI (`npm install -g wrangler`)

### 1. Clone the Repository
```bash
git clone [https://github.com/sythe95/tiffin-tracker.git](https://github.com/sythe95/tiffin-tracker.git)
cd tiffin-tracker
```

### 2. Install Dependencies
You need to install packages for both the backend and frontend.
```Bash

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```
### 3. Setup Local Database
Initialize the SQLite database using the schema file.

```Bash
cd backend
npx wrangler d1 execute tiffin-db --local --file=./schema.sql
```
### 4. Run the App
Open two terminals:

Terminal 1 (Backend):

```Bash
cd backend
npx wrangler dev
```
Terminal 2 (Frontend):

```Bash
cd frontend
npm run dev
```
## ☁️ Deployment
This project is deployed using the Cloudflare ecosystem.

### Backend: Deployed to Cloudflare Workers.

```Bash
cd backend
npx wrangler deploy
```
### Database: Schema applied to remote D1 instance.

```Bash
npx wrangler d1 execute tiffin-db --remote --file=./schema.sql
```
### Frontend: Deployed to Cloudflare Pages.

```Bash
cd frontend
npm run build
npx wrangler pages deploy dist
```