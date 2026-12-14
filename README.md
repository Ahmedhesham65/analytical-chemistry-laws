# قوانين الكيمياء التحليلية

مرجع مفتوح المصدر للتركيزات والتخفيفات والمعايرات: **٤٩ قانون** في **٦ مجموعات**، كل قانون فيه الصيغة، ومعنى كل رمز بوحدته، ومثال محلول بأرقام، وحاسبة تدخل فيها أرقامك وتطلع النتيجة في المتصفح.

الموقع صفحة ثابتة واحدة، من غير أي بناء أو مكتبات أو اتصال بأي سيرفر. كل الحسابات بتتم محليًا على جهازك.

## المجموعات

| المجموعة | عدد القوانين | أمثلة |
| --- | --- | --- |
| أساسيات التركيز | ١٠ | مولارية، مولالية، % w/w و% w/v و% v/v، كسر مولي، نورماليّة، وزن مكافئ، تركيز شكلي |
| التحويل بين وحدات التركيز | ١١ | مولارية ↔ عيارية، مولارية ↔ نسبة كتلية (بكثافة)، مولارية ↔ كسر مولي، نسبة ↔ عيارية |
| الأجزاء والأثر | ٥ | ppm وppb على أساس الكتلة، ppmv، من mg/L إلى ppm، من % إلى ppm |
| تحويل وتحضير | ٦ | من كثافة + % إلى مولارية، من % w/v إلى مولارية، كتلة التحضير مع تصحيح النقاوة، تصحيح الأساس الرطب/الجاف |
| التخفيف والخلط | ٨ | C₁V₁ = C₂V₂، التركيز النهائي، معامل التخفيف، تخفيف متسلسل، تكرار التخفيف، خلط محلولين، تصحيح التخفيف |
| المعايرات | ٩ | معايرة مباشرة بالمعادلة الموزونة، عوامل التكافؤ، نورماليّة، حجم التكافؤ، معايرة رجعية، تصحيح الشاهد، نقاوة العينة، توحيد المعايِر |

## طريقة الاستخدام

1. دوّر على القانون بالعربي أو بالإنجليزي، أو اختار المجموعة من الأزرار.
2. اقرا الصيغة والمثال المحلول، وتأكد إن الرموز اللي عندك هي نفسها.
3. اكتب أرقامك في الخانات (كل خانة جانبها تعريف الرمز ووحدته) واضغط **احسب النتيجة**. زر **رجّع المثال** بيرجّع أرقام المثال.
4. الخانات بتقبل أرقام عربية وإنجليزية، والفاصلة العربية «٫» بتتعامل كعلامة عشرية.

الحاسبة بتتحقق من الأرقام: قيمة سالبة أو صفر في خانة لازم تكون موجبة، أو كتلة مذاب أكبر من كتلة المحلول، بتطلع رسالة خطأ بدل نتيجة غلط.

## التشغيل محليًا

مفيش أي خطوة بناء. افتح `index.html` في المتصفح مباشرة، أو شغّل سيرفر بسيط:

```bash
python3 -m http.server 8000
# ثم افتح http://localhost:8000
```

النشر على GitHub Pages بيشتغل من غير أي إعداد إضافي لأنه كله ملفات ثابتة.

## بنية الملفات

```
index.html      الصفحة
styles.css      كل الأنماط
chem-data.js    بيانات القوانين (٤٩ قانون) + دوال الحساب
app.js          الواجهة: البحث، المجموعات، الاختيار، الحاسبة
```

## تنبيه مهم

الأداة دي مرجع للدراسة والمراجعة والحساب السريع، **مش إجراء معمل معتمد (SOP)** ومش بديل عن الطريقة الموثقة في معملك. عوامل التكافؤ (z) ومعاملات المعادلة الموزونة إنت اللي بتحددها حسب التفاعل الفعلي ونقطة النهاية. للنتائج الرسمية اتبع الوحدات، وتصحيح الشاهد، وعدم اليقين، وطريقة التقريب في إجراء المعمل المعتمد عندك.

المراجع العلمية المستخدمة في بناء الأمثلة والوحدات: OpenStax Chemistry 2e، وDavid Harvey «Analytical Chemistry 2.1» على LibreTexts (الروابط موجودة في قسم «الوحدات والمراجع» داخل الصفحة).

## الترخيص

MIT — شوف ملف [LICENSE](LICENSE).

---

# Analytical Chemistry Laws

An open-source reference for concentration, dilution and titration calculations: **49 laws** in **6 groups**. Each law shows the formula, the meaning and unit of every symbol, a worked example, and a calculator you can type your own numbers into.

It is a single static page with no build step, no dependencies and no backend. Every calculation runs locally in your browser.

## Law groups

| Group | Laws | Examples |
| --- | --- | --- |
| Concentration basics | 10 | molarity, molality, % w/w, % w/v, % v/v, mole fraction, normality, equivalent weight, formality |
| Concentration unit conversions | 11 | molarity ↔ normality, molarity ↔ mass percent (with density), molarity ↔ mole fraction, percent ↔ normality |
| Trace and parts-per | 5 | ppm and ppb on a mass basis, ppmv, mg/L → ppm, % → ppm |
| Preparation and conversion | 6 | density + % → molarity, % w/v → molarity, mass to weigh with purity correction, wet → dry basis |
| Dilution and mixing | 8 | C₁V₁ = C₂V₂, final concentration, dilution factor, serial dilution, repeated dilution, mixing two solutions, dilution correction |
| Titrations | 9 | direct titration from the balanced equation, n-factor titration, normality titration, equivalence volume, back titration, blank correction, mass percent from titration, titrant standardization |

## How to use it

1. Search by Arabic or English term, or pick a group.
2. Read the formula and the worked example, and check that the symbols match yours.
3. Type your values (each field names its symbol and unit) and press **احسب النتيجة** (Calculate). **رجّع المثال** (Reset) restores the example values.
4. Fields accept Arabic-Indic and Western digits; the Arabic decimal separator «٫» is treated as a decimal point.

Inputs are validated: a non-positive value where a positive one is required, or a solute mass larger than the solution mass, produces an error message instead of a wrong number.

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

It deploys to GitHub Pages as-is, because everything is static.

## Files

```
index.html      the page
styles.css      all styles
chem-data.js    the 49 laws and the calculation functions
app.js          the UI: search, groups, selector, calculator
```

## Important note

This is a study, revision and quick-calculation reference. It is **not a validated laboratory SOP** and not a substitute for the documented method used in your lab. Equivalence factors (z) and stoichiometric coefficients are yours to set from the actual reaction and endpoint. For reported results, follow your method's units, blank correction, uncertainty and rounding rules.

Scientific references used for the examples and units: OpenStax Chemistry 2e, and David Harvey, *Analytical Chemistry 2.1* on LibreTexts (links are in the page's "الوحدات والمراجع" section).

## License

MIT — see [LICENSE](LICENSE).
