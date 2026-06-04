const datasets = {
  oee: {
    title: "Makine Bazlı OEE Fırsat Haritası",
    meta: "Son 30 gün | makine karşılaştırması",
    table: "mes_production_metrics",
    action: "Kök neden aç",
    kpis: ["68.8%", "292 dk", "2.8%", "0.21 kWh"],
    fields: [
      ["machine_name", "Makine", "kategori", ["tezgah", "hat", "ekipman"]],
      ["shift_name", "Vardiya", "kategori", ["ekip", "mesai"]],
      ["operator_name", "Operatör", "kategori", ["personel", "çalışan"]],
      ["product_code", "Ürün", "kategori", ["stok", "parça"]],
      ["oee", "OEE", "sayı", ["verimlilik", "performans"]],
      ["availability", "Kullanılabilirlik", "sayı", ["çalışma", "uptime"]],
      ["performance", "Performans", "sayı", ["hız", "cycle"]],
      ["quality", "Kalite", "sayı", ["fire", "hatalı"]]
    ],
    rows: [
      { machine_name: "CNC-01", shift_name: "Vardiya 1", operator_name: "Ali K.", product_code: "PRD-114", oee: 67, availability: 86, performance: 78, quality: 100 },
      { machine_name: "CNC-02", shift_name: "Vardiya 2", operator_name: "Elif S.", product_code: "PRD-118", oee: 74, availability: 90, performance: 82, quality: 98 },
      { machine_name: "Pres-03", shift_name: "Vardiya 1", operator_name: "Mert D.", product_code: "PRD-121", oee: 58, availability: 71, performance: 80, quality: 96 },
      { machine_name: "Montaj-04", shift_name: "Vardiya 3", operator_name: "Derya T.", product_code: "PRD-117", oee: 82, availability: 91, performance: 89, quality: 99 },
      { machine_name: "Paket-05", shift_name: "Vardiya 2", operator_name: "Can Y.", product_code: "PRD-112", oee: 63, availability: 77, performance: 84, quality: 97 }
    ]
  },
  downtime: {
    title: "Duruş Süresi ve Kök Neden Analizi",
    meta: "Dün | makine ve neden kırılımı",
    table: "mes_downtime_events",
    action: "Bakım iş emri aç",
    kpis: ["64.2%", "292 dk", "3.1%", "0.24 kWh"],
    fields: [
      ["machine_name", "Makine", "kategori", ["tezgah", "hat"]],
      ["reason", "Duruş Nedeni", "kategori", ["sebep", "kök neden"]],
      ["shift_name", "Vardiya", "kategori", ["ekip", "mesai"]],
      ["downtime_min", "Duruş Süresi", "sayı", ["arıza", "bekleme", "stop"]],
      ["planned_min", "Planlı Duruş", "sayı", ["bakım"]],
      ["unplanned_min", "Plansız Duruş", "sayı", ["arıza"]]
    ],
    rows: [
      { machine_name: "CNC-01", reason: "Kalıp Değişim", shift_name: "Vardiya 1", downtime_min: 292, planned_min: 40, unplanned_min: 252 },
      { machine_name: "CNC-02", reason: "Malzeme Bekleme", shift_name: "Vardiya 2", downtime_min: 146, planned_min: 30, unplanned_min: 116 },
      { machine_name: "Pres-03", reason: "Sensör Hatası", shift_name: "Vardiya 1", downtime_min: 88, planned_min: 25, unplanned_min: 63 },
      { machine_name: "Montaj-04", reason: "Operatör Bekleme", shift_name: "Vardiya 3", downtime_min: 53, planned_min: 18, unplanned_min: 35 },
      { machine_name: "Paket-05", reason: "Ayar", shift_name: "Vardiya 2", downtime_min: 109, planned_min: 24, unplanned_min: 85 }
    ]
  },
  scrap: {
    title: "Ürün Bazlı Hatalı Üretim ve Fire Maliyeti",
    meta: "Son 7 gün | ürün karşılaştırması",
    table: "mes_quality_scrap",
    action: "Kalite analizi başlat",
    kpis: ["71.5%", "118 dk", "4.6%", "0.20 kWh"],
    fields: [
      ["product_code", "Ürün", "kategori", ["stok", "parça"]],
      ["machine_name", "Makine", "kategori", ["tezgah"]],
      ["defect_reason", "Hata Nedeni", "kategori", ["fire", "kalite"]],
      ["scrap_rate", "Fire Oranı", "sayı", ["hatalı", "ppm"]],
      ["scrap_cost", "Fire Maliyeti", "sayı", ["maliyet", "kayıp"]],
      ["ftt", "İlk Seferde Doğru", "sayı", ["kalite", "first time through"]]
    ],
    rows: [
      { product_code: "PRD-114", machine_name: "CNC-01", defect_reason: "Ölçü Kaçığı", scrap_rate: 2.4, scrap_cost: 1280, ftt: 96 },
      { product_code: "PRD-118", machine_name: "CNC-02", defect_reason: "Yüzey Hatası", scrap_rate: 3.1, scrap_cost: 1740, ftt: 94 },
      { product_code: "PRD-121", machine_name: "Pres-03", defect_reason: "Çapak", scrap_rate: 5.8, scrap_cost: 2860, ftt: 89 },
      { product_code: "PRD-117", machine_name: "Montaj-04", defect_reason: "Eksik Montaj", scrap_rate: 1.7, scrap_cost: 910, ftt: 98 },
      { product_code: "PRD-112", machine_name: "Paket-05", defect_reason: "Etiket", scrap_rate: 2.9, scrap_cost: 1050, ftt: 95 }
    ]
  },
  energy: {
    title: "Üretim Başına Enerji Yoğunluğu",
    meta: "Bu hafta | maliyet görünümü",
    table: "mes_energy_consumption",
    action: "Enerji alarm eşiği kur",
    kpis: ["70.1%", "96 dk", "2.2%", "0.21 kWh"],
    fields: [
      ["machine_name", "Makine", "kategori", ["tezgah"]],
      ["shift_name", "Vardiya", "kategori", ["ekip"]],
      ["kwh", "Enerji Tüketimi", "sayı", ["elektrik", "tüketim"]],
      ["quantity", "Üretim Adedi", "sayı", ["adet", "miktar"]],
      ["kwh_per_part", "Parça Başına kWh", "sayı", ["verimlilik", "enerji yoğunluğu"]]
    ],
    rows: [
      { machine_name: "CNC-01", shift_name: "Vardiya 1", kwh: 1240, quantity: 5200, kwh_per_part: 0.24 },
      { machine_name: "CNC-02", shift_name: "Vardiya 2", kwh: 980, quantity: 4900, kwh_per_part: 0.20 },
      { machine_name: "Pres-03", shift_name: "Vardiya 1", kwh: 1510, quantity: 4300, kwh_per_part: 0.35 },
      { machine_name: "Montaj-04", shift_name: "Vardiya 3", kwh: 740, quantity: 3800, kwh_per_part: 0.19 },
      { machine_name: "Paket-05", shift_name: "Vardiya 2", kwh: 420, quantity: 6100, kwh_per_part: 0.07 }
    ]
  },
  purchase: {
    title: "Alım Fiyatı ve Ürün Kalitesi Karşılaştırması",
    meta: "Son çeyrek | tedarik görünümü",
    table: "mes_purchase_quality",
    action: "Tedarikçi görüşmesi planla",
    kpis: ["73.4%", "82 dk", "2.5%", "0.18 kWh"],
    fields: [
      ["product", "Ürün", "kategori", ["malzeme", "stok"]],
      ["supplier", "Tedarikçi", "kategori", ["firma", "satıcı"]],
      ["purchase_price", "Alım Fiyatı", "sayı", ["maliyet", "fiyat"]],
      ["quality_score", "Kalite Skoru", "sayı", ["kalite", "puan"]],
      ["delivery_score", "Teslimat Skoru", "sayı", ["lojistik", "tedarik"]]
    ],
    rows: [
      { product: "Alüminyum Profil", supplier: "Tedarikçi A", purchase_price: 148, quality_score: 91, delivery_score: 88 },
      { product: "Rulman Seti", supplier: "Tedarikçi B", purchase_price: 86, quality_score: 78, delivery_score: 74 },
      { product: "Sensör Modülü", supplier: "Tedarikçi C", purchase_price: 214, quality_score: 88, delivery_score: 91 },
      { product: "Hidrolik Valf", supplier: "Tedarikçi B", purchase_price: 340, quality_score: 72, delivery_score: 69 },
      { product: "Kablo Grubu", supplier: "Tedarikçi A", purchase_price: 52, quality_score: 95, delivery_score: 94 }
    ]
  }
};

