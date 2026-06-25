// app/i18n.jsx — customer passport translations (UI chrome + content dictionary)
const SONAX_LANGS = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'ja', label: '日本語' },
  { code: 'zh', label: '中文' },
  { code: 'es', label: 'Español' },
  { code: 'ar', label: 'العربية' },
];

// UI chrome — system-owned strings, keyed by id.
const SONAX_LABELS = {
  passport: { en: 'Digital Product Passport', de: 'Digitaler Produktpass', ja: 'デジタル製品パスポート', zh: '数字产品护照', es: 'Pasaporte Digital de Producto', ar: 'جواز المنتج الرقمي' },
  tab_overview: { en: 'Overview', de: 'Übersicht', ja: '概要', zh: '概览', es: 'Resumen', ar: 'نظرة عامة' },
  tab_formula: { en: 'Formula', de: 'Formel', ja: '成分', zh: '配方', es: 'Fórmula', ar: 'التركيبة' },
  tab_usage: { en: 'How to use', de: 'Anwendung', ja: '使い方', zh: '使用方法', es: 'Modo de uso', ar: 'طريقة الاستخدام' },
  tab_safety: { en: 'Safety', de: 'Sicherheit', ja: '安全性', zh: '安全', es: 'Seguridad', ar: 'السلامة' },
  tab_company: { en: 'Company', de: 'Unternehmen', ja: '会社情報', zh: '公司', es: 'Empresa', ar: 'الشركة' },
  co2_title: { en: 'Carbon footprint', de: 'CO₂-Fußabdruck', ja: 'カーボンフットプリント', zh: '碳足迹', es: 'Huella de carbono', ar: 'البصمة الكربونية' },
  co2_foot: {
    en: 'Full cradle-to-gate lifecycle, calculated per ISO 14067.',
    de: 'Vollständiger Cradle-to-Gate-Lebenszyklus, berechnet nach ISO 14067.',
    ja: 'ゆりかごからゲートまでの全ライフサイクルを ISO 14067 に基づき算定。',
    zh: '完整的从摇篮到大门生命周期，依据 ISO 14067 计算。',
    es: 'Ciclo de vida completo de la cuna a la puerta, calculado según ISO 14067.',
    ar: 'دورة حياة كاملة من المنبع إلى البوابة، محسوبة وفق ISO 14067.',
  },
  packaging_title: { en: 'Packaging', de: 'Verpackung', ja: '包装', zh: '包装', es: 'Embalaje', ar: 'التغليف' },
  recyclable: { en: 'Recyclable', de: 'Recycelbar', ja: 'リサイクル可能', zh: '可回收', es: 'Reciclable', ar: 'قابل لإعادة التدوير' },
  not_recyclable: { en: 'Not recyclable', de: 'Nicht recycelbar', ja: 'リサイクル不可', zh: '不可回收', es: 'No reciclable', ar: 'غير قابل لإعادة التدوير' },
  formula_title: { en: 'Full formulation', de: 'Vollständige Zusammensetzung', ja: '全成分', zh: '完整配方', es: 'Formulación completa', ar: 'التركيبة الكاملة' },
  directions_title: { en: 'Directions', de: 'Anwendung', ja: '使用手順', zh: '使用说明', es: 'Instrucciones', ar: 'تعليمات الاستخدام' },
  reset_steps: { en: 'Reset steps', de: 'Schritte zurücksetzen', ja: '手順をリセット', zh: '重置步骤', es: 'Reiniciar pasos', ar: 'إعادة تعيين الخطوات' },
  safety_hazard: { en: 'Hazard statements', de: 'Gefahrenhinweise', ja: '危険有害性情報', zh: '危险说明', es: 'Indicaciones de peligro', ar: 'بيانات المخاطر' },
  safety_precaution: { en: 'Precautionary statements', de: 'Sicherheitshinweise', ja: '注意書き', zh: '防范说明', es: 'Consejos de prudencia', ar: 'بيانات الاحتياط' },
  firstaid_title: { en: 'First aid', de: 'Erste Hilfe', ja: '応急処置', zh: '急救', es: 'Primeros auxilios', ar: 'الإسعافات الأولية' },
  company_countries: { en: 'Countries', de: 'Länder', ja: 'カ国', zh: '个国家', es: 'Países', ar: 'دولة' },
  company_founded: { en: 'Founded', de: 'Gegründet', ja: '設立', zh: '成立', es: 'Fundada', ar: 'تأسست' },
  company_rank: { en: 'In Germany', de: 'In Deutschland', ja: 'ドイツ国内', zh: '德国市场', es: 'En Alemania', ar: 'في ألمانيا' },
  foot_made: { en: 'Made in Germany', de: 'Made in Germany', ja: 'ドイツ製', zh: '德国制造', es: 'Hecho en Alemania', ar: 'صُنع في ألمانيا' },
};

