# ExamPaper Pro - Professional Document Editor

A modern, high-performance web-based document editor inspired by BeeFree.io, specifically designed for exam paper and document printing applications.

## 🚀 Quick Start

1. **Landing Page**: Click "Start Creating" to open the editor
2. **Default Template**: MCQ Table - Standard (English) loads automatically
3. **Edit Content**: Click on any table cell to edit
4. **Switch Templates**: Use right sidebar "Layout Templates" section
5. **Customize**: Adjust fonts, spacing, margins from sidebar panels
6. **Export**: Print or save as PDF using toolbar buttons

---

## ✨ Key Features

### 📋 Professional MCQ Templates

#### 1. MCQ Table - Standard (English)
- Professional table with Sr#, Questions, and 4 option columns
- Perfect for Chemistry, Biology, General Knowledge
- Print-optimized with clean borders
- 5 sample questions included

#### 2. MCQ Table - Horizontal (English)  
- Question on left, options in horizontal row
- Compact design for Physics/Mathematics
- Each question in separate table
- Format: (A), (B), (C), (D)

#### 3. MCQ Table - Dual Language
- Side-by-side English and Urdu
- Synchronized question numbering
- Full RTL support for Urdu
- Perfect for bilingual exams

#### 4. MCQ Table - Urdu (RTL)
- Complete Urdu layout with RTL direction
- Urdu numerals (۱، ۲، ۳، ۴)
- Headers: نمبر شمار | سوالات | الف | ب | ج | د
- Higher line-height for readability

### 🎨 Professional UI

#### Compact Toolbar (44px)
- **History**: Undo, Redo
- **Text Formatting**: Bold, Italic, Underline, Strikethrough, Superscript, Subscript
- **Text Tools**: Color picker, Highlighter
- **Alignment**: Left, Center, Right, Justify
- **Lists**: Bulleted, Numbered
- **Insert**: Link, Image, Table
- **Settings**: Language, Paper size, Zoom

#### Smart Properties Sidebar (320px)
- **Paper Settings**: Size, orientation, margins, borders
- **Typography**: Font family, size, line height, letter spacing
- **Layout Templates**: All templates with visual selection
- **Components**: Header, footer, images, tables, watermarks
- **Branding**: Background color, watermark text
- **Advanced**: Zoom, grid, guides

#### Template Selection
- ✅ **Active State**: Blue border + checkmark icon
- ✅ **Hover Effect**: Smooth blue accent transitions
- ✅ **One-Click Apply**: Instant template switching
- ✅ **Visual Feedback**: Clear indication of current template
- ✅ **Default Open**: Templates accordion expanded by default

### 🖨️ Print-Perfect Output

- **WYSIWYG**: What you see is exactly what prints
- **Table Borders**: Clean, professional 2px outer borders
- **Cell Spacing**: Optimized padding and alignment
- **Font Rendering**: Consistent across browsers
- **Page Breaks**: Automatic handling for multi-page documents
- **A4/Letter**: Accurate paper dimensions

### 🌍 Multi-Language Support

- **English (LTR)**: Left-to-right layout
- **Urdu (RTL)**: Right-to-left with proper text direction
- **Arabic (RTL)**: Arabic script support
- **Dual Language**: Side-by-side bilingual layouts

---

## 🎯 Use Cases

### Education Sector
- ✅ Exam papers for schools and universities
- ✅ Quiz generation with multiple layouts
- ✅ Assignment templates
- ✅ Test papers with professional formatting

### Professional Documents
- ✅ Official forms and documents
- ✅ Multi-language certificates
- ✅ Formal letters with branding
- ✅ Reports and assessments

### Print Shops
- ✅ Quick document formatting
- ✅ Template-based production
- ✅ Custom branding options
- ✅ Batch processing ready

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + S` | Save document |
| `Ctrl + P` | Print document |
| `Ctrl + Z` | Undo |
| `Ctrl + Y` | Redo |
| `Ctrl + B` | Bold text |
| `Ctrl + I` | Italic text |
| `Ctrl + U` | Underline text |
| `Ctrl + K` | Insert link |
| `Ctrl + L` | Align left |
| `Ctrl + E` | Align center |
| `Ctrl + R` | Align right |
| `Ctrl + +` | Zoom in |
| `Ctrl + -` | Zoom out |
| `Ctrl + 0` | Reset zoom |

---

## 🛠️ Tech Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.12
- **Animations**: Motion (Framer Motion) 12.23.24
- **UI Components**: Radix UI
- **Icons**: Lucide React 0.487.0
- **Language**: TypeScript 5.7.3

---

## 📁 Project Structure

```
src/
├── app/
│   ├── App.tsx                          # Main router
│   └── components/
│       ├── LandingPage.tsx              # Marketing page
│       ├── Editor.tsx                   # Editor container
│       └── editor/
│           ├── Toolbar.tsx              # Top toolbar (44px)
│           ├── PropertiesSidebar.tsx    # Right sidebar (320px)
│           ├── PaperCanvas.tsx          # Main editing area
│           ├── ModeSwitch.tsx           # Edit/Preview toggle
│           ├── ShortcutsGuide.tsx       # Keyboard shortcuts
│           ├── WelcomeTooltip.tsx       # First-time user guide
│           └── templates.ts             # Template definitions
└── styles/
    ├── theme.css                        # Design tokens
    ├── tailwind.css                     # Tailwind config
    └── print.css                        # Print styles