const palettes = {
  teal: ["#48b8a8", "#e6ad48", "#6674d8", "#df7165", "#84b4dc"],
  amber: ["#e6ad48", "#48b8a8", "#df7165", "#6674d8", "#8aa86b"],
  coral: ["#df7165", "#48b8a8", "#e6ad48", "#6674d8", "#84b4dc"],
  indigo: ["#6674d8", "#48b8a8", "#e6ad48", "#df7165", "#84b4dc"]
};

const badHighFields = ["downtime_min", "planned_min", "unplanned_min", "scrap_rate", "scrap_cost", "kwh", "kwh_per_part", "purchase_price"];

const architectureNodes = [
  {
    id: "react",
    title: "React UI",
    tag: "kullanıcı katmanı",
    summary: "Alan seçimi, doğal dil sorusu, PDF/Excel yükleme ve grafik etkileşimi burada başlar.",
    what: "Kullanıcının gördüğü Report Studio ekranıdır. Grafik alanları, filtreler, asistan ve kayıt aksiyonları bu katmanda birleşir.",
    why: "Müşteri doğal dille anlatmak zorunda kalmadan seçim yapabilsin, gerektiğinde de aynı ekrandan soru sorabilsin diye kullanılır.",
    risk: "Karmaşık MES/ERP verisini kullanıcıya ham tablo olarak gösterme riskini azaltır.",
    role: "Kullanıcının isteğini yapılandırılmış bir API isteğine çevirir ve gelen ChartSpec'i ECharts ile gösterilecek hale taşır.",
    output: "Örnek çıktı: dataset=oee, x=machine_name, y=downtime_min, range=last_month."
  },
  {
    id: "fastapi",
    title: "FastAPI",
    tag: "güvenli API kapısı",
    summary: "Tüm istekleri karşılar, kimlik ve tenant bilgisini doğrular, işi orkestrasyona verir.",
    what: "Frontend ile AI/DB katmanları arasındaki backend servisidir.",
    why: "Dosya yükleme, streaming cevap, yetki kontrolü ve güvenli sorgu akışı için merkezi bir kapı gerekir.",
    risk: "LLM'in doğrudan veritabanına veya dosya sistemine erişmesi riskini keser.",
    role: "İsteği alır, kullanıcı/fabrika bilgisini ekler, LangGraph akışını başlatır ve sonucu UI'a döndürür.",
    output: "Örnek çıktı: request_id, tenant_id, user_role, question, selected_fields."
  },
  {
    id: "langgraph",
    title: "LangGraph / Niyet Yönlendirici",
    tag: "orkestrasyon",
    summary: "Sorunun SQL, dosya, kayıtlı rapor veya grafik yorumu olup olmadığını ayırır.",
    what: "Çok adımlı AI iş akışını düğümler halinde yöneten orkestrasyon katmanıdır.",
    why: "Her soru aynı yoldan gitmez; PDF sorusu, grafik tasarımı ve geçmiş rapor kıyası ayrı işlem ister.",
    risk: "Tek bir serbest agent'ın kontrolsüz karar vermesi riskini azaltır.",
    role: "Intent çıkarır, doğru alt akışı çağırır, hata olursa güvenli retry veya fail-closed uygular.",
    output: "Örnek çıktı: intent=report_from_mes, needs_sql=true, needs_file=false."
  },
  {
    id: "semantic",
    title: "Semantic Layer",
    tag: "veri sözlüğü",
    summary: "17.000 kolonluk ERP/MES karmaşasını OEE, duruş, fire gibi iş kavramlarına indirger.",
    what: "Ham tablo ve kolonların üzerinde duran anlamlandırılmış veri kataloğudur.",
    why: "LLM ve kullanıcı ham ERP şemasını görürse yanlış tablo ve yanlış JOIN seçebilir.",
    risk: "17.000 kolon altında LLM'in ezilmesi ve yanlış veriyi bağlaması riskini çözer.",
    role: "Kullanılabilir dataset, ölçüm, boyut ve filtreleri allowlist olarak sunar.",
    output: "Örnek çıktı: dataset=mes_downtime, measure=total_downtime_min, dimension=machine."
  },
  {
    id: "queryintent",
    title: "QueryIntent",
    tag: "yapılandırılmış niyet",
    summary: "Kullanıcı isteğini makinenin anlayacağı güvenli bir sorgu tarifine dönüştürür.",
    what: "Doğal dilin veya UI seçimlerinin JSON benzeri ara temsildir.",
    why: "SQL üretmeden önce amaç, metrik, tarih aralığı ve kırılım netleşmelidir.",
    risk: "Belirsiz kullanıcı cümlesinden doğrudan SQL üretme riskini azaltır.",
    role: "Compiler veya Vanna PoC katmanına kontrollü, doğrulanabilir bir görev verir.",
    output: "Örnek çıktı: {metric:'downtime', groupBy:'machine', range:'last_month', limit:3}."
  },
  {
    id: "compiler",
    title: "SQL Compiler veya Vanna PoC",
    tag: "sorgu üretimi",
    summary: "QueryIntent'i güvenli SQL taslağına çevirir; Vanna burada yalnızca PoC adayıdır.",
    what: "Semantic alanlardan SQL taslağı üreten katmandır. İlk fazda özel compiler, PoC'de Vanna/WrenAI denenebilir.",
    why: "Doğal dil ile veri arasındaki çeviri gerekir ama çekirdek sistem tek bir Text-to-SQL aracına kilitlenmemelidir.",
    risk: "Vanna veya LLM'in ham veritabanını kontrolsüz taraması riskini semantic katmanla sınırlar.",
    role: "Sadece izinli view ve alanlardan SELECT sorgusu üretir.",
    output: "Örnek çıktı: SELECT machine_name, SUM(downtime_min) FROM view_ai_downtime_v1 ..."
  },
  {
    id: "validator",
    title: "SQL Validator",
    tag: "SELECT-only kontrol",
    summary: "Sorgu çalışmadan önce yazma, silme, izinsiz tablo ve limitsiz sorgu riskini engeller.",
    what: "Üretilen SQL'i kurallara göre denetleyen güvenlik katmanıdır.",
    why: "LLM doğru niyetle bile yanlış veya tehlikeli SQL yazabilir.",
    risk: "DROP, UPDATE, DELETE, allowlist dışı tablo, LIMIT'siz sorgu ve uzun çalışan sorgu riskini kapatır.",
    role: "Sorguyu parse eder, sadece güvenli SELECT ise bir sonraki adıma izin verir.",
    output: "Örnek çıktı: validation=passed, tables=['view_ai_downtime_v1'], max_rows=50."
  },
  {
    id: "tenant",
    title: "Tenant Injector",
    tag: "çok müşterili güvenlik",
    summary: "Müşteri/fabrika filtresini LLM'e bırakmadan kodsal olarak sorguya ekler.",
    what: "Her sorguya mevcut kullanıcının tenant/fabrika sınırını deterministik biçimde uygulayan katmandır.",
    why: "Multi-tenant SaaS yapısında veri sızıntısı kabul edilemez.",
    risk: "Bir müşterinin başka müşterinin verisini görmesi riskini çözer.",
    role: "WHERE tenant_id = :current_tenant filtresini zorunlu hale getirir veya DB RLS ile birlikte çalışır.",
    output: "Örnek çıktı: tenant_scope=CODLEAN_DEMO, enforced=true."
  },
  {
    id: "views",
    title: "DB Views / Cube PoC",
    tag: "temiz veri yüzeyi",
    summary: "Ham MES/ERP tablolarını raporlanabilir, güvenli ve hızlı veri yüzeylerine dönüştürür.",
    what: "PostgreSQL view/materialized view veya Cube PoC ile oluşturulan rapor katmanıdır.",
    why: "ERP'deki onlarca tabloyu her seferinde AI'a JOIN ettirmek yerine temiz view sunmak daha güvenlidir.",
    risk: "Yanlış JOIN, performans çökmesi ve schema karmaşası riskini azaltır.",
    role: "AI'ın sadece view_ai_* gibi onaylı yüzeylerden veri almasını sağlar.",
    output: "Örnek çıktı: view_ai_downtime_v1(machine_name, reason, downtime_min, event_day)."
  },
  {
    id: "calculation",
    title: "SQL/Python Hesaplama",
    tag: "deterministik matematik",
    summary: "Toplam, ortalama, OEE, fire oranı ve trend hesaplarını LLM değil kod yapar.",
    what: "SQL aggregate veya Python/Pandas ile kesin hesap yapan katmandır.",
    why: "LLM yorum yazabilir ama matematiksel sonucu uydurabilir.",
    risk: "Yanlış ortalama, halüsinasyon ve raporda hatalı KPI gösterme riskini çözer.",
    role: "Sayısal tabloyu kesinleştirir ve grafik/yorum katmanına temiz veri verir.",
    output: "Örnek çıktı: CNC-01=292 dk, CNC-02=146 dk, Pres-03=88 dk."
  },
  {
    id: "chartspec",
    title: "ChartSpec",
    tag: "grafik tarifi",
    summary: "Veriyi frontend'in çizeceği güvenli ve standart grafik JSON'una dönüştürür.",
    what: "Grafiğin tipi, eksenleri, serileri, renkleri ve özet kartlarını tarif eden ara çıktıdır.",
    why: "LLM'in doğrudan UI kodu üretmesi yerine doğrulanabilir bir grafik sözleşmesi gerekir.",
    risk: "Bozuk grafik kodu, tutarsız eksen ve UI kırılması riskini azaltır.",
    role: "ECharts'a verilecek standardize edilmiş grafik konfigürasyonunu hazırlar.",
    output: "Örnek çıktı: type='bar', xAxis='Makine', series=[292,146,88]."
  },
  {
    id: "llm",
    title: "LLM Türkçe Yorum",
    tag: "karar metni",
    summary: "Kesinleşmiş tablo ve grafiği Türkçe yönetici özetine dönüştürür.",
    what: "Yerel veya on-prem LLM'in sadece yorumlama ve anlatım yaptığı katmandır.",
    why: "Kullanıcı sadece grafiği değil, grafiğin ne anlama geldiğini de görmek ister.",
    risk: "LLM'in veri çekmesi veya matematik yapması engellenerek halüsinasyon etkisi azaltılır.",
    role: "Hesaplanmış sonucu açıklar, riskli alanı ve aksiyon önerisini Türkçe üretir.",
    output: "Örnek çıktı: En yüksek duruş CNC-01'de; kalıp değişim süreci incelenmeli."
  },
  {
    id: "echarts",
    title: "ECharts",
    tag: "interaktif görselleştirme",
    summary: "ChartSpec'i kullanıcıya etkileşimli grafik, tablo ve dashboard bileşeni olarak gösterir.",
    what: "Frontend'deki grafik çizim motorudur.",
    why: "Bar, trend, dağılım, drilldown ve büyük veri görselleştirmeleri için esnek bir motor gerekir.",
    risk: "Her grafik için özel UI kodu yazma ve görsel tutarsızlık riskini azaltır.",
    role: "ChartSpec'i çizerek kullanıcının kaydedebileceği rapor deneyimine dönüştürür.",
    output: "Örnek çıktı: Makine bazlı duruş bar grafiği + özet kartları."
  }
];

