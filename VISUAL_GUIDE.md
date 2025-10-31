# 🎨 Visual Design Guide - PathWise

## Color Palette

### Primary Colors (Blue)
```
50:  #f0f9ff - Very light blue (backgrounds)
100: #e0f2fe - Light blue (borders, accents)
200: #bae6fd - Soft blue (animated blobs)
300: #7dd3fc - Medium blue
400: #38bdf8 - Bright blue
500: #0ea5e9 - Primary blue
600: #0284c7 - Main brand blue ⭐
700: #0369a1 - Dark blue (hover states)
800: #075985 - Darker blue
900: #0c4a6e - Darkest blue
```

### Accent Colors (Purple)
```
50:  #fdf4ff - Very light purple
100: #fae8ff - Light purple
200: #f5d0fe - Soft purple (animated blobs)
300: #f0abfc - Medium purple
400: #e879f9 - Bright purple
500: #d946ef - Primary purple
600: #c026d3 - Main accent purple ⭐
700: #a21caf - Dark purple (hover states)
800: #86198f - Darker purple
900: #701a75 - Darkest purple
```

## Typography

### Font Sizes
- **Hero**: 6xl-7xl (60-72px) - Landing page hero
- **H1**: 4xl (36px) - Page titles
- **H2**: 3xl (30px) - Section headers
- **H3**: 2xl (24px) - Card titles
- **H4**: xl (20px) - Subheadings
- **Body**: base-lg (16-18px) - Regular text
- **Small**: sm (14px) - Meta info
- **Tiny**: xs (12px) - Labels

### Font Weights
- **Extrabold**: 800 - Hero text
- **Bold**: 700 - Headings
- **Semibold**: 600 - Subheadings
- **Medium**: 500 - Navigation
- **Regular**: 400 - Body text

## Spacing System

### Padding
- **Tight**: p-4 (16px)
- **Normal**: p-6 (24px)
- **Comfortable**: p-8 (32px)
- **Spacious**: p-10 (40px)

### Gaps
- **Small**: gap-2 (8px)
- **Medium**: gap-4 (16px)
- **Large**: gap-6 (24px)
- **XLarge**: gap-8 (32px)

## Border Radius

- **Small**: rounded-lg (8px) - Buttons, inputs
- **Medium**: rounded-xl (12px) - Cards
- **Large**: rounded-2xl (16px) - Main containers
- **XLarge**: rounded-3xl (24px) - Hero sections
- **Full**: rounded-full - Pills, badges

## Shadows

### Elevation Levels
```css
shadow-sm:   Small shadow for subtle depth
shadow-md:   Medium shadow for cards
shadow-lg:   Large shadow for important cards
shadow-xl:   Extra large for modals
shadow-2xl:  Maximum shadow for hero sections
```

### Hover States
- Cards: shadow-lg → shadow-2xl
- Buttons: shadow-md → shadow-xl

## Animations

### Duration
- **Fast**: 150ms - Micro-interactions
- **Normal**: 300ms - Standard transitions ⭐
- **Slow**: 500ms - Entrance animations
- **Very Slow**: 3s - Background animations

### Easing
- **ease-in-out**: Default smooth
- **ease-out**: Entrance animations
- **ease-in**: Exit animations

### Types
1. **Fade In**: Opacity 0 → 1
2. **Slide Up**: TranslateY(20px) → 0
3. **Scale**: Scale(1) → Scale(1.02)
4. **Pulse**: Gentle pulsing
5. **Spin**: Loading spinners

## Component Patterns

### Glass Morphism Card
```
bg-white/80
backdrop-blur-sm
border border-primary-100
rounded-2xl
shadow-xl
```

### Gradient Button
```
bg-gradient-to-r from-primary-600 to-accent-600
hover:from-primary-700 hover:to-accent-700
text-white
px-6 py-3
rounded-xl
font-bold
shadow-lg hover:shadow-xl
transition-all duration-300
```

### Gradient Text
```
bg-gradient-to-r from-primary-600 to-accent-600
bg-clip-text text-transparent
font-bold
```

### Animated Background Blob
```
absolute
w-72 h-72
bg-primary-200
rounded-full
mix-blend-multiply
filter blur-xl
opacity-30
animate-pulse-slow
```

## Page Layouts

### Landing Page
```
Hero Section (center-aligned)
  - Badge
  - Gradient heading
  - Description
  - CTA buttons
  - Stats row

Features Grid (3 columns)
  - Icon
  - Title
  - Description

CTA Section (gradient background)
  - Heading
  - Description
  - Button
```

### Dashboard
```
Header (flex row)
  - Title + description
  - New button

Content Area
  - Empty state OR
  - Grid of roadmap cards (3 columns)
```

### Roadmap View
```
Header Card
  - Title
  - Date
  - Progress bar
  - Motivational message

Steps List
  - Checkbox
  - Title
  - Description
  - Duration badge
  - Resource link

Completion Card (if 100%)
  - Celebration message
```

## Interactive States

### Buttons
- **Default**: Gradient background
- **Hover**: Darker gradient + shadow-xl + scale(1.02)
- **Active**: Slightly darker
- **Disabled**: opacity-50

### Cards
- **Default**: shadow-lg
- **Hover**: shadow-2xl + translateY(-8px)
- **Active**: Slight scale down

### Inputs
- **Default**: border-2 border-gray-200
- **Focus**: ring-2 ring-primary-500 + border-primary-500
- **Error**: border-red-500

## Emoji Usage

### Progress States
- 🎯 Start (0-50%)
- 🚀 Progress (51-99%)
- 🏆 Complete (100%)

### Page Icons
- 🎓 Logo
- 👋 Welcome
- 🚀 Signup
- 🎯 Generate
- 📚 Resources
- ⏱️ Duration
- 📅 Date
- ✅ Completed
- 🎉 Celebration

## Responsive Breakpoints

```
sm:  640px  - Small tablets
md:  768px  - Tablets
lg:  1024px - Laptops
xl:  1280px - Desktops
2xl: 1536px - Large screens
```

### Mobile-First Approach
- Base: Mobile (single column)
- md: Tablet (2 columns)
- lg: Desktop (3 columns)

## Accessibility

### Contrast Ratios
- Text on white: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: Clear focus states

### Focus States
- All interactive elements have visible focus rings
- Keyboard navigation supported
- Screen reader friendly

## Best Practices

1. **Consistency**: Use the same patterns throughout
2. **Hierarchy**: Clear visual hierarchy with size/weight
3. **Spacing**: Consistent spacing using Tailwind scale
4. **Feedback**: Visual feedback for all interactions
5. **Performance**: GPU-accelerated animations
6. **Accessibility**: WCAG 2.1 AA compliant

## Quick Reference

### Most Used Classes
```
Container: max-w-7xl mx-auto px-4
Card: bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-primary-100
Button: bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-3 rounded-xl font-bold
Heading: text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent
```

This design system creates a cohesive, modern, and engaging user experience! 🎨✨
