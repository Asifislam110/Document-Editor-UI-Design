# MCQ Table Templates Guide

## Overview

This guide explains the new professional table-based MCQ templates designed for exam paper printing. All templates are optimized for print, support multiple languages (English, Urdu, Arabic), and are fully customizable.

---

## 📋 Available MCQ Table Templates

### 1. MCQ Table - Standard (English)

**Template ID:** `mcq-table-standard`

**Layout Structure:**
```
┌─────────┬──────────────────┬──────┬──────┬──────┬──────┐
│ Sr #    │    Questions     │  A   │  B   │  C   │  D   │
│ No.     │                  │      │      │      │      │
├─────────┼──────────────────┼──────┼──────┼──────┼──────┤
│    1    │ Question text... │ Opt1 │ Opt2 │ Opt3 │ Opt4 │
└─────────┴──────────────────┴──────┴──────┴──────┴──────┘
```

**Features:**
- Professional header row with light gray background
- Sr# column: 8% width
- Questions column: 35% width
- Option columns (A, B, C, D): 14.25% width each
- 2px solid outer border, 1px solid inner borders
- Centered headers, left-aligned questions, centered options
- Perfect for Chemistry, Biology, General Knowledge subjects

**Customization:**
- Font size: Default 12pt (adjustable from toolbar)
- Line height: 1.6 (adjustable)
- Cell padding: 8px 12px
- Border style: Solid black

**Example Questions Included:**
- Transition temperature of Sulphur
- Water freezing volume increase
- Acetone and chloroform solubility
- Allotropy property
- Pseudo solid identification

---

### 2. MCQ Table - Horizontal (English)

**Template ID:** `mcq-table-horizontal`

**Layout Structure:**
```
┌────┬─────────────────────────────┬─────────┬─────────┬─────────┬─────────┐
│ 1. │ Question text goes here...  │ (A) Opt │ (B) Opt │ (C) Opt │ (D) Opt │
└────┴─────────────────────────────┴─────────┴─────────┴─────────┴─────────┘
```

**Features:**
- Each question in its own table (2px margin-bottom for separation)
- Question number: 4% width
- Question column: 55% width
- Option columns: 10.25% width each
- Options formatted with parentheses: (A), (B), (C), (D)
- Compact design ideal for Physics and Mathematics
- Better for questions with shorter options

**Customization:**
- Font size: Default 11pt
- Line height: 1.5
- Cell padding: 10px 12px
- 2px solid borders for clear separation

**Example Questions Included:**
- Force vector calculations
- Position vector in yz-plane
- Cross product operations
- Vector magnitude problems
- Work done calculations

---

### 3. MCQ Table - Dual Language

**Template ID:** `mcq-table-dual`

**Layout Structure:**
```
┌────┬──────────────────────┬──────────────────────┬────┐
│ 1. │  English Question    │   اردو سوال          │ ۱  │
│    │  English Options     │   اردو اختیارات      │    │
└────┴──────────────────────┴──────────────────────┴────┘
```

**Features:**
- Four-column design for bilingual exams
- English number (left): 3% width
- English content: 47% width (LTR)
- Urdu content: 47% width (RTL, right-aligned)
- Urdu number (right): 3% width (with Urdu numerals ۱، ۲، ۳)
- Automatic RTL text direction for Urdu column
- Synchronized question numbering on both sides
- Perfect for BISE (Board of Intermediate and Secondary Education) papers

**Customization:**
- Font size: Default 11pt
- Line height: 1.6
- Cell padding: 8px 10px
- Supports subscript/superscript for chemistry formulas

**Example Questions Included:**
- Electropositive metals (both languages)
- Electron configuration (both languages)
- Chemical bonding concepts (both languages)

---

### 4. MCQ Table - Urdu (RTL)

**Template ID:** `mcq-table-urdu`

**Layout Structure:**
```
┌──────┬─────────┬──────┬──────┬──────┬──────┬────────────┐
│   د  │    ج    │   ب  │  الف │ سوالات│ نمبر شمار │
├──────┼─────────┼──────┼──────┼──────┼────────────┤
│ Opt4 │  Opt3   │ Opt2 │ Opt1 │ Question  │     ۱      │
└──────┴─────────┴──────┴──────┴──────┴────────────┘
```