let selectedArchitectureNode = architectureNodes[0].id;

const el = {
  dataset: document.getElementById("dataset"),
  fieldSearch: document.getElementById("fieldSearch"),
  fieldList: document.getElementById("fieldList"),
  xAxis: document.getElementById("xAxis"),
  yAxis: document.getElementById("yAxis"),
  breakdown: document.getElementById("breakdown"),
  dateRange: document.getElementById("dateRange"),
  chartType: document.getElementById("chartType"),
  palette: document.getElementById("palette"),
  chartTitle: document.getElementById("chartTitle"),
  chartMeta: document.getElementById("chartMeta"),
  canvas: document.getElementById("chartCanvas"),
  table: document.getElementById("chartTable"),
  chat: document.getElementById("chatWindow"),
  query: document.getElementById("queryPreview"),
  saved: document.getElementById("savedList"),
  chatForm: document.getElementById("chatForm"),
  chatQuestion: document.getElementById("chatQuestion"),
  architectureFlow: document.getElementById("architectureFlow"),
  architectureDetail: document.getElementById("architectureDetail"),
  architectureDetailTitle: document.getElementById("architectureDetailTitle"),
  architectureDetailTag: document.getElementById("architectureDetailTag")
};

function data() {
  return datasets[el.dataset.value];
}

