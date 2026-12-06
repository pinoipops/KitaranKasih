# KitaranKasih — Design System & UI/UX Architecture Specification

This document defines the complete visual design system, UI/UX framework, visual asset standards, and component specifications for **KitaranKasih** (formerly *Teman Kitaran*).

---

## 1. Product & Design Philosophy

### 1.1 Core Mission
**KitaranKasih** is a relationship support tool designed to guide husbands through the repeating learning space of their wife’s menstrual cycle. It promotes emotional presence, empathetic communication, active listening, and boundary awareness—shifting the focus from predicting emotions or tracking fertility to offering mindful presence without judgment.

### 1.2 Guiding Design Principles
1. **Empathetic & Non-Judgemental Tone**
   - Avoid medicalized, clinical, or alarming visuals (e.g., bright red hazard alerts or sterile hospital aesthetics).
   - Use warm, grounding, earth-inspired palettes and organic line art.

2. **Presence Over Fixing**
   - Visuals and micro-copy emphasize sitting together, asking gentle questions, and offering practical help over trying to "fix" emotions.

3. **Low Cognitive Load & High Clarity**
   - Short, bite-sized actionable prompts (e.g., *Peka*, *Tanya*, *Hadir*).
   - Scannable UI with clear hierarchy for quick reference in daily situations.

4. **Dignity & Privacy First**
   - Local-first design cues (clear indicators for client-side storage, no forced cloud sync).

---

## 2. Brand Identity & Logo Specification

### 2.1 Concept: The Understanding Embrace (Concept 01)
The locked official logo consists of an organic continuous line-art drawing featuring a husband gently embracing his wife, encircled by a protective cycle arc on the left.

```
       ┌─────────────────────────────────────────┐
       │             PROTECTING ARC              │
       │    (Menstrual Cycle & Life Process)     │
       │                   │                     │
       │                   ▼                     │
       │         [ LINE ART EMBRACE ]            │
       │    (Husband & Wife Intentional Presence)│
       └─────────────────────────────────────────┘
```

### 2.2 Wordmark & Typography Lockup
- **Brand Text:** `KitaranKasih`
- **Primary Typeface:** Serif / Warm Font (*Playfair Display* / *Plus Jakarta Sans*)
- **Color Accent:** `Kitaran` in Dark Slate (`#2D2B2A`), `Kasih` in Terracotta (`#B85B46`).
- **Tagline:** *Belajar Kitaran. Fahami Insan. Hadir Dengan Kasih.*

### 2.3 Logo Lockup Rules
- **Horizontal Primary (Default):** Icon on the left, wordmark on the right with tight clearance (`-0.5rem` to `0.25rem` gap).
- **Vertical Stacked:** Centered icon above wordmark, used for splash screens, official badges, and cover assets.
- **Minimum Clear Space:** Equal to the height of the letter "K" on all sides.

---

## 3. Color System & Semantic Tokens

### 3.1 Palette Tokens

| Token Name | HEX Code | RGB | Usage / Semantics |
| :--- | :--- | :--- | :--- |
| **Terracotta** *(Primary)* | `#B85B46` | `184, 91, 70` | Brand primary color, active states, key CTAs, "Kasih" accent. |
| **Rose Dust** *(Secondary)* | `#D89584` | `216, 149, 132` | Cycle indicators, secondary buttons, subtle borders. |
| **Soft Linen** *(Background)* | `#FBF8F3` | `251, 248, 243` | Main app canvas background, soft contrast surface. |
| **Warm Cream** *(Surface)* | `#FFFDF9` | `255, 253, 249` | Card containers, modal backgrounds, input fields. |
| **Deep Earth** *(Text/Dark)* | `#2D2B2A` | `45, 43, 42` | Primary body text, dark mode canvas, headings. |
| **Olive Leaf** *(Accent)* | `#8B9A82` | `139, 154, 130` | Rest phase badge, grounding status indicator, success states. |
| **Subtle Border** | `#EADFD7` | `234, 223, 215` | Structural borders, card dividers, disabled outlines. |

### 3.2 WCAG Accessibility Standard
- `Deep Earth (#2D2B2A)` on `Warm Cream (#FFFDF9)` passes **WCAG AAA** (Contrast Ratio > 13:1).
- `Terracotta (#B85B46)` on `Warm Cream (#FFFDF9)` passes **WCAG AA** for large and bold text (Contrast Ratio > 4.8:1).

