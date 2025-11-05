---
name: design-guide
description: "Modern UI design principles and standards for building clean, professional interfaces. Use this skill when: (1) Building any UI component or screen, (2) Reviewing or critiquing design decisions, (3) Choosing colors, typography, spacing, or visual styles, (4) Creating buttons, forms, cards, or any visual element, (5) User asks for design feedback or wants modern/professional UI. Always reference when writing any frontend code or making visual design decisions."
---

# Design Guide

Ensure every UI component is modern, clean, and professional by following these battle-tested design principles.

## Core Philosophy

**Clean and minimal above all else**
- White space is your friend, not your enemy
- Every element should have room to breathe
- When in doubt, remove rather than add
- Complexity is easy; simplicity is hard

## Color System

### Base Colors (Neutrals)

Use grays and off-whites as your foundation. These should make up 90% of your UI.

**Good neutral palette:**
```
Background: #FFFFFF (white) or #FAFAFA (off-white)
Surface: #F5F5F5 (light gray)
Border: #E5E5E5 (subtle gray)
Text Primary: #171717 (near black)
Text Secondary: #737373 (medium gray)
Text Tertiary: #A3A3A3 (light gray)
```

### Accent Color (Use Sparingly)

Pick ONE accent color. Use it for:
- Primary action buttons
- Links
- Active states
- Important highlights

**That's it.** Not backgrounds. Not borders on everything. Not text everywhere.

**Good accent choices:**
- Blue: #3B82F6
- Green: #10B981
- Orange: #F59E0B
- Rose: #F43F5E

**Bad accent choices:**
- Generic purple-blue gradient
- Neon/vibrant colors
- Multiple competing accent colors

### What NOT to Do

❌ Rainbow gradients
❌ Different color for every section
❌ Gradients on text
❌ Gradients on backgrounds
❌ More than one accent color

## Spacing System (8px Grid)

All spacing must be a multiple of 8: **8, 16, 24, 32, 48, 64px**

### Common Spacing Patterns

**Component internal padding:**
- Buttons: 12px vertical, 24px horizontal (exception to rule for better proportions)
- Cards: 24px or 32px
- Form inputs: 12px vertical, 16px horizontal

**Component external margins:**
- Between small elements: 8px or 16px
- Between sections: 32px or 48px
- Between major sections: 64px

**Never use:** 5px, 10px, 15px, 20px, 25px, 30px, etc.
**Exception:** 12px for button/input padding (looks better than 8 or 16)

### Responsive Spacing

Mobile: Use smaller values (16, 24, 32)
Desktop: Use larger values (24, 32, 48, 64)

## Typography

### Font Choices

**Maximum 2 fonts total:**
- One for headings (optional, can use body font)
- One for body text

**Safe system font stack (recommended):**
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", 
             Roboto, "Helvetica Neue", Arial, sans-serif;
```

**If using custom fonts:**
- Headings: Inter, Poppins, Space Grotesk, Manrope
- Body: Inter, System UI, or default system stack

### Size Scale

Base all sizes on 16px root:

```
Headings:
- h1: 32px (mobile) / 48px (desktop)
- h2: 24px (mobile) / 32px (desktop)
- h3: 20px (mobile) / 24px (desktop)

Body:
- Large: 18px
- Normal: 16px (minimum, never smaller)
- Small: 14px (use sparingly, only for meta info)
- Tiny: 12px (avoid if possible)
```

### Typography Rules

**Clear hierarchy:**
- Use size, weight, and color to create hierarchy
- Don't make everything bold
- Don't make everything the same size

**Readability:**
- 16px minimum for body text
- Line height: 1.5-1.6 for body text
- Line height: 1.2-1.3 for headings
- Paragraph max width: 60-70 characters

**Letter spacing:**
- Headings: slightly tighter (-0.02em to -0.01em)
- Body: default (0)
- Uppercase text: slightly wider (0.05em)

## Shadows

**Use shadows subtly, never dramatically.**

### Shadow Scale

```css
/* Subtle - for slight elevation */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 
            0 1px 2px rgba(0, 0, 0, 0.08);

/* Medium - for cards and dropdowns */
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07), 
            0 2px 4px rgba(0, 0, 0, 0.05);

/* Large - for modals (rarely needed) */
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1), 
            0 4px 6px rgba(0, 0, 0, 0.05);
```

### Shadow Rules

- Most UI elements need subtle or no shadow
- Cards can have subtle shadow OR border, not both
- Modals and dropdowns can have medium shadow
- Never use hard shadows (no blur)
- Never use colored shadows

## Borders and Corners

### Border Radius

**Not everything needs to be rounded.**

```
Buttons: 6px or 8px
Cards: 8px or 12px
Inputs: 6px or 8px
Modals: 12px or 16px
Pills/Tags: 999px (fully rounded)
```

**Keep it consistent:** Pick one or two values and stick to them.

### Borders

```
Default: 1px solid #E5E5E5
Focused: 2px solid [accent color]
Error: 2px solid #EF4444
```

**When to use borders:**
- Form inputs (always)
- Cards (if no shadow)
- Dividers between sections

**When NOT to use borders:**
- Cards that already have shadows
- Buttons (use background color instead)
- Everything (creates visual noise)

## Component Patterns

### Buttons

**Primary Button (accent color):**
```css
background: [accent color];
color: white;
padding: 12px 24px;
border-radius: 8px;
border: none;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
font-weight: 500;