function fieldsByType(type) {
  return data().fields.filter((field) => field[2] === type);
}

function labelOf(fieldName) {
  return data().fields.find((field) => field[0] === fieldName)?.[1] || fieldName;
}

function fillSelect(select, fields, fallback) {
  const previous = select.value;
  select.innerHTML = fields.map((field) => `<option value="${field[0]}">${field[1]}</option>`).join("");
  select.value = fields.some((field) => field[0] === previous) ? previous : fallback;
}

function fillControls() {
  const categories = fieldsByType("kategori");
  const numerics = fieldsByType("sayı");
  fillSelect(el.xAxis, categories.length ? categories : data().fields, categories[0]?.[0] || data().fields[0][0]);
  fillSelect(el.yAxis, numerics, numerics[0][0]);
  fillSelect(el.breakdown, [["none", "Kırılım yok", "kategori", []], ...categories], "none");
}

function renderFields() {
  const query = el.fieldSearch.value.trim().toLocaleLowerCase("tr-TR");
  const items = data().fields
    .map((field) => {
      const text = [field[0], field[1], field[2], ...field[3]].join(" ").toLocaleLowerCase("tr-TR");
      const score = !query ? 1 : text.includes(query) ? 3 : 0;
      return { field, score };
    })
    .filter((item) => item.score)
    .sort((a, b) => b.score - a.score);

  el.fieldList.innerHTML = items.map(({ field }) => `
    <button class="field-pill" type="button" data-field="${field[0]}">
      <strong>${field[1]}</strong>
      <span>${field[2]}</span>
    </button>
  `).join("");

  document.querySelectorAll(".field-pill").forEach((button) => {
    button.addEventListener("click", () => {
      const field = data().fields.find((item) => item[0] === button.dataset.field);
      if (!field) return;
      if (field[2] === "sayı") el.yAxis.value = field[0];
      else el.xAxis.value = field[0];
      renderAll();
    });
  });
}