// Content dictionary — keyed by the English source string the admin entered.
// Unknown strings fall back to the original (graceful, scalable).
const SONAX_CONTENT = {
  // category & vocab tokens
  'Exterior': { de: 'Außen', ja: '外装', zh: '外部', es: 'Exterior', ar: 'خارجي' },
  'Interior': { de: 'Innen', ja: '内装', zh: '内部', es: 'Interior', ar: 'داخلي' },
  'Wash': { de: 'Wäsche', ja: '洗車', zh: '清洗', es: 'Lavado', ar: 'غسيل' },
  'Protect': { de: 'Schutz', ja: '保護', zh: '防护', es: 'Protección', ar: 'حماية' },
  'Clean': { de: 'Reinigung', ja: 'クリーニング', zh: '清洁', es: 'Limpieza', ar: 'تنظيف' },
  'Wheels': { de: 'Felgen', ja: 'ホイール', zh: '轮毂', es: 'Llantas', ar: 'جنوط' },
  'Glass': { de: 'Glas', ja: 'ガラス', zh: '玻璃', es: 'Cristal', ar: 'زجاج' },
  // CO₂ scopes
  'Raw materials': { de: 'Rohstoffe', ja: '原材料', zh: '原材料', es: 'Materias primas', ar: 'المواد الخام' },
  'Production': { de: 'Produktion', ja: '製造', zh: '生产', es: 'Producción', ar: 'الإنتاج' },
  'Packaging': { de: 'Verpackung', ja: '包装', zh: '包装', es: 'Embalaje', ar: 'التغليف' },
  'Transport': { de: 'Transport', ja: '輸送', zh: '运输', es: 'Transporte', ar: 'النقل' },
  // ingredient roles
  'Base solvent': { de: 'Basislösungsmittel', ja: 'ベース溶剤', zh: '基础溶剂', es: 'Disolvente base', ar: 'مذيب أساسي' },
  'Foaming & cleaning': { de: 'Schaum & Reinigung', ja: '起泡・洗浄', zh: '起泡与清洁', es: 'Espuma y limpieza', ar: 'تكوين الرغوة والتنظيف' },
  'Wetting agent': { de: 'Netzmittel', ja: '湿潤剤', zh: '润湿剂', es: 'Agente humectante', ar: 'عامل ترطيب' },
  'Shine & protection': { de: 'Glanz & Schutz', ja: '光沢・保護', zh: '光泽与保护', es: 'Brillo y protección', ar: 'اللمعان والحماية' },
  'Buffer system': { de: 'Puffersystem', ja: '緩衝システム', zh: '缓冲系统', es: 'Sistema tampón', ar: 'نظام التخزين المؤقت' },
  'Scent & colour': { de: 'Duft & Farbe', ja: '香り・色', zh: '香味与色素', es: 'Aroma y color', ar: 'العطر واللون' },
  // packaging parts
  'Bottle': { de: 'Flasche', ja: 'ボトル', zh: '瓶身', es: 'Botella', ar: 'زجاجة' },
  'Cap': { de: 'Verschluss', ja: 'キャップ', zh: '瓶盖', es: 'Tapón', ar: 'غطاء' },
  'Label': { de: 'Etikett', ja: 'ラベル', zh: '标签', es: 'Etiqueta', ar: 'ملصق' },
  // signal words
  'Warning': { de: 'Achtung', ja: '警告', zh: '警告', es: 'Atención', ar: 'تحذير' },
  'Danger': { de: 'Gefahr', ja: '危険', zh: '危险', es: 'Peligro', ar: 'خطر' },
  // certifications
  'Made in Germany': { de: 'Made in Germany', ja: 'ドイツ製', zh: '德国制造', es: 'Hecho en Alemania', ar: 'صُنع في ألمانيا' },
  // ---- flagship product narrative ----
  'Active Foam Car Shampoo': { de: 'Active Foam Autoshampoo', ja: 'アクティブフォーム カーシャンプー', zh: '活性泡沫洗车香波', es: 'Champú para Coche Active Foam', ar: 'شامبو السيارة بالرغوة النشطة' },
  'pH-neutral high-foam shampoo for a streak-free wash that protects existing gloss and wax layers.': {
    de: 'pH-neutrales Hochschaum-Shampoo für eine streifenfreie Wäsche, die vorhandenen Glanz und Wachsschichten schont.',
    ja: 'pH中性の高発泡シャンプー。拭きムラのない洗い上がりで、既存の光沢とワックス層を守ります。',
    zh: 'pH 中性高泡香波，洗后无水痕，并保护现有的光泽与蜡层。',
    es: 'Champú de alta espuma con pH neutro para un lavado sin marcas que protege el brillo y las capas de cera existentes.',
    ar: 'شامبو عالي الرغوة متوازن الحموضة لغسيل خالٍ من الخطوط يحافظ على طبقات اللمعان والشمع الموجودة.',
  },
  'Bottle made from 35% post-consumer recycled HDPE. Fully recyclable and biodegradable surfactant system per OECD 301.': {
    de: 'Flasche aus 35 % recyceltem HDPE (Post-Consumer). Vollständig recycelbar; biologisch abbaubares Tensidsystem nach OECD 301.',
    ja: 'ボトルは再生 HDPE を 35% 使用。完全リサイクル可能で、OECD 301 に準拠した生分解性界面活性剤を採用。',
    zh: '瓶身采用 35% 消费后回收 HDPE 制成。完全可回收，表面活性剂体系符合 OECD 301 生物降解标准。',
    es: 'Botella fabricada con 35 % de HDPE reciclado posconsumo. Totalmente reciclable y con tensioactivos biodegradables según OECD 301.',
    ar: 'الزجاجة مصنوعة من 35٪ HDPE معاد تدويره. نظام مواد فعّالة سطحياً قابل للتحلل البيولوجي بالكامل وفق OECD 301.',
  },
  'Rinse the vehicle with water to remove loose dirt and dust.': {
    de: 'Das Fahrzeug mit Wasser abspülen, um losen Schmutz und Staub zu entfernen.',
    ja: '車体に水をかけ、ゆるい汚れやほこりを洗い流します。',
    zh: '用清水冲洗车身，去除松散的污垢和灰尘。',
    es: 'Enjuague el vehículo con agua para eliminar la suciedad y el polvo sueltos.',
    ar: 'اشطف السيارة بالماء لإزالة الأوساخ والغبار المتراكم.',
  },
  'Add 1–2 capfuls (20–40 ml) to a bucket of warm water.': {
    de: '1–2 Verschlusskappen (20–40 ml) in einen Eimer mit warmem Wasser geben.',
    ja: 'バケツの温水にキャップ1〜2杯（20〜40ml）を加えます。',
    zh: '向一桶温水中加入 1–2 瓶盖（20–40 毫升）。',
    es: 'Añada 1–2 tapones (20–40 ml) a un cubo de agua tibia.',
    ar: 'أضف 1–2 غطاء (20–40 مل) إلى دلو من الماء الدافئ.',
  },
  'Wash top-down using a soft wash mitt, rinsing the mitt often.': {
    de: 'Von oben nach unten mit einem weichen Waschhandschuh waschen und diesen häufig ausspülen.',
    ja: '柔らかいウォッシュミットで上から下へ洗い、ミットをこまめにすすぎます。',
    zh: '使用柔软的洗车手套自上而下清洗，并经常冲洗手套。',
    es: 'Lave de arriba hacia abajo con una manopla suave, enjuagándola con frecuencia.',
    ar: 'اغسل من الأعلى إلى الأسفل باستخدام قفاز غسيل ناعم مع شطفه باستمرار.',
  },
  'Rinse the vehicle thoroughly with clean water.': {
    de: 'Das Fahrzeug gründlich mit klarem Wasser abspülen.',
    ja: '車体をきれいな水で十分にすすぎます。',
    zh: '用清水彻底冲洗车身。',
    es: 'Enjuague bien el vehículo con agua limpia.',
    ar: 'اشطف السيارة جيداً بالماء النظيف.',
  },
  'Dry with a microfiber cloth for a streak-free, glossy finish.': {
    de: 'Mit einem Mikrofasertuch trocknen für ein streifenfreies, glänzendes Finish.',
    ja: 'マイクロファイバークロスで拭き上げ、ムラのない光沢仕上げに。',
    zh: '用超细纤维布擦干，呈现无水痕的亮泽效果。',
    es: 'Seque con un paño de microfibra para un acabado brillante y sin marcas.',
    ar: 'جفف بقماش مايكروفايبر للحصول على لمعان خالٍ من الخطوط.',
  },
  'H319 – Causes serious eye irritation.': {
    de: 'H319 – Verursacht schwere Augenreizung.',
    ja: 'H319 – 強い眼刺激。',
    zh: 'H319 – 造成严重眼刺激。',
    es: 'H319 – Provoca irritación ocular grave.',
    ar: 'H319 – يسبب تهيجاً حاداً في العينين.',
  },
  'H315 – Causes skin irritation.': {
    de: 'H315 – Verursacht Hautreizungen.',
    ja: 'H315 – 皮膚刺激。',
    zh: 'H315 – 造成皮肤刺激。',
    es: 'H315 – Provoca irritación cutánea.',
    ar: 'H315 – يسبب تهيج الجلد.',
  },
  'P264 – Wash hands thoroughly after handling.': {
    de: 'P264 – Nach Gebrauch Hände gründlich waschen.',
    ja: 'P264 – 取扱い後は手をよく洗うこと。',
    zh: 'P264 – 操作后彻底清洗双手。',
    es: 'P264 – Lavarse las manos concienzudamente tras la manipulación.',
    ar: 'P264 – اغسل يديك جيداً بعد التعامل مع المنتج.',
  },
  'P280 – Wear eye protection / face protection.': {
    de: 'P280 – Augenschutz / Gesichtsschutz tragen.',
    ja: 'P280 – 保護眼鏡・保護面を着用すること。',
    zh: 'P280 – 戴防护眼罩 / 防护面具。',
    es: 'P280 – Llevar protección para los ojos / la cara.',
    ar: 'P280 – ارتدِ واقي للعينين / الوجه.',
  },
  'P305+P351+P338 – IF IN EYES: Rinse cautiously with water for several minutes.': {
    de: 'P305+P351+P338 – BEI KONTAKT MIT DEN AUGEN: Einige Minuten lang behutsam mit Wasser spülen.',
    ja: 'P305+P351+P338 – 眼に入った場合：水で数分間注意深く洗うこと。',
    zh: 'P305+P351+P338 – 如进入眼睛：用水小心冲洗数分钟。',
    es: 'P305+P351+P338 – EN CASO DE CONTACTO CON LOS OJOS: Aclarar cuidadosamente con agua durante varios minutos.',
    ar: 'P305+P351+P338 – في حالة ملامسة العينين: اشطفهما بحرص بالماء لعدة دقائق.',
  },
  'In case of eye contact, rinse immediately with plenty of water for several minutes and seek medical advice. After skin contact, wash with soap and water.': {
    de: 'Bei Augenkontakt sofort einige Minuten lang gründlich mit Wasser spülen und ärztlichen Rat einholen. Nach Hautkontakt mit Wasser und Seife waschen.',
    ja: '眼に入った場合は直ちに多量の水で数分間洗い、医師の診察を受けてください。皮膚に付着した場合は水と石けんで洗い流してください。',
    zh: '若接触眼睛，立即用大量清水冲洗数分钟并就医。若接触皮肤，用肥皂和清水清洗。',
    es: 'En caso de contacto con los ojos, aclarar inmediatamente con abundante agua durante varios minutos y consultar a un médico. Tras el contacto con la piel, lavar con agua y jabón.',
    ar: 'في حالة ملامسة العينين، اشطفهما فوراً بكميات وفيرة من الماء لعدة دقائق واستشر الطبيب. في حالة ملامسة الجلد، اغسله بالماء والصابون.',
  },
  "Founded in 1950 in Neuburg an der Donau, SONAX is one of the world's leading brands for car care — present in over 100 countries, developed and made in Germany.": {
    de: '1950 in Neuburg an der Donau gegründet, ist SONAX eine der weltweit führenden Marken für Autopflege – in über 100 Ländern vertreten, entwickelt und hergestellt in Deutschland.',
    ja: '1950年にノイブルク・アン・デア・ドナウで創業した SONAX は、世界をリードするカーケアブランドの一つです。100カ国以上で展開し、ドイツで開発・製造しています。',
    zh: 'SONAX 于 1950 年在多瑙河畔诺伊堡创立，是全球领先的汽车养护品牌之一，业务遍及 100 多个国家，在德国研发与制造。',
    es: 'Fundada en 1950 en Neuburg an der Donau, SONAX es una de las marcas líderes mundiales en cuidado del automóvil, presente en más de 100 países y desarrollada y fabricada en Alemania.',
    ar: 'تأسست SONAX عام 1950 في نويبورغ آن دير دوناو، وهي من أبرز العلامات التجارية العالمية لعناية السيارات — حاضرة في أكثر من 100 دولة، مطوَّرة ومصنوعة في ألمانيا.',
  },
};

function sonaxT(key, lang) {
  const row = SONAX_LABELS[key];
  if (!row) return key;
  return row[lang] || row.en || key;
}
function sonaxTr(text, lang) {
  if (!text || lang === 'en') return text;
  const row = SONAX_CONTENT[text];
  return (row && row[lang]) || text;
}
function sonaxTrCategory(cat, lang) {
  if (!cat) return cat;
  return cat.split('·').map((s) => sonaxTr(s.trim(), lang)).join(' · ');
}

Object.assign(window, {
  SonaxI18n: { LANGS: SONAX_LANGS, t: sonaxT, tr: sonaxTr, trCategory: sonaxTrCategory },
});