/* Hover state */
background: [slightly darker accent];
box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);

/* Active state */
transform: translateY(1px);
```

**Secondary Button (outlined):**
```css
background: white;
color: [accent color];
border: 1px solid [accent color];
padding: 12px 24px;
border-radius: 8px;

/* Hover state */
background: [accent color with 5% opacity];
```

**Ghost Button (text only):**
```css
background: transparent;
color: [accent color];
border: none;
padding: 12px 16px;

/* Hover state */
background: [accent color with 5% opacity];
```

**Button Rules:**
- Clear hover states (always)
- Disabled state: 40% opacity
- No gradients
- Proper padding (12px vertical minimum)
- Font weight 500 or 600

### Cards

**Clean card pattern:**
```css
background: white;
border-radius: 12px;
padding: 24px;

/* Choose one: */
/* Option A - subtle shadow */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);

/* Option B - border */
border: 1px solid #E5E5E5;
```

**Card Rules:**
- Shadow OR border, never both
- Ample internal padding (24px or 32px)
- White or very light gray background
- Clean typography hierarchy inside

### Forms

**Input field:**
```css
background: white;
border: 1px solid #E5E5E5;
border-radius: 8px;
padding: 12px 16px;
font-size: 16px;

/* Focus state */
border: 2px solid [accent color];
outline: none;
box-shadow: 0 0 0 3px [accent color with 10% opacity];

/* Error state */
border: 2px solid #EF4444;
```

**Form Rules:**
- Labels above inputs (not placeholder-only)
- Proper spacing between fields (16px or 24px)
- Clear error messages below field
- Error state is red border + red text
- Focus state has ring/glow
- Inputs minimum 48px tall (for accessibility)

### Navigation

**Clean navbar:**
```css
background: white;
border-bottom: 1px solid #E5E5E5;
padding: 16px 24px;
```

**Navigation Rules:**
- Clear active state (bolder, accent color, or underline)
- Hover state is subtle (not jarring)
- Logo on left, actions on right
- Mobile: hamburger menu, don't cram everything

## Interactive States

Every interactive element must have clear states:

**Default:** Normal appearance
**Hover:** Slightly darker background or subtle effect
**Active:** Pressed appearance (can use transform: translateY(1px))
**Focus:** Clear outline/ring (for accessibility)
**Disabled:** 40% opacity, cursor: not-allowed

**Never:**
- Same appearance for all states
- Jarring transitions
- No hover feedback
- Unclear which elements are clickable

## Layout Principles

### Mobile-First

Always design for mobile first, then scale up.

**Mobile considerations:**
- Single column layouts
- Larger tap targets (minimum 44px)
- Readable text without zooming
- Adequate spacing between tappable elements

### Grid and Spacing

```
Mobile: 16px horizontal padding
Tablet: 24px horizontal padding
Desktop: 32px or more horizontal padding

Max content width: 1280px
Center content on wide screens
```

### Alignment

- Left-align text (in English)
- Center sparingly (only for specific emphasis)
- Consistent alignment throughout

## Common Mistakes to Avoid

### ❌ Bad Design Patterns

**Color mistakes:**
- Rainbow gradient backgrounds
- Different color for every section
- Accent color used for 50% of UI
- Text too light to read (below #737373 on white)

**Spacing mistakes:**
- Inconsistent spacing (5px here, 15px there)
- Cramped layouts with no white space
- Random spacing values not on 8px grid

**Typography mistakes:**
- Body text below 16px
- Too many font sizes
- Everything in bold
- No clear hierarchy

**Component mistakes:**
- Heavy drop shadows everywhere
- Borders AND shadows on cards
- Tiny buttons with no padding
- No hover states
- Generic purple gradient buttons

## Design Checklist

Before considering any UI "done", verify:

- [ ] Uses neutral base colors (grays/whites)
- [ ] One accent color used sparingly
- [ ] All spacing on 8px grid
- [ ] Body text 16px minimum
- [ ] Clear typography hierarchy
- [ ] Subtle shadows (if any)
- [ ] Consistent border radius
- [ ] All interactive elements have hover states
- [ ] Clean and minimal (removed unnecessary elements)
- [ ] Looks good on mobile
- [ ] No gradients (unless explicitly needed)
- [ ] White space between sections

## When to Break the Rules

These are guidelines, not prison. Break them when:

**Brand requires it:** If you have established brand colors/styles
**Specific use case:** Data visualization may need more colors
**User explicitly requests:** If they want a specific style

But default to these principles. They create professional, modern UIs that work.

## Quick Reference: Common Components

### Button
- Padding: 12px 24px
- Border radius: 8px
- Font weight: 500
- Clear hover state
- No gradient

### Card
- Padding: 24px
- Border radius: 12px
- Shadow OR border (not both)
- White background

### Input
- Padding: 12px 16px
- Border radius: 8px
- Border: 1px solid #E5E5E5
- Focus: 2px solid accent + ring

### Modal
- Border radius: 16px
- Padding: 32px
- Shadow: medium
- Max width: 600px
- Overlay: rgba(0, 0, 0, 0.5)

### Section Spacing
- Small gap: 16px
- Medium gap: 32px
- Large gap: 64px

---

**Remember:** When in doubt, simplify. Remove rather than add. White space is good. One accent color. Clean and minimal wins.