function series() {
  const x = el.xAxis.value;
  const y = el.yAxis.value;
  return data().rows.map((row) => ({ label: String(row[x]), value: Number(row[y]) || 0 }));
}

function stats() {
  const list = series();
  const avg = list.reduce((sum, item) => sum + item.value, 0) / Math.max(list.length, 1);
  const high = [...list].sort((a, b) => b.value - a.value);
  const low = [...list].sort((a, b) => a.value - b.value);
  const badHigh = badHighFields.includes(el.yAxis.value);
  return {
    avg,
    best: badHigh ? low[0] : high[0],
    risk: badHigh ? high[0] : low[0],
    high: high[0],
    low: low[0]
  };
}

function renderKpis() {
  const k = data().kpis;
  document.getElementById("kpiOee").textContent = k[0];
  document.getElementById("kpiStop").textContent = k[1];
  document.getElementById("kpiScrap").textContent = k[2];
  document.getElementById("kpiEnergy").textContent = k[3];
}

function renderInsights() {
  const s = stats();
  document.getElementById("bestValue").textContent = s.best?.label || "-";
  document.getElementById("riskValue").textContent = s.risk?.label || "-";
  document.getElementById("avgValue").textContent = Number.isInteger(s.avg) ? String(s.avg) : s.avg.toFixed(1);
  document.getElementById("actionValue").textContent = data().action;
}

function renderQuery() {
  const breakdown = el.breakdown.value === "none" ? "" : `,\n  ${el.breakdown.value}`;
  const groupBreakdown = el.breakdown.value === "none" ? "" : `, ${el.breakdown.value}`;
  el.query.textContent = `SELECT\n  ${el.xAxis.value}${breakdown},\n  AVG(${el.yAxis.value}) AS ${el.yAxis.value}_avg\nFROM ${data().table}\nWHERE tenant_id = :tenant_id\n  AND event_time >= :${el.dateRange.value}\nGROUP BY ${el.xAxis.value}${groupBreakdown}\nORDER BY ${el.yAxis.value}_avg DESC\nLIMIT 50;`;
}

