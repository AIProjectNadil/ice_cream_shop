# 🍦 AntiGravity Ice Cream Customizer (HTML + CSS)

A **beautiful, realistic, AR-like (but NOT AR)** ice cream customizing website made with **only HTML + CSS** — no backend, no database, no login.  
The experience starts with a **cone vs dish** choice, then users **stack flavors + add toppings** using smooth, playful **CSS animations**.

> ✅ Front-end only  
> ✅ Works as a static site (GitHub Pages / Firebase Hosting / Netlify)  
> ✅ “Realistic” look using gradients, shadows, blur, depth, and motion  
> ✅ AR *style* depth and floating effects (without any AR tech)

---

## ✨ What you can do

### 1) Pick the base
- 🍦 **Cone**
- 🍨 **Dish / Cup**

### 2) Add flavors (stacking scoops)
- Choose 1–3 scoops
- Each scoop has realistic shading + shine
- Soft bounce + float animation for a “anti-gravity” feel

### 3) Add toppings (fun + realistic)
- 🍫 Chocolate drizzle
- 🌈 Sprinkles
- 🍒 Cherry
- 🍪 Cookie crumbs
- 🥜 Nuts

All of this is done with **CSS-only UI controls** (radio buttons + checkboxes + `:checked` + layered elements).

---

## 🎬 Visual Style (AR-like, without AR)

This project uses CSS tricks to *feel* like AR:
- `perspective` + `transform: rotateX/rotateY`
- layered shadows for depth
- glossy highlights (`radial-gradient`, `linear-gradient`)
- “floating” animation (subtle, smooth, realistic)
- optional parallax background illusion (CSS-only)

No AR libraries. No camera. No WebXR. Just pure design.

---

## 🧠 How it works (CSS-only interaction)

- Base selection uses **radio buttons** (cone vs cup)
- Flavors and toppings use **checkboxes**
- Each option controls visible layers using:
  - `:checked ~ .preview .scoop.chocolate { opacity: 1; transform: ... }`
  - CSS variables like `--scoop-color`, `--shine`, `--shadow`
- Realism comes from **gradients + shadows** rather than flat colors

---

## 🗂️ Project Structure (recommended)
