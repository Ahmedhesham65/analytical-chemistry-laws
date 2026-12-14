/* واجهة قوانين الكيمياء التحليلية: بحث، مجموعات، واختيار قانون، وحاسبة لكل قانون. */
(function () {
  var data = window.CHEM;
  var app = document.getElementById('app');
  if (!data || !app) return;
  var groups = data.groups, laws = data.laws, calculateLaw = data.calculateLaw, showChem = data.showChem;

  var refs = [
    ['وحدات التركيز · OpenStax', 'https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations'],
    ['التركيز · Harvey / LibreTexts', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_(Harvey)/02%3A_Basic_Tools_of_Analytical_Chemistry/2.02%3A_Concentration'],
    ['تحضير المحاليل · Harvey', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_(Harvey)/02:_Basic_Tools_of_Analytical_Chemistry/2.05:_Preparing_Solutions'],
    ['النورماليّة · Harvey', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_%28Harvey%29/16%3A_Appendix/16.01%3A_Normality'],
    ['أساسيات المعايرة · Harvey', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_(Harvey)/09:_Titrimetric_Methods/9.01:_Overview_of_Titrimetry'],
    ['المعايرة الرجعية · LibreTexts', 'https://chem.libretexts.org/Ancillary_Materials/Worksheets/Worksheets%3A_Analytical_Chemistry_II/Back_Titration']
  ];

  var state = { group: 'conc', query: '', selected: 'molarity' };
  var PENDING = 'اضغط «احسب النتيجة» بعد إدخال الأرقام.';

  function key(s) {
    return s.toLowerCase().normalize('NFKC').replace(/[أإآ]/g, 'ا').replace(/[\u064b-\u065f]/g, '');
  }

  function visibleLaws() {
    var q = key(state.query.trim());
    if (q) return laws.filter(function (l) { return key(l.title + ' ' + l.eng + ' ' + l.formula).indexOf(q) !== -1; });
    return laws.filter(function (l) { return l.group === state.group; });
  }

  app.innerHTML =
    '<header class="hc-hero"><div class="hc-kicker">مرجع الكيمياء التحليلية</div>' +
    '<h1>التركيزات والتخفيفات والمعايرات</h1>' +
    '<p>' + laws.length + ' قانون في ' + groups.length + ' مجموعات، كل واحد بصيغته، وشرح رموزه، ومثال محلول، وحاسبة تدخل فيها أرقامك.</p></header>' +
    '<div class="hc-body">' +
    '<div class="hc-quick"><label for="hc-search">دوّر على قانون بالعربي أو بالإنجليزي</label>' +
    '<input id="hc-search" type="search" autocomplete="off" placeholder="مثال: ppm، مولارية، معايرة"></div>' +
    '<div class="hc-groups" role="group" aria-label="أقسام القوانين"></div>' +
    '<div class="hc-selector"></div>' +
    '<div class="hc-cardhost"></div>' +
    '<details class="hc-refs"><summary>الوحدات والمراجع</summary>' +
    '<p>1 L = 1000 mL · 1 g = 1000 mg · 1 mg = 1000 µg. الحساب بيعرض أرقام معنوية زيادة للمراجعة؛ قرّب النتيجة حسب دقة طريقتك بعد ما تخلص. للنتائج الرسمية اتبع الوحدات وتصحيح الشاهد وطريقة التقريب في إجراء المعمل.</p>' +
    '<ul>' + refs.map(function (r) { return '<li><a href="' + r[1] + '" target="_blank" rel="noopener noreferrer">' + r[0] + '</a></li>'; }).join('') + '</ul>' +
    '</details></div>';

  var searchEl = document.getElementById('hc-search');
  var groupsEl = app.querySelector('.hc-groups');
  var selectorEl = app.querySelector('.hc-selector');
  var hostEl = app.querySelector('.hc-cardhost');

  groups.forEach(function (g) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = g[1];
    b.dataset.group = g[0];
    b.addEventListener('click', function () {
      state.group = g[0];
      state.query = '';
      searchEl.value = '';
      var first = laws.filter(function (l) { return l.group === g[0]; })[0];
      if (first) state.selected = first.id;
      render();
    });
    groupsEl.appendChild(b);
  });

  function renderGroups() {
    var active = !state.query.trim();
    Array.prototype.forEach.call(groupsEl.children, function (b) {
      b.setAttribute('aria-pressed', String(active && b.dataset.group === state.group));
    });
  }

  function currentLaw() {
    var visible = visibleLaws();
    var law = visible.filter(function (l) { return l.id === state.selected; })[0] || visible[0];
    return { visible: visible, law: law };
  }

  function renderSelector(visible) {
    if (!visible.length) { selectorEl.innerHTML = ''; return; }
    var q = state.query.trim();
    selectorEl.innerHTML = '<label class="hc-selector"><span>' + (q ? visible.length + ' نتيجة' : 'اختار القانون') + '</span>' +
      '<select id="hc-law"></select></label>';
    var sel = document.getElementById('hc-law');
    visible.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l.id;
      o.textContent = l.title;
      sel.appendChild(o);
    });
    sel.value = state.selected;
    sel.addEventListener('change', function () { state.selected = sel.value; renderCard(); });
  }

  function renderCard() {
    var r = currentLaw();
    var law = r.law;
    if (!law) {
      hostEl.innerHTML = '<p class="hc-empty">مفيش قانون مطابق. جرّب كلمة أقصر زي «تخفيف» أو ppm.</p>';
      return;
    }
    state.selected = law.id;
    var inputs = law.inputs.map(function (p, i) {
      return '<label class="hc-input"><span><bdi>' + p.s + '</bdi> <span>' + p.label + '</span></span>' +
        '<input data-idx="' + i + '" data-hc-input="' + p.s + '" spellcheck="false" autocomplete="off" dir="ltr" inputmode="decimal" value="' + p.v + '"></label>';
    }).join('');
    hostEl.innerHTML =
      '<article class="hc-card" aria-label="' + law.title + '">' +
      '<header class="hc-cardhead"><div><h2>' + law.title + '</h2><span dir="ltr">' + law.eng + '</span></div></header>' +
      '<div class="hc-formula" dir="ltr" aria-label="القانون">' + law.formula + '</div>' +
      '<div class="hc-example"><strong>مثال محلول</strong><div dir="ltr">' + law.example + '</div><bdi>' + law.unit + '</bdi></div>' +
      (law.note ? '<p class="hc-note">' + law.note + '</p>' : '') +
      '<div class="hc-edit"><h3>احسب بأرقامك</h3><p>تعريف كل رمز ووحدته مكتوب جنب خانته.</p>' +
      '<div class="hc-inputgrid">' + inputs + '</div>' +
      '<div class="hc-actions"><button type="button" class="hc-calc">احسب النتيجة <span aria-hidden="true">=</span></button>' +
      '<button type="button" class="hc-reset">رجّع المثال</button></div>' +
      '<div class="hc-result" data-hc-result role="status">' + PENDING + '</div></div></article>';
    wireCard(law);
  }

  function wireCard(law) {
    var card = hostEl.querySelector('.hc-card');
    var result = card.querySelector('.hc-result');
    function field(i) { return card.querySelector('[data-idx="' + i + '"]'); }
    function calc() {
      var vals = law.inputs.map(function (p, i) { return field(i).value; });
      try {
        var out = calculateLaw(law, vals);
        result.innerHTML = '<span>النتيجة</span><bdi><strong>' + showChem(out) + '</strong> ' + law.unit + '</bdi>';
      } catch (e) {
        result.innerHTML = '<span class="hc-error">' + (e && e.message ? e.message : 'راجع الأرقام') + '</span>';
      }
    }
    law.inputs.forEach(function (p, i) {
      var input = field(i);
      input.addEventListener('input', function () { result.textContent = PENDING; });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); calc(); } });
    });
    card.querySelector('.hc-calc').addEventListener('click', calc);
    card.querySelector('.hc-reset').addEventListener('click', function () {
      law.inputs.forEach(function (p, i) { field(i).value = p.v; });
      calc();
    });
  }

  function render() {
    renderGroups();
    var r = currentLaw();
    renderSelector(r.visible);
    if (r.law) state.selected = r.law.id;
    renderCard();
  }

  searchEl.addEventListener('input', function () {
    state.query = searchEl.value;
    renderGroups();
    var r = currentLaw();
    renderSelector(r.visible);
    if (r.law) { state.selected = r.law.id; renderCard(); }
    else { hostEl.innerHTML = '<p class="hc-empty">مفيش قانون مطابق. جرّب كلمة أقصر زي «تخفيف» أو ppm.</p>'; }
  });

  render();
})();