function renderArchitectureFlow() {
  if (!el.architectureFlow) return;
  el.architectureFlow.innerHTML = architectureNodes.map((node, index) => `
    <button class="architecture-node ${node.id === selectedArchitectureNode ? "active" : ""}" type="button" data-architecture="${node.id}" data-step="${String(index + 1).padStart(2, "0")}">
      <strong>${node.title}</strong>
      <span>${node.summary}</span>
      <small>${node.tag}</small>
    </button>
  `).join("");

  document.querySelectorAll("[data-architecture]").forEach((button) => {
    button.addEventListener("click", () => renderArchitectureDetail(button.dataset.architecture));
  });
}

function renderArchitectureDetail(nodeId) {
  const node = architectureNodes.find((item) => item.id === nodeId) || architectureNodes[0];
  selectedArchitectureNode = node.id;
  if (el.architectureDetailTitle) el.architectureDetailTitle.textContent = node.title;
  if (el.architectureDetailTag) el.architectureDetailTag.textContent = node.tag;
  if (el.architectureDetail) {
    el.architectureDetail.innerHTML = [
      ["Bu nedir?", node.what],
      ["Neden kullanıyoruz?", node.why],
      ["Hangi riski çözer?", node.risk],
      ["Bu projede görevi nedir?", node.role],
      ["Örnek çıktı nedir?", node.output]
    ].map(([title, text]) => `
      <div class="detail-block">
        <strong>${title}</strong>
        <p>${text}</p>
      </div>
    `).join("");
  }
  document.querySelectorAll("[data-architecture]").forEach((button) => {
    button.classList.toggle("active", button.dataset.architecture === node.id);
  });
}

function drawChart() {
  const ctx = el.canvas.getContext("2d");
  const width = el.canvas.width;
  const height = el.canvas.height;
  const values = series();
  const colors = palettes[el.palette.value];
  const type = el.chartType.value;
  ctx.clearRect(0, 0, width, height);
  el.canvas.hidden = type === "table";
  el.table.hidden = type !== "table";

  if (type === "table") {
    el.table.innerHTML = `<table><thead><tr><th>${labelOf(el.xAxis.value)}</th><th>${labelOf(el.yAxis.value)}</th><th>Durum</th></tr></thead><tbody>${
      values.map((item) => `<tr><td>${item.label}</td><td>${formatValue(item.value)}</td><td>${item.label === stats().risk.label ? "Takip gerekli" : "Normal"}</td></tr>`).join("")
    }</tbody></table>`;
    return;
  }

  const pad = { left: 58, right: 24, top: 34, bottom: 70 };
  const max = Math.max(...values.map((item) => item.value), 1);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  ctx.strokeStyle = "#dce4ec";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, height - pad.bottom);
  ctx.lineTo(width - pad.right, height - pad.bottom);
  ctx.stroke();

  ctx.fillStyle = "#687489";
  ctx.font = "22px Inter, sans-serif";
  ctx.fillText(labelOf(el.yAxis.value), pad.left, 24);

  if (type === "donut") {
    drawDonut(ctx, values, colors, width, height);
    return;
  }

  const step = plotW / values.length;
  const barW = Math.min(78, step * .48);
  const points = [];

  values.forEach((item, index) => {
    const x = pad.left + step * index + step / 2;
    const barH = item.value / max * (plotH - 10);
    const y = height - pad.bottom - barH;
    points.push([x, y]);

    if (type === "line") {
      ctx.fillStyle = colors[index % colors.length];
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawBar(ctx, x, y, barW, barH, colors[index % colors.length], type === "3d");
    }

    ctx.fillStyle = "#152033";
    ctx.font = "800 18px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(formatValue(item.value), x, y - 10);
    ctx.save();
    ctx.translate(x, height - pad.bottom + 20);
    ctx.rotate(-Math.PI / 7);
    ctx.fillStyle = "#687489";
    ctx.font = "15px Inter, sans-serif";
    ctx.fillText(item.label, 0, 0);
    ctx.restore();
  });

  if (type === "line") {
    ctx.strokeStyle = colors[0];
    ctx.lineWidth = 4;
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.stroke();
  }

  ctx.textAlign = "left";
}

function drawBar(ctx, x, y, barW, barH, color, is3d) {
  const base = el.canvas.height - 70;
  ctx.fillStyle = color;
  ctx.fillRect(x - barW / 2, y, barW, barH);
  if (!is3d) return;
  const d = 13;
  ctx.fillStyle = "rgba(21,32,51,.18)";
  ctx.beginPath();
  ctx.moveTo(x + barW / 2, y);
  ctx.lineTo(x + barW / 2 + d, y - d);
  ctx.lineTo(x + barW / 2 + d, base - d);
  ctx.lineTo(x + barW / 2, base);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.24)";
  ctx.beginPath();
  ctx.moveTo(x - barW / 2, y);
  ctx.lineTo(x - barW / 2 + d, y - d);
  ctx.lineTo(x + barW / 2 + d, y - d);
  ctx.lineTo(x + barW / 2, y);
  ctx.closePath();
  ctx.fill();
}