**Features:**
- Complete RTL (Right-to-Left) layout
- Headers in Urdu: نمبر شمار، سوالات، الف، ب، ج، د
- Column order reversed for RTL reading
- Urdu numerals for question numbers: ۱، ۲، ۳، ۴
- Header background: Light gray (#f5f5f5)
- Number column: 8% width
- Questions: 35% width
- Options: 14.25% each

**Customization:**
- Font size: Default 12pt
- Line height: 1.8 (taller for Urdu readability)
- Cell padding: 8px 12px
- Text-align: right (for RTL)
- Direction: rtl (applied to table)

**Example Questions Included:**
- سلفر کا منتقلی درجہ حرارت (Transition temperature)
- پانی کی منجمد (Water freezing)
- ایسیٹون اور کلوروفارم (Acetone and chloroform)
- ایلوٹروپی کی خاصیت (Allotropy property)

---

## 🎨 Customization Options

### Global Customizations (Via Toolbar)

1. **Font Family**
   - System UI
   - Georgia
   - Times New Roman
   - Arial
   - Courier New
   - Verdana

2. **Font Size**
   - Range: 8pt to 32pt
   - Recommended: 11-12pt for MCQs
   - Adjustable in 1pt increments

3. **Line Height**
   - Adjustable from Properties Sidebar
   - Recommended: 1.5-1.8 for readability
   - Higher values (1.8-2.0) for Urdu/Arabic

4. **Letter Spacing**
   - Range: -2 to 10
   - Default: 0
   - Increase for better readability

### Table-Specific Customizations (Manual Edit)

You can edit the inline styles directly in the content after applying a template:

```html
<!-- Adjust column widths -->
<th style="width: 10%;">Sr #</th>  <!-- Change percentage -->

<!-- Adjust padding -->
<td style="padding: 12px 15px;">Content</td>  <!-- Increase padding -->

<!-- Adjust borders -->
<table style="border: 3px solid #000;">  <!-- Thicker border -->

<!-- Adjust background -->
<tr style="background-color: #e8f4f8;">  <!-- Different color -->

<!-- Adjust text alignment -->
<td style="text-align: left;">Content</td>  <!-- Change alignment -->
```

---

## 🖨️ Print Optimization

All table templates are optimized for printing:

### Print-Friendly Features

1. **Border Collapse**
   - `border-collapse: collapse` ensures no double borders
   - Clean, professional appearance when printed

2. **Inline Styles**
   - All styles are inline to ensure consistency across browsers
   - No external CSS dependencies

3. **Proper Borders**
   - 2px solid black outer border for clear definition
   - 1px solid black inner borders for cell separation
   - Print exactly as displayed

4. **Fixed Widths**
   - Percentage-based widths prevent overflow
   - Tables stay within page margins

5. **Page Breaks**
   - Tables automatically break across pages if needed
   - Maintain structure integrity

### Print Settings Recommendations

```css
/* From print.css - already applied */
@page {
  size: A4;
  margin: 0;
}

@media print {
  table {
    page-break-inside: auto;
  }
  tr {
    page-break-inside: avoid;
    page-break-after: auto;
  }
}
```

---

## 🌍 Language Support

### English (LTR)

**Templates:** 
- MCQ Table - Standard
- MCQ Table - Horizontal

**Characteristics:**
- Left-to-right reading
- Question numbers on left
- Standard Latin alphabet
- Options: A, B, C, D

### Urdu (RTL)

**Templates:**
- MCQ Table - Urdu (RTL)
- MCQ Table - Dual Language (right column)

**Characteristics:**
- Right-to-left reading
- Question numbers on right (۱، ۲، ۳، ۴)
- Nastaliq script support
- Options: الف، ب، ج، د
- Higher line-height recommended (1.8)

### Dual Language

**Template:**
- MCQ Table - Dual Language

**Characteristics:**
- Side-by-side English and Urdu
- LTR column (left) + RTL column (right)
- Synchronized numbering
- Perfect for bilingual education systems
- Common in Pakistani examination boards

---

## 🔄 Future Template Variations

### Planned Additions

1. **Circle Style Options**
   ```
   ⓐ Option A    ⓑ Option B    ⓒ Option C    ⓓ Option D
   ```

2. **Bracket Style Options**
   ```
   [A] Option A    [B] Option B    [C] Option C    [D] Option D
   ```

3. **Checkbox Style Options**
   ```
   ☐ A) Option A    ☐ B) Option B    ☐ C) Option C    ☐ D) Option D
   ```

4. **Answer Bubble Style**
   ```
   Question 1:  ○ A  ○ B  ○ C  ○ D
   ```

5. **Colored Borders**
   - Blue borders for Section A
   - Green borders for Section B
   - Orange borders for Section C

6. **Multi-Column Options**
   ```
   Q1. Question text...
       A) Option A         C) Option C
       B) Option B         D) Option D
   ```

---

## 💾 Backend API Integration

### Data Structure for API

Templates are designed to work with this JSON structure:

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
  optionAUrdu?: string;
  optionBUrdu?: string;
  optionCUrdu?: string;
  optionDUrdu?: string;
  correctAnswer?: 'A' | 'B' | 'C' | 'D';
  marks?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  subject?: string;
  topic?: string;
}

