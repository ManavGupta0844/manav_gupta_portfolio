# Manav Gupta — Modern 3D Developer Portfolio

A premium, recruiter-facing portfolio website designed for software developer **Manav Gupta**. It features a modern dark design, smooth animations, glassmorphic elements, and interactive 3D components like a technology globe and tilt-sensitive cards.

## 🚀 Features

* **Interactive 3D Tech Globe**: A React Three Fiber canvas displaying floating skill tags mapped onto a Fibonacci sphere with drag-to-rotate interaction and ambient particle grids.
* **3D Tilt Cards**: Glassmorphic project cards that dynamically rotate in 3D space based on real-time mouse coordinate tracking.
* **Responsive Background Canvas**: Lightweight, high-performance HTML5 particle background with mouse-repelling fields and neural connecting lines.
* **Animated Counter Metrics**: Scroll-triggered numeric counters highlighting production scale.
* **SaaS-Level UI/UX**: Premium Outfit/Geist-based typography, vibrant neon borders, and clean modular structures.
* **Interactive Recruiter Forms**: Complete glassmorphic contact forms triggering confetti feedback on successful submissions.

---

## 🛠️ Technology Stack

* **Framework**: Next.js 16 (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS v4
* **Animations**: Framer Motion
* **3D Engine**: Three.js, React Three Fiber (R3F), `@react-three/drei`
* **Icons**: Lucide React
* **Feedback**: Canvas Confetti

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── globals.css      # Core styles, keyframe animations & glassmorphism utilities
│   ├── layout.tsx       # Root layout setting SEO metadata & viewport defaults
│   └── page.tsx         # Main entry point mounting all portfolio sections
├── components/
│   ├── sections/        # Modular page sections
│   │   ├── About.tsx        # Developer narrative and code terminal visual mockup
│   │   ├── Contact.tsx      # Social connections and interactive contact form
│   │   ├── Education.tsx    # Chitkara University and Certification summaries
│   │   ├── Experience.tsx   # Detailed career achievements as timeline nodes
│   │   ├── Hero.tsx         # Responsive landing copy, actions, and 3D globe
│   │   ├── Metrics.tsx      # CountUp counter stats tracking merchant scale
│   │   ├── Projects.tsx     # University project card grids
│   │   └── Skills.tsx       # Categorized grid of tech stacks
│   ├── LoadingScreen.tsx    # Circular loading progress bar with custom messages
│   ├── Navbar.tsx           # Floating header with active section tracking
│   ├── ParticleBackground.tsx # High-performance mouse-responsive particle mesh
│   ├── ProjectCard.tsx      # Parallax 3D tilt component utilizing Framer Motion
│   └── TechGlobe.tsx        # React Three Fiber skill-cloud globe
```

---

## 💻 Local Setup & Development

### 1. Prerequisites
Ensure you have Node.js installed (v18.x or later recommended).

### 2. Install Dependencies
Run the installation using `--legacy-peer-deps` to guarantee clean dependency resolution under React 19:
```bash
npm install --legacy-peer-deps
```

### 3. Start Development Server
Run the dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build Production Bundle
To compile and test static page generation:
```bash
npm run build
```

---

## 🌐 Deployment to Vercel

This portfolio is production-ready and fully compatible with Vercel:

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Go to the [Vercel Dashboard](https://vercel.com/new).
3. Import your repository.
4. Keep the default Build Commands (`next build`) and Output Directory (`.next`).
5. Click **Deploy**. Vercel will automatically build the project and host it on your custom domain.