function drawDonut(ctx, values, colors, width, height) {
  const total = values.reduce((sum, item) => sum + item.value, 0);
  const cx = width / 2;
  const cy = height / 2 - 10;
  const radius = Math.min(width, height) * .28;
  let start = -Math.PI / 2;
  values.forEach((item, index) => {
    const slice = total ? item.value / total * Math.PI * 2 : 0;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    start += slice;
  });
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, radius * .58, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#152033";
  ctx.font = "800 30px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(formatValue(total), cx, cy + 8);
  ctx.textAlign = "left";
}

function formatValue(value) {
  if (Math.abs(value) < 10 && !Number.isInteger(value)) return value.toFixed(2);
  if (!Number.isInteger(value)) return value.toFixed(1);
  return String(value);
}

function answer(question) {
  const s = stats();
  const metric = labelOf(el.yAxis.value);
  if (question.includes("kök") || question.includes("neden")) {
    return `${s.risk.label} için ${metric} değeri ${formatValue(s.risk.value)}. İlk kontrol: ${labelOf(el.breakdown.value === "none" ? el.xAxis.value : el.breakdown.value)} kırılımı, vardiya farkı ve son bakım kaydı. Önerilen aksiyon: ${data().action}.`;
  }
  if (question.includes("toplantı") || question.includes("özet")) {
    return `Toplantı özeti: ${metric} ortalaması ${formatValue(s.avg)}. En iyi alan ${s.best.label}, öncelikli takip alanı ${s.risk.label}. Bu rapor ${data().action.toLocaleLowerCase("tr-TR")} aksiyonuyla kapatılmalı.`;
  }
  if (question.includes("kayıp") || question.includes("risk")) {
    return `En büyük kayıp ${s.risk.label} tarafında görünüyor. ${metric} değeri ${formatValue(s.risk.value)} ve ortalamadan ${formatValue(Math.abs(s.risk.value - s.avg))} ayrışıyor.`;
  }
  return `${metric} için seçili raporda ${s.risk.label} takip edilmeli. Ortalama ${formatValue(s.avg)}, en iyi alan ${s.best.label}.`;
}

function pushMessage(text, type = "bot") {
  const node = document.createElement("div");
  node.className = `message ${type}`;
  node.textContent = text;
  el.chat.appendChild(node);
  el.chat.scrollTop = el.chat.scrollHeight;
}

function updateAgentPlan(mode = "chart") {
  const labels = {
    chart: ["Grafik ve rapor isteği", "Semantic alanlar seçildi", "Kullanıcı kaydı bekleniyor"],
    file: ["Dosya analizi isteği", "PDF/Excel alanları çıkarıldı", "Grafik önerisi hazır"],
    history: ["Geçmiş kıyas isteği", "Kayıtlı rapor hafızası tarandı", "Onay bekleniyor"],
    saved: ["Rapor kaydetme", "Chart definition hazır", "Dashboard'a eklendi"]
  };
  const current = labels[mode] || labels.chart;
  document.getElementById("agentPlan").innerHTML = current.map((text, index) => `
    <div class="${index < 2 || mode === "saved" ? "done" : ""}">
      <strong>${index + 1}. ${["Niyet", "Veri", "Onay"][index]}</strong>
      <span>${text}</span>
    </div>
  `).join("");
}

function setTemplate(name) {
  el.dataset.value = name;
  fillControls();
  const defaults = {
    oee: ["machine_name", "oee", "shift_name", "bar"],
    downtime: ["machine_name", "downtime_min", "reason", "bar"],
    scrap: ["product_code", "scrap_cost", "defect_reason", "bar"],
    energy: ["machine_name", "kwh_per_part", "shift_name", "line"],
    purchase: ["product", "quality_score", "supplier", "bar"]
  };
  const [x, y, b, chart] = defaults[name];
  el.xAxis.value = x;
  el.yAxis.value = y;
  el.breakdown.value = b;
  el.chartType.value = chart;
  renderAll();
}

function saveReport() {
  const item = document.createElement("div");
  item.innerHTML = `<strong>${data().title}</strong><span>${labelOf(el.xAxis.value)} / ${labelOf(el.yAxis.value)} | ${el.dateRange.options[el.dateRange.selectedIndex].text}</span>`;
  el.saved.prepend(item);
  document.getElementById("draftStatus").textContent = "Onaylandı ve kaydedildi";
  updateAgentPlan("saved");
  pushMessage(`Rapor kaydedildi: ${data().title}. Yönetici panosuna eklenmeye hazır.`);
}

function renderAll() {
  el.chartTitle.textContent = data().title;
  el.chartMeta.textContent = data().meta;
  renderFields();
  renderKpis();
  drawChart();
  renderInsights();
  renderQuery();
}