```

---

## 🎨 Customization Guide

### Adding New Templates

1. **Edit** `src/app/components/editor/templates.ts`
2. **Add** new template object to array:

```typescript
{
  id: 'unique-template-id',
  name: 'Template Name',
  description: 'Brief description',
  category: 'mcq' | 'short' | 'long' | 'mixed',
  content: `<table style="...">...</table>`
}
```

3. **Template** will automatically appear in sidebar

### Customizing Fonts

1. **Toolbar**: Select from 6 built-in fonts
2. **Custom Font**: Add to font family dropdown in PropertiesSidebar.tsx
3. **Import**: Add font import to `/src/styles/fonts.css`

### Changing Default Template

Edit `Editor.tsx`:

```typescript
const defaultTemplate = templates.find(t => t.id === 'your-template-id');
```

---

## 📊 Template Specifications

### MCQ Table - Standard

```
Column Widths:
├─ Sr #: 8%
├─ Questions: 35%
├─ Option A: 14.25%
├─ Option B: 14.25%
├─ Option C: 14.25%
└─ Option D: 14.25%

Styling:
├─ Border: 2px solid #000 (outer)
├─ Border: 1px solid #000 (inner)
├─ Padding: 8px 12px
├─ Font Size: 12pt
└─ Line Height: 1.6
```

### MCQ Table - Horizontal

```
Column Widths:
├─ Question Number: 4%
├─ Question Text: 55%
├─ Option A: 10.25%
├─ Option B: 10.25%
├─ Option C: 10.25%
└─ Option D: 10.25%

Features:
├─ Each question in separate table
├─ 2px margin between tables
├─ Options: (A), (B), (C), (D)
└─ Compact vertical spacing
```

### MCQ Table - Dual Language

```
Column Widths:
├─ English Number: 3%
├─ English Content: 47%
├─ Urdu Content: 47% (RTL)
└─ Urdu Number: 3%

Features:
├─ LTR for English column
├─ RTL for Urdu column
├─ Synchronized numbering
└─ Both formats in one table
```

---

## 🚀 Performance

### Optimizations Applied

- ✅ **Component Memoization**: React.memo on heavy components
- ✅ **Efficient Re-renders**: Proper dependency arrays
- ✅ **Lazy Loading**: Dynamic imports for large components
- ✅ **CSS Optimization**: Tailwind JIT compilation
- ✅ **Animation Performance**: GPU-accelerated transforms
- ✅ **Content Updates**: Smart diffing for innerHTML changes

### Metrics

- **Initial Load**: < 1s
- **Template Switch**: Instant
- **Typing Latency**: < 16ms (60fps)
- **Print Generation**: < 500ms
- **Bundle Size**: Optimized with code splitting

---

## 📱 Responsive Design

### Desktop (> 1024px)
- Full toolbar with all icons
- Sidebar always visible
- Optimal editing experience

### Tablet (640px - 1024px)
- Toolbar with horizontal scroll
- Toggleable sidebar
- Touch-friendly controls

### Mobile (< 640px)
- Compact toolbar
- Collapsible sidebar
- Mobile-optimized buttons

---

## 🎓 Documentation

### Complete Guides

1. **DOCUMENTATION.md** - Full system documentation
2. **MCQ_TEMPLATES_GUIDE.md** - Template usage guide
3. **FIXES_APPLIED.md** - Recent improvements
4. **TOOLBAR_REDESIGN.md** - Toolbar specifications

### API Reference

Templates can be populated from backend:

```typescript
interface MCQQuestion {
  id: number;
  srNo: number;
  question: string;
  questionUrdu?: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer?: 'A' | 'B' | 'C' | 'D';
}

// Fetch from API
const questions = await fetch('/api/questions');
const html = generateTableTemplate(questions);
```

---

## 🔮 Roadmap

### Planned Features

- [ ] Real-time collaboration
- [ ] Cloud storage integration
- [ ] Advanced table editor with drag-resize
- [ ] Math equation support (LaTeX)
- [ ] Image upload and editing
- [ ] Version history
- [ ] Comments and annotations
- [ ] Export to DOCX
- [ ] Template marketplace
- [ ] Circle/Bracket option styles
- [ ] Fill-in-the-blanks layouts
- [ ] True/False formats
- [ ] Matching questions layout

---

## 🐛 Troubleshooting

### Templates Not Showing
- **Solution**: Ensure templates.ts is imported in PropertiesSidebar.tsx
- **Check**: Accordion defaultValue includes 'templates'

### Content Not Updating
- **Solution**: Clear browser cache
- **Check**: PaperCanvas useEffect dependencies

### Print Issues
- **Solution**: Enable "Background graphics" in print settings
- **Check**: print.css is loaded

### Font Not Applying
- **Solution**: Select text and apply from toolbar
- **Check**: Font family is in dropdown list

---

## 📄 License

This project is built for educational and professional use.

---

## 💡 Tips & Tricks

### For Best Print Results
1. Use A4 paper size for most documents
2. Keep margins at 25mm for standard printing
3. Use 11-12pt font size for readability
4. Enable "Background graphics" in browser print dialog

### For Bilingual Documents
1. Use "MCQ Table - Dual Language" template
2. Adjust line height to 1.8 for Urdu text
3. Test print preview before final print

### For Professional Appearance
1. Enable page borders for formal documents
2. Add watermark for draft/confidential documents
3. Use consistent font throughout
4. Keep table borders at 2px for clean look

---

## 🙏 Credits

Built with modern web technologies and inspired by leading document editors.

**Special Features:**
- Professional table-based layouts
- Multi-language RTL/LTR support
- Print-perfect rendering
- Intuitive template system

---

## 📞 Support

For questions or issues:
1. Check DOCUMENTATION.md
2. Review MCQ_TEMPLATES_GUIDE.md
3. See FIXES_APPLIED.md for recent changes

---

**Version**: 2.0.0  
**Last Updated**: December 2024  
**Status**: Production Ready ✅

---

Made with ❤️ for education excellence