interface ExamPaper {
  title: string;
  titleUrdu?: string;
  examDate: string;
  duration: number;
  totalMarks: number;
  instructions: string[];
  sections: Array<{
    name: string;
    questions: MCQQuestion[];
  }>;
}
```

### Example API Response

```json
{
  "title": "Chemistry Final Exam",
  "titleUrdu": "کیمسٹری آخری امتحان",
  "examDate": "2024-12-25",
  "duration": 180,
  "totalMarks": 100,
  "instructions": [
    "Attempt all questions",
    "Each question carries 1 mark",
    "No negative marking"
  ],
  "sections": [
    {
      "name": "Multiple Choice Questions",
      "questions": [
        {
          "id": 1,
          "srNo": 1,
          "question": "Transition temperature of Sulphur is:",
          "questionUrdu": "سلفر کا منتقلی درجہ حرارت ہے:",
          "optionA": "13.2°C",
          "optionB": "95.5°C",
          "optionC": "128°C",
          "optionD": "None",
          "optionAUrdu": "13.2°C",
          "optionBUrdu": "95.5°C",
          "optionCUrdu": "128°C",
          "optionDUrdu": "کوئی نہیں",
          "correctAnswer": "A",
          "marks": 1
        }
      ]
    }
  ]
}
```

### Template Generation Function (Example)

```typescript
function generateMCQTable(questions: MCQQuestion[], layout: 'standard' | 'horizontal' | 'dual' | 'urdu'): string {
  let html = '';
  
  switch(layout) {
    case 'standard':
      html = generateStandardTable(questions);
      break;
    case 'horizontal':
      html = generateHorizontalTable(questions);
      break;
    case 'dual':
      html = generateDualLanguageTable(questions);
      break;
    case 'urdu':
      html = generateUrduTable(questions);
      break;
  }
  
  return html;
}

function generateStandardTable(questions: MCQQuestion[]): string {
  let tableHTML = `
    <table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 12pt; line-height: 1.6;" border="1">
      <thead>
        <tr style="background-color: #f5f5f5;">
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 8%;">Sr #<br>No.</th>
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 35%;">Questions</th>
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%;">A</th>
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%;">B</th>
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%;">C</th>
          <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%;">D</th>
        </tr>
      </thead>
      <tbody>
  `;
  
  questions.forEach(q => {
    tableHTML += `
      <tr>
        <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">${q.srNo}</td>
        <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>${q.question}</strong></td>
        <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">${q.optionA}</td>
        <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">${q.optionB}</td>
        <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">${q.optionC}</td>
        <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">${q.optionD}</td>
      </tr>
    `;
  });
  
  tableHTML += `
      </tbody>
    </table>
  `;
  
  return tableHTML;
}
```

---

## 📝 Usage Examples

### Example 1: Applying a Template

1. Open the editor
2. Click on the Properties sidebar (right side)
3. Expand "Layout Templates" accordion
4. Click on "MCQ Table - Standard (English)"
5. Template is applied to canvas
6. Edit content directly or use toolbar to adjust styling

### Example 2: Customizing Font

1. Select text in the table
2. Use toolbar dropdown to change font family
3. Use font size selector to adjust size
4. Changes apply immediately

### Example 3: Converting to Urdu

1. Apply "MCQ Table - Standard (English)" template
2. Select all content (Ctrl+A)
3. Change language mode to "Urdu" from toolbar
4. Replace English text with Urdu text
5. Adjust line-height from sidebar if needed

### Example 4: Creating Dual Language

1. Apply "MCQ Table - Dual Language" template
2. Edit English column (left side)
3. Edit Urdu column (right side)
4. Keep question numbering synchronized
5. Print preview to verify layout

---

## 🐛 Troubleshooting

### Common Issues

**Issue: Borders not showing in print**
- Solution: Ensure browser print settings have "Background graphics" enabled

**Issue: Table overflows page**
- Solution: Adjust zoom level or decrease font size

**Issue: Urdu text showing incorrectly**
- Solution: Ensure font supports Urdu script (use System UI or Arial)

**Issue: Columns not aligned**
- Solution: Check that all `<td>` elements have consistent width percentages

**Issue: Text cut off in cells**
- Solution: Increase cell padding or adjust font size

---

## ✅ Best Practices

1. **Use appropriate template for content**
   - Standard: When options are short (1-3 words)
   - Horizontal: When options are medium length
   - Dual: For bilingual requirements

2. **Keep font sizes reasonable**
   - 11-12pt for body text
   - 10pt minimum for readability

3. **Test print preview**
   - Always check print preview before final printing
   - Verify page breaks fall at appropriate places

4. **Use consistent styling**
   - Don't mix multiple templates in one document
   - Keep formatting consistent throughout

5. **Backup content regularly**
   - Use Save button frequently
   - Export to PDF for archival

---

## 📞 Support

For additional template requests or customization needs:
- Check DOCUMENTATION.md for general editor features
- See templates.ts file for template structure
- Modify inline styles for custom layouts

---

**Last Updated:** December 2024
**Version:** 1.0.0