el.dataset.addEventListener("change", () => {
  fillControls();
  renderAll();
  pushMessage(`${data().title} raporuna geçtim. Alanlar ve güvenli sorgu otomatik güncellendi.`);
});

["xAxis", "yAxis", "breakdown", "dateRange", "chartType", "palette"].forEach((id) => {
  el[id].addEventListener("change", renderAll);
});

el.fieldSearch.addEventListener("input", renderFields);

document.querySelectorAll("[data-template]").forEach((button) => {
  button.addEventListener("click", () => {
    setTemplate(button.dataset.template);
    pushMessage(`${button.textContent} şablonu açıldı. Grafiği yorumlayabilirim.`);
  });
});

document.querySelectorAll("[data-doc]").forEach((button) => {
  button.addEventListener("click", () => {
    setTemplate(button.dataset.doc);
    updateAgentPlan("file");
    pushMessage(`Dosyadan önerilen "${button.textContent}" grafiği oluşturuldu. İsterseniz raporu kaydedebilirsiniz.`);
  });
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    pushMessage(button.dataset.question, "user");
    pushMessage(answer(button.dataset.question));
  });
});

document.getElementById("explainChart").addEventListener("click", () => {
  pushMessage("Grafiği yorumla.", "user");
  pushMessage(answer("Yöneticiye toplantı özeti çıkar."));
});

document.getElementById("saveChart").addEventListener("click", saveReport);
document.getElementById("approveReport").addEventListener("click", saveReport);
document.getElementById("simulateFile").addEventListener("click", () => {
  setTemplate("purchase");
  updateAgentPlan("file");
  pushMessage("Excel analizi simüle edildi. Ürün, fiyat, kalite ve tedarikçi alanları bulundu.");
});
document.getElementById("exportReport").addEventListener("click", () => {
  pushMessage("Export hazırlandı.", "user");
  pushMessage("Bu rapor PDF, Excel veya PowerPoint çıktısı olarak hazırlanabilir. İlk öneri: yönetici toplantısı için PDF + ek veri için Excel.");
});

document.getElementById("intentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.getElementById("intentInput").value.trim();
  if (!text) return;
  pushMessage(text, "user");
  const lower = text.toLocaleLowerCase("tr-TR");
  if (lower.includes("excel") || lower.includes("pdf") || lower.includes("dosya")) {
    setTemplate("purchase");
    updateAgentPlan("file");
    pushMessage("Dosya odaklı analiz akışı seçildi. Sistem tablo alanlarını anlamlandırıp grafik önerisi oluşturdu.");
    return;
  }
  if (lower.includes("geçen") || lower.includes("kıyas") || lower.includes("karşılaştır")) {
    setTemplate("oee");
    updateAgentPlan("history");
    pushMessage("Rapor hafızası tarandı. Geçmiş OEE raporu ile mevcut seçili metrik kıyaslanmaya hazır.");
    return;
  }
  if (lower.includes("duruş") || lower.includes("kayıp")) {
  setTemplate("downtime");
    updateAgentPlan("chart");
    pushMessage("Duruş analizi raporu oluşturuldu. En yüksek kayıp ve kök neden kırılımı grafiğe aktarıldı.");
    return;
  }
  setTemplate("oee");
  updateAgentPlan("chart");
  pushMessage("İsteğe uygun rapor taslağı oluşturuldu. Kaydetmeden önce grafiği ve alanları düzenleyebilirsiniz.");
});

document.querySelectorAll("[data-intent]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("intentInput").value = button.dataset.intent;
    document.getElementById("intentForm").dispatchEvent(new SubmitEvent("submit", { cancelable: true, bubbles: true }));
  });
});

document.querySelectorAll("[data-source]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-source]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const source = button.dataset.source;
    if (source === "erp") setTemplate("purchase");
    if (source === "file") {
      setTemplate("scrap");
      updateAgentPlan("file");
    }
    if (source === "saved") {
      setTemplate("oee");
      updateAgentPlan("history");
    }
    if (source === "mes") setTemplate("downtime");
    pushMessage(`${button.textContent} kaynağı seçildi. Veri kataloğu anlamlandırılmış alanlarla güncellendi.`);
  });
});

document.getElementById("queryToggle").addEventListener("click", () => {
  const panel = document.querySelector(".security-panel");
  panel.classList.toggle("show-query");
  document.getElementById("queryToggle").textContent = panel.classList.contains("show-query")
    ? "Teknik sorgu detayını gizle"
    : "Teknik sorgu detayını göster";
});

el.chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = el.chatQuestion.value.trim();
  if (!question) return;
  pushMessage(question, "user");
  pushMessage(answer(question.toLocaleLowerCase("tr-TR")));
  el.chatQuestion.value = "";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

window.__mvp = {
  setTemplate,
  saveReport,
  answer,
  renderAll,
  renderArchitectureDetail
};

fillControls();
renderArchitectureFlow();
renderArchitectureDetail(selectedArchitectureNode);
renderAll();