---

## 4. Typography System

### 4.1 Fonts
- **Heading / Display:** `Playfair Display`, serif (for emotional resonance and warmth).
- **Body / Interface UI:** `Plus Jakarta Sans`, sans-serif (for high legibility on mobile screens).

### 4.2 Type Scale

| Scale Role | Font Family | Size / Leading | Weight | Application |
| :--- | :--- | :--- | :--- | :--- |
| **Display Header** | Serif | `2.5rem` / `1.2` | Bold (`700`) | Hero sections, splash screens |
| **H1 Heading** | Sans | `1.75rem` / `1.3` | Extrabold (`800`) | Main page headers |
| **H2 Section Title** | Sans | `1.25rem` / `1.4` | Bold (`700`) | Card section headers |
| **H3 Subheading** | Sans | `1.0rem` / `1.4` | Semibold (`600`) | Prompt titles, step titles |
| **Body Default** | Sans | `0.875rem` / `1.5` | Regular (`400`) | Main reading text, instructions |
| **Caption / Badge** | Sans | `0.75rem` / `1.4` | Medium / Bold | Micro-labels, date indicators |

---

## 5. UI Layout & Component Architecture

### 5.1 Mobile Shell Architecture (360px - 420px viewports)
- **Top Navigation Bar:** Sticky glassmorphism header featuring the locked `KitaranKasih` logo and notification toggle.
- **Cycle Phase Context Banner:** Soft gradient container displaying the estimated cycle phase (e.g., *Fasa Luteal*, *Fasa Menstrual*) strictly as context, not mood prediction.
- **Action Module Tab Switcher:** 3-step interactive tabs:
  1. **1. PEKA (Observe):** Differentiate facts vs assumptions.
  2. **2. TANYA (Ask):** Non-intrusive question templates.
  3. **3. HADIR (Presence):** Actionable physical or emotional presence choices.
- **Bottom Navigation Dock:** Fixed bottom bar with icons for *Utama*, *Kitaran*, *Refleksi*, and *Profil*.

### 5.2 Key Components

#### A. Cycle Status Card
```
┌──────────────────────────────────────────────────────────┐
│ Kitaran Hari Ini                     [Hari ke-22 / 28]   │
│ FASA LUTEAL (ANGGARAN)                                   │
│ Tenaga isteri mungkin menurun. Utamakan mendengar        │
│ tanpa cepat cuba menyelesaikan masalah.                  │
└──────────────────────────────────────────────────────────┘
```

#### B. Observation & Action Prompt Card
```
┌──────────────────────────────────────────────────────────┐
│ 👁️ Langkah 1: Pemerhatian Peka                          │
│                                                          │
│ "Isteri sedang menggosok baju seorang diri. Bezakan      │
│  antara andaian emosi dan kenyataan sebenar."             │
│                                                          │
│ [ SIMPAN PEMERHATIAN ]                                   │
└──────────────────────────────────────────────────────────┘
```

---

## 6. Interaction & Motion Design

### 6.1 Principles
- **Subtle & Calming Motion:** Easing transitions (`cubic-bezier(0.4, 0, 0.2, 1)`) with duration between `200ms` and `300ms`.
- **No Stress Transitions:** Avoid sudden pops or harsh red flashes. Success states use gentle toast popups in `Deep Earth` with `Rose Dust` checkmarks.

### 6.2 Component States
- **Hover / Active:** Soft scale boost (`scale-[1.02]`) on cards and primary buttons.
- **Focus Outlines:** `2px` solid border using `Terracotta (#B85B46)` with `2px` offset.

---

## 7. Implementation & Asset Export Guidelines

### 7.1 Tailwind CSS Configuration Snippet
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          terracotta: '#B85B46',
          rose: '#D89584',
          linen: '#FBF8F3',
          cream: '#FFFDF9',
          dark: '#2D2B2A',
          sage: '#8B9A82',
          subtle: '#EADFD7'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      }
    }
  }
}
```

### 7.2 Vector Asset Export Rules
- All logo vector icons must be exported as **clean SVG** with inline viewBox `0 0 100 100`.
- Maintain single-stroke continuous line paths where applicable to preserve line-art elegance.