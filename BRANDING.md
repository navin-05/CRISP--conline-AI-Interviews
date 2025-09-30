# CRISP - Brand Guidelines

## Brand Identity

### Name
**CRISP** - AI Interview Assistant

### Acronym Meaning
- **C**omprehensive
- **R**eal-time
- **I**ntelligent
- **S**mart
- **P**latform

### Tagline
"AI-Powered Technical Interviews Made Simple"

---

## Logo Design

### Logo Components

#### 1. **Icon Design**
- **Shape**: Rounded square with gradient background
- **Symbol**: Stylized "C" letter with a center dot
- **Meaning**: 
  - The "C" represents CRISP
  - The center dot symbolizes precision and focus
  - The open curve suggests communication and interaction

#### 2. **Color Palette**

**Primary Colors:**
- **Blue**: `#3B82F6` (Primary Blue)
- **Cyan**: `#06B6D4` (Accent Cyan)
- **Gradient**: `from-blue-500 via-cyan-500 to-blue-600`

**Secondary Colors:**
- **Gray-800**: `#1F2937` (Text)
- **Gray-600**: `#4B5563` (Secondary Text)
- **Gray-500**: `#6B7280` (Tertiary Text)

**Accent Colors:**
- **Green**: `#10B981` (Success/Easy)
- **Orange**: `#F59E0B` (Warning/Medium)
- **Red**: `#EF4444` (Error/Hard)

#### 3. **Typography**

**Brand Name:**
- **Font Weight**: Bold (700)
- **Style**: Gradient text (blue to cyan)
- **Transform**: Uppercase

**Tagline:**
- **Font Size**: 12px (xs)
- **Color**: Gray-500
- **Weight**: Medium (500)
- **Spacing**: Wide tracking

---

## Logo Variations

### Size Variants
```jsx
<Logo size="sm" />   // 32px - Small icons
<Logo size="md" />   // 48px - Standard use
<Logo size="lg" />   // 64px - Headers
<Logo size="xl" />   // 96px - Hero sections
```

### Display Options
```jsx
<Logo showText={true} />   // Logo + Brand name
<Logo showText={false} />  // Icon only
```

---

## Usage Guidelines

### Where to Use the Logo

#### 1. **Home Page**
- Size: `xl`
- Show Text: `true`
- Position: Center, hero section

#### 2. **Candidate Page**
- Size: `md`
- Show Text: `true`
- Position: Top center header

#### 3. **Interviewer Dashboard**
- Size: `md`
- Show Text: `false`
- Position: Top left with title

#### 4. **Loading Screens**
- Size: `lg`
- Show Text: `true`
- Position: Center

#### 5. **Emails/Documents**
- Size: `md` or `lg`
- Show Text: `true`
- Format: PNG export

---

## Visual Identity

### Design Principles

1. **Modern & Professional**
   - Clean lines
   - Ample white space
   - Gradient accents

2. **Tech-Forward**
   - Blue/cyan color scheme
   - Rounded corners
   - Subtle shadows

3. **Trustworthy**
   - Consistent branding
   - Professional typography
   - Clear hierarchy

### UI Elements

**Cards:**
- Border radius: 8-12px
- Shadow: Soft, layered
- Hover: Slight lift effect

**Buttons:**
- Primary: Gradient blue-cyan
- Secondary: Outlined
- Hover: Scale 105%

**Icons:**
- Library: Lucide React
- Style: Outline/stroke
- Size: Consistent with text

---

## Brand Voice

### Tone
- **Professional** yet approachable
- **Intelligent** but not intimidating
- **Helpful** and supportive
- **Confident** in capabilities

### Messaging

**For Candidates:**
- "Complete your technical assessment with confidence"
- "Smart interviews, fair evaluation"
- "Your skills, evaluated intelligently"

**For Interviewers:**
- "Monitor and evaluate with precision"
- "AI-powered candidate insights"
- "Make informed hiring decisions"

---

## File Structure

### Logo Component
```
src/components/Logo.jsx
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `showText`: boolean
- `className`: string (additional classes)

### Usage Example
```jsx
import Logo from '../components/Logo';

// Full logo with text
<Logo size="xl" showText={true} />

// Icon only
<Logo size="md" showText={false} />

// With custom classes
<Logo size="lg" showText={true} className="mb-4" />
```

---

## Brand Assets

### Logo Exports (Future)
- `logo-full.svg` - Full logo with text
- `logo-icon.svg` - Icon only
- `logo-full.png` - PNG version (various sizes)
- `logo-icon.png` - Icon PNG (16x16, 32x32, 64x64, 128x128)

### Favicon
- Current: Vite default
- Recommended: Custom CRISP icon
- Sizes: 16x16, 32x32, 48x48

---

## Social Media

### Profile Images
- Use: Icon only logo
- Background: White or gradient
- Size: 400x400px minimum

### Cover Images
- Include: Full logo + tagline
- Background: Gradient or branded
- Size: Platform-specific

### Post Templates
- Header: CRISP logo
- Colors: Brand palette
- Font: System fonts (consistent)

---

## Print Materials

### Business Cards
- Front: Logo + Name
- Back: Tagline + Contact

### Letterhead
- Top: Logo (left) + Contact (right)
- Footer: Tagline

### Presentations
- Title slide: Large logo + tagline
- Content slides: Small logo (corner)

---

## Digital Presence

### Website
- Favicon: CRISP icon
- Title: "CRISP - AI Interview Assistant"
- Meta description: Include brand name

### Email Signatures
```
[CRISP Logo]
Your Name
Position
CRISP - AI Interview Assistant
email@example.com
```

---

## Don'ts

❌ Don't stretch or distort the logo  
❌ Don't change the color scheme  
❌ Don't add effects (drop shadow, glow)  
❌ Don't rotate the logo  
❌ Don't use low-resolution versions  
❌ Don't place on busy backgrounds  
❌ Don't modify the typography  

---

## Dos

✅ Maintain aspect ratio  
✅ Use approved color variations  
✅ Ensure adequate spacing  
✅ Use high-resolution assets  
✅ Place on clean backgrounds  
✅ Follow size guidelines  
✅ Keep consistent across platforms  

---

## Version History

**v2.1.0** - September 30, 2025
- Initial CRISP branding
- Logo component created
- Brand guidelines established
- Applied across all pages

---

## Contact

For brand-related questions or custom logo requests:
- Check: `src/components/Logo.jsx`
- Documentation: This file
- Updates: Version control

---

**CRISP** - Making technical interviews intelligent, fair, and efficient.
