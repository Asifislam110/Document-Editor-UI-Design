export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'mcq' | 'short' | 'long' | 'mixed';
  content: string;
}

export const templates: Template[] = [
  // TABLE LAYOUT TEMPLATES - MCQ Style 1: Standard Table with Sr#, Questions, and Options in Columns
  {
    id: 'mcq-table-standard',
    name: 'MCQ Table - Standard (English)',
    description: 'Professional table layout with Sr#, Questions, and option columns (A, B, C, D)',
    category: 'mcq',
    content: `<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 12pt; line-height: 1.6;" border="1">
  <thead>
    <tr style="background-color: #f5f5f5;">
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 8%; font-weight: bold;">Sr #<br>No.</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 35%; font-weight: bold;">Questions</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">A</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">B</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">C</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">D</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">1</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>Transition temperature of Sulphur is:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">13.2°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">95.5°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">128°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">None</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">2</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>When water freezes, its volume increases:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">10%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">09%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">15%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">18%</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">3</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>Acetone and chloroform are soluble in each other due to:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Intermolecular hydrogen bonding</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Dipole-dipole interaction</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Instantaneous dipoles</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">All of these</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">4</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>Allotropy is the property of:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Compound</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Element</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Atom</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Mixture</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">5</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>Which is Pseudo solid?</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">CaF<sub>2</sub></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">Glass</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">NaCl</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">CaCl<sub>2</sub></td>
    </tr>
  </tbody>
</table>`
  },
  
  // TABLE LAYOUT - MCQ Style 2: Horizontal Layout (Question on Left, Options in Row)
  {
    id: 'mcq-table-horizontal',
    name: 'MCQ Table - Horizontal (English)',
    description: 'Horizontal layout with question on left and options (A), (B), (C), (D) in row',
    category: 'mcq',
    content: `<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 11pt; line-height: 1.5; margin-bottom: 2px;" border="1">
  <tr>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 4%; text-align: center; vertical-align: top; font-weight: bold;">1.</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 55%; vertical-align: top;">
      <strong>The resultant magnitude of 6N. Force acting at right angle is 8N. Force is:</strong>
    </td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(A)</strong> 2N</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(B)</strong> 14N</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(C)</strong> 8N</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(D)</strong> 10N</td>
  </tr>
</table>
<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 11pt; line-height: 1.5; margin-bottom: 2px;" border="1">
  <tr>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 4%; text-align: center; vertical-align: top; font-weight: bold;">2.</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 55%; vertical-align: top;">
      <strong>Position vector of a point P(a, b, c) in yz-plane is given by:</strong>
    </td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(A)</strong> r⃗ = aî + bĵ</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(B)</strong> r⃗ = aî + ck̂</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(C)</strong> r⃗ = bĵ + ck̂</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(D)</strong> r⃗ = aî + bĵ + ck̂</td>
  </tr>
</table>
<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 11pt; line-height: 1.5; margin-bottom: 2px;" border="1">
  <tr>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 4%; text-align: center; vertical-align: top; font-weight: bold;">3.</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 55%; vertical-align: top;">
      <strong>i.(j×k) is equal to:</strong>
    </td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(A)</strong> k</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(B)</strong> 1</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(C)</strong> 2</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(D)</strong> 0</td>
  </tr>
</table>
<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 11pt; line-height: 1.5; margin-bottom: 2px;" border="1">
  <tr>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 4%; text-align: center; vertical-align: top; font-weight: bold;">4.</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 55%; vertical-align: top;">
      <strong>If |a⃗+b⃗| = |a⃗-b⃗|, then angle between a⃗ and b⃗ is:</strong>
    </td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(A)</strong> 0°</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(B)</strong> 45°</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(C)</strong> 90°</td>
    <td style="border: 1px solid #000; padding: 10px 12px; width: 10.25%; text-align: center; vertical-align: middle;"><strong>(D)</strong> 180°</td>
  </tr>
</table>`
  },

  // TABLE LAYOUT - Dual Language (English/Urdu Side by Side)
  {
    id: 'mcq-table-dual',
    name: 'MCQ Table - Dual Language',
    description: 'Dual language table with English on left and Urdu on right',
    category: 'mcq',
    content: `<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 11pt; line-height: 1.6;" border="1">
  <tr>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold;">1.</td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle;">
      Which metals are electropositive:<br>
      <span style="margin-left: 20px;">All of these <sub>2</sub>H<sub>2</sub> <strong>(D)</strong></span><br>
      <span style="margin-left: 20px;">Coinage metal کرنسی کی دھات <strong>(C)</strong></span><br>
      <span style="margin-left: 20px;">Ordinary metals روزمرّہ <strong>(B)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle; text-align: right; direction: rtl;">
      <span style="margin-left: 20px;">کون سی دھاتیں الیکٹرو پازیٹیو ہیں:</span><br>
      <span style="margin-left: 20px;">Alkali metals الکلی میٹلز <strong>(A)</strong></span><br>
      <span style="margin-left: 20px;">یہ سب <strong>(D)</strong></span><br>
      <span style="margin-left: 20px;">سکّوں کی دھات <strong>(C)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold; direction: rtl;">۱</td>
  </tr>
  <tr>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold;">2.</td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle;">
      Attaining two electrons in the valence shell is called:<br>
      <span style="margin-left: 20px;">All of these <sub>2</sub>H<sub>2</sub> <strong>(D)</strong></span><br>
      <span style="margin-left: 20px;">Octet rule آکٹیٹ رول <strong>(C)</strong></span><br>
      <span style="margin-left: 20px;">Triplet rule ٹرپلیٹ <strong>(B)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle; text-align: right; direction: rtl;">
      <span style="margin-left: 20px;">والینس شیل میں دو الیکٹرانز کا حاصل کرنا کہلاتا ہے:</span><br>
      <span style="margin-left: 20px;">ڈپلیٹ رول Duplet rule <strong>(A)</strong></span><br>
      <span style="margin-left: 20px;">والنسی میں دو الیکٹرانز <strong>(A)</strong></span><br>
      <span style="margin-left: 20px;">یہ سب <strong>(D)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold; direction: rtl;">۲</td>
  </tr>
  <tr>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold;">3.</td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle;">
      Nitrogen molecules contains:<br>
      <span style="margin-left: 20px;">Triple covalent bond کوویلنٹ <strong>(D)</strong></span><br>
      <span style="margin-left: 20px;">Double covalent bond کوویلنٹ <strong>(C)</strong></span><br>
      <span style="margin-left: 20px;">Single covalent bond کوویلنٹ <strong>(B)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 47%; vertical-align: middle; text-align: right; direction: rtl;">
      <span style="margin-left: 20px;">نائٹروجن کے مالیکیول پر مشتمل ہوتے ہیں:</span><br>
      <span style="margin-left: 20px;">Polar covalent bond پولر <strong>(A)</strong></span><br>
      <span style="margin-left: 20px;">تین کوویلنٹ بانڈ <strong>(D)</strong></span><br>
      <span style="margin-left: 20px;">دوہرا کوویلنٹ بانڈ <strong>(C)</strong></span>
    </td>
    <td style="border: 1px solid #000; padding: 8px 10px; width: 3%; text-align: center; vertical-align: middle; font-weight: bold; direction: rtl;">۳</td>
  </tr>
</table>`
  },

  // URDU VERSION - Standard Table
  {
    id: 'mcq-table-urdu',
    name: 'MCQ Table - Urdu (RTL)',
    description: 'Professional Urdu table layout with RTL support',
    category: 'mcq',
    content: `<table style="width: 100%; border-collapse: collapse; border: 2px solid #000; font-size: 12pt; line-height: 1.8; direction: rtl; text-align: right;" border="1">
  <thead>
    <tr style="background-color: #f5f5f5;">
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">د</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">ج</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">ب</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 14.25%; font-weight: bold;">الف</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 35%; font-weight: bold;">سوالات</th>
      <th style="border: 1px solid #000; padding: 8px 12px; text-align: center; width: 8%; font-weight: bold;">نمبر شمار</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">کوئی نہیں</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">128°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">95.5°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">13.2°C</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>سلفر کا منتقلی درجہ حرارت ہے:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">۱</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">18%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">15%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">09%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">10%</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>جب پانی منجمد ہوتا ہے تو اس کا حجم بڑھ جاتا ہے:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">۲</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">یہ سب</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">فوری ڈائی پولز</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">ڈائی پول تعامل</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">بین سالماتی ہائیڈروجن بانڈنگ</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>ایسیٹون اور کلوروفارم ایک دوسرے میں حل پذیر ہیں:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">۳</td>
    </tr>
    <tr>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">مرکب</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">ایٹم</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">عنصر</td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">کمپاؤنڈ</td>
      <td style="border: 1px solid #000; padding: 8px 12px; vertical-align: middle;"><strong>ایلوٹروپی کی خاصیت ہے:</strong></td>
      <td style="border: 1px solid #000; padding: 8px 12px; text-align: center; vertical-align: middle;">۴</td>
    </tr>
  </tbody>
</table>`
  },

  // Original templates kept for compatibility
  {
    id: 'mcq-bordered',
    name: 'MCQs with Borders',
    description: 'Multiple choice questions with individual borders',
    category: 'mcq',
    content: `<div style="border: 1px solid #333; padding: 15px; margin-bottom: 15px;">
<strong>Q1.</strong> What is the capital of France?<br><br>
<div style="margin-left: 20px;">
  A) London<br>
  B) Berlin<br>
  C) Paris<br>
  D) Madrid
</div>
</div>

<div style="border: 1px solid #333; padding: 15px; margin-bottom: 15px;">
<strong>Q2.</strong> Which planet is known as the Red Planet?<br><br>
<div style="margin-left: 20px;">
  A) Venus<br>
  B) Mars<br>
  C) Jupiter<br>
  D) Saturn
</div>
</div>

<div style="border: 1px solid #333; padding: 15px; margin-bottom: 15px;">
<strong>Q3.</strong> What is 2 + 2?<br><br>
<div style="margin-left: 20px;">
  A) 3<br>
  B) 4<br>
  C) 5<br>
  D) 6
</div>
</div>`
  },
  {
    id: 'mcq-clean',
    name: 'MCQs without Borders',
    description: 'Clean MCQ layout without borders',
    category: 'mcq',
    content: `<strong>Q1.</strong> What is the capital of France?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 20px;">
  A) London<br>
  B) Berlin<br>
  C) Paris<br>
  D) Madrid
</div>

<strong>Q2.</strong> Which planet is known as the Red Planet?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 20px;">
  A) Venus<br>
  B) Mars<br>
  C) Jupiter<br>
  D) Saturn
</div>

<strong>Q3.</strong> What is 2 + 2?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 20px;">
  A) 3<br>
  B) 4<br>
  C) 5<br>
  D) 6
</div>`
  },
  {
    id: 'mcq-inline',
    name: 'Inline MCQs',
    description: 'Compact horizontal MCQ layout',
    category: 'mcq',
    content: `<strong>Q1.</strong> What is the capital of France? &nbsp;&nbsp; A) London &nbsp; B) Berlin &nbsp; C) Paris &nbsp; D) Madrid<br><br>

<strong>Q2.</strong> Which planet is known as the Red Planet? &nbsp;&nbsp; A) Venus &nbsp; B) Mars &nbsp; C) Jupiter &nbsp; D) Saturn<br><br>

<strong>Q3.</strong> What is 2 + 2? &nbsp;&nbsp; A) 3 &nbsp; B) 4 &nbsp; C) 5 &nbsp; D) 6<br><br>`
  },
  {
    id: 'short-answer',
    name: 'Short Answer Questions',
    description: 'Questions with space for short answers',
    category: 'short',
    content: `<strong>Q1.</strong> Define photosynthesis.<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 30px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>

<strong>Q2.</strong> What is the speed of light?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 30px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>

<strong>Q3.</strong> Name three primary colors.<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 30px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>`
  },
  {
    id: 'long-answer',
    name: 'Long Answer Questions',
    description: 'Questions with extended answer space',
    category: 'long',
    content: `<strong>Q1.</strong> Explain the process of cellular respiration in detail. (10 marks)<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 40px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>

<strong>Q2.</strong> Discuss the importance of renewable energy sources. (10 marks)<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 40px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>`
  },
  {
    id: 'dual-language',
    name: 'Dual Language Layout',
    description: 'Side-by-side English and Urdu',
    category: 'mixed',
    content: `<table style="width: 100%; border-collapse: collapse;" border="1">
  <tr>
    <td style="width: 50%; padding: 10px; vertical-align: top;">
      <strong>Q1.</strong> What is the capital of France?<br><br>
      A) London<br>
      B) Berlin<br>
      C) Paris<br>
      D) Madrid
    </td>
    <td style="width: 50%; padding: 10px; vertical-align: top; text-align: right; direction: rtl;">
      <strong>سوال ۱:</strong> فرانس کا دارالحکومت کیا ہے؟<br><br>
      الف) لندن<br>
      ب) برلن<br>
      ج) پیرس<br>
      د) میڈرڈ
    </td>
  </tr>
</table>
<br>
<table style="width: 100%; border-collapse: collapse;" border="1">
  <tr>
    <td style="width: 50%; padding: 10px; vertical-align: top;">
      <strong>Q2.</strong> Which planet is known as the Red Planet?<br><br>
      A) Venus<br>
      B) Mars<br>
      C) Jupiter<br>
      D) Saturn
    </td>
    <td style="width: 50%; padding: 10px; vertical-align: top; text-align: right; direction: rtl;">
      <strong>سوال ۲:</strong> کون سا سیارہ سرخ سیارہ کہلاتا ہے؟<br><br>
      الف) زہرہ<br>
      ب) مریخ<br>
      ج) مشتری<br>
      د) زحل
    </td>
  </tr>
</table>`
  },
  {
    id: 'exam-header',
    name: 'Full Exam Paper with Header',
    description: 'Complete exam paper template with header',
    category: 'mixed',
    content: `<div style="text-align: center; border-bottom: 2px solid #000; padding-bottom: 15px; margin-bottom: 20px;">
  <h2 style="margin: 0;">SAMPLE UNIVERSITY</h2>
  <h3 style="margin: 5px 0;">Final Examination - Fall 2025</h3>
  <p style="margin: 5px 0;"><strong>Subject:</strong> General Knowledge &nbsp;&nbsp;&nbsp; <strong>Time:</strong> 3 Hours &nbsp;&nbsp;&nbsp; <strong>Max Marks:</strong> 100</p>
</div>

<div style="margin-bottom: 20px; padding: 10px; background-color: #f0f0f0;">
  <strong>Instructions:</strong>
  <ul style="margin: 5px 0;">
    <li>Attempt all questions</li>
    <li>Write clearly and legibly</li>
    <li>No use of calculators allowed</li>
  </ul>
</div>

<h3>Section A: Multiple Choice Questions (30 marks)</h3>

<strong>Q1.</strong> What is the capital of France?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 20px;">
  A) London &nbsp;&nbsp; B) Berlin &nbsp;&nbsp; C) Paris &nbsp;&nbsp; D) Madrid
</div>

<strong>Q2.</strong> Which planet is known as the Red Planet?<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 20px;">
  A) Venus &nbsp;&nbsp; B) Mars &nbsp;&nbsp; C) Jupiter &nbsp;&nbsp; D) Saturn
</div>

<h3 style="margin-top: 30px;">Section B: Short Answer Questions (40 marks)</h3>

<strong>Q1.</strong> Define photosynthesis. (5 marks)<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 30px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>

<h3 style="margin-top: 30px;">Section C: Long Answer Questions (30 marks)</h3>

<strong>Q1.</strong> Explain the process of cellular respiration in detail. (15 marks)<br>
<div style="margin-left: 20px; margin-top: 8px; margin-bottom: 40px;">
  Ans: _____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________<br>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;_____________________________________________
</div>`
  }
];