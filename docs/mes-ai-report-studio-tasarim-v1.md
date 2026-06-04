# MES AI Report Studio - Urun ve Teknik Tasarim Dokumani v1

Tarih: 2026-05-20  
Durum: Tasarim / karar dokumani  
Kapsam: MES verileri, ERP verileri, kullanici tasarimli grafikler, dogal dil ile rapor uretimi, PDF/Excel analizleri, Turkce karar asistani

> Not: Bu dokuman icinde gercek DB sifresi veya gizli bilgi tutulmaz. Baglanti bilgileri uygulamada `.env`, secret manager veya kurumun guvenli konfig yonetimi uzerinden alinmalidir.

---

## 1. Yonetici Ozeti

Bu projenin hedefi klasik bir dashboard yapmak degildir. Hedef, kullanicinin hem secerek hem de dogal dil ile veriyle calisabildigi bir **AI destekli MES Report Studio** olusturmaktir.

Sistem su kabiliyetleri saglar:

1. Kullanici UI uzerinden veri alanlari secer ve kendi grafigini olusturur.
2. Olusturulan grafik, kullanici onayindan sonra veritabanina **grafik tanimi** olarak kaydedilir.
3. Kullanici dogal dille soru sordugunda sistem gerekli ise SQL sorgusu, grafik, tablo, aciklama veya rapor uretir.
4. PDF/Excel yuklendiginde dosya okunur, tablo ve metinler anlamlandirilir, grafik/rapor onerileri uretilir.
5. Sistem gecmiste olusturulan grafik ve raporlari hatirlar.
6. Gerektiginde raporlar PDF, Excel veya PowerPoint olarak disa aktarilabilir.
7. Tum yapi SaaS/cok musterili dusunceye uygun tasarlanir.

En kisa tanim:

```text
Kullanici niyeti -> veri bul -> analiz et -> gorsellestir -> acikla -> onayla -> kaydet/export et
```

---

## 2. Cozulmek Istenen Problem

Mevcut MES/ERP sistemlerinde veri vardir, fakat karar alma icin kullanilabilir hale gelmesi zordur. Tipik problemler:

- Kullanici tablo ve kolon isimlerini bilmez.
- Teknik ekip disinda kimse SQL yazamaz.
- Dashboardlar sabittir; yeni ihtiyac icin yazilimci gerekir.
- PDF/Excel gibi dokumanlar ayri kalir, sistem verisiyle birlikte yorumlanamaz.
- Yoneticiler grafik degil karar ister: "Nerede kayip var?", "Neden oldu?", "Ne yapmaliyiz?"
- MES verisi zaman serisi, ERP verisi is sureci verisi, dosya verisi ise dokumandir; bunlar tek ekranda birlesmez.

Bu sistem bu problemleri su sekilde cozer:

- Ham tablo/kolonlar yerine anlamlandirilmis alanlar gosterir.
- Grafik olusturmayi UI secimlerine indirger.
- Dogal dil sorularini SQL, RAG veya grafik yorumuna yonlendirir.
- PDF/Excel dosyalarini gecici olarak isleyip rapora cevirir.
- Sonucu grafik, tablo, aciklama ve aksiyon onerisi olarak sunar.

---

## 3. Temel Urun Senaryolari

### 3.1 UI ile Grafik Olusturma

Kullanici sunlari secer:

- Veri kaynagi: MES, ERP, dosya, kayitli rapor
- Rapor amaci: OEE, durus, satis, stok, kalite, enerji, satin alma
- X ekseni: makine, urun, vardiya, tedarikci, tarih
- Y ekseni: OEE, durus suresi, satis tutari, fire orani, enerji tuketimi
- Kirilim: vardiya, operator, durus nedeni, urun grubu
- Filtre: tarih, makine, urun, lokasyon, tenant
- Grafik tipi: bar, line, pie/donut, heatmap, table, 3D sunum
- Tema/stil: kurumsal, risk, firsat, sunum

Sonra sistem grafik onizlemesini gosterir. Kullanici onaylarsa grafik kaydedilir.

Kaydedilen sey grafik resmi degildir. Kaydedilen sey grafik tanimidir:

```json
{
  "title": "Makine Bazli Durus Suresi",
  "dataset_id": "mes_downtime",
  "chart_type": "bar",
  "x_axis": "machine_name",
  "y_axis": "downtime_minutes",
  "breakdown": "reason",
  "filters": {
    "date_range": "last_7_days"
  },
  "tenant_id": "tenant_001",
  "created_by": "user_123"
}
```

Neden boyle?

- Grafik her acildiginda guncel veriyle tekrar uretilebilir.
- Chatbot grafigin ne anlattigini anlayabilir.
- Ayni grafik farkli tarih/filtreyle tekrar kullanilabilir.
- Export ve dashboard yerlestirme kolaylasir.

---

### 3.2 Dogal Dil ile Grafik/Rapor Uretme

Kullanici sunlari yazabilir:

```text
Mart ayi satis grafigini cikar.
Gecen ay en cok duran makineleri raporla.
Bu PDF'e gore urun bazli fiyat degisimini goster.
Son 30 gunde fire orani artan urunleri tablo yap.
Bunu yoneticilere sunulacak kisa rapor haline getir.
```

Sistem once kullanici niyetini siniflandirir:

- SQL sorusu mu?
- Grafik uretme istegi mi?
- Mevcut grafik yorumu mu?
- PDF/Excel dosyasi uzerinden analiz mi?
- Rapor yazma/export istegi mi?
- Gecmis raporla karsilastirma mi?

Sonra ilgili ajan calisir.

---

### 3.3 PDF/Excel'den Rapor Uretme

Kullanici dosya yukler ve sunu ister:

```text
Bu Excel'e uygun grafik cikar.
Bu PDF'i gecen ayki satis grafigiyle karsilastir.
Bu kalite raporunu tablo, grafik ve yonetici ozeti olarak hazirla.
```

Sistem adimlari:

1. Dosyayi gecici alana yukler.
2. Dosya tipini belirler: PDF, XLSX, CSV.
3. Tablo ve metinleri cikarir.
4. Kolonlari anlamlandirir: tarih, sayi, kategori, para, yuzde.
5. Grafik onerileri uretir.
6. Kullanici onaylarsa rapor/grafik uretir.
7. Dosya kalici saklanmaz; islem bitince silinir.
8. Gerekli metadata, ozet ve grafik tanimi saklanabilir.

Neden dosyayi kalici saklamiyoruz?

- Ilk faz icin veri gizliligi ve depolama maliyeti azalir.
- Musteri sozlesmesine gore ileride degistirilebilir.
- Rapor tekrarlanabilirligi icin dosyanin kendisi yerine cikarilan metadata/ozet tutulabilir.

---

### 3.4 Gecmis Grafik Hafizasi

Sistem gecmiste olusturulan grafik ve raporlari hatirlamalidir.

Ornek:

```text
Bunu gecen ayki Mart satis grafigiyle karsilastir.
Gecen hafta kaydettigim durus raporunu ac.
Bu raporu yonetici dashboard'undaki OEE kartinin yanina ekle.
```

Bunun icin:

- `chart_definitions`
- `report_definitions`
- `saved_insights`
- `chat_sessions`
- `chat_messages`

tablolarina ihtiyac vardir.

---

## 4. Mevcut Veritabani Incelemesi

Verilen PostgreSQL baglantisinda default `postgres` database bos gorunmektedir. Asil veri farkli database'lerdedir.

Tespit edilen onemli database'ler:

- `CDL_MES_EVENTS`
- `CDL_ERP_PRD`
- `CDL_ERP_DEV`
- `CDL_DMS`
- `CDL_AI`

### 4.1 MES Verisi: CDL_MES_EVENTS

Bu database sistem icin cok uygundur. Makine/zaman serisi verisi burada duruyor.

Onemli tablolar:

```text
events
aggregatedevents
machine_state_1m
machine_counts_1m
machine_state_intervals
machine_counter_deltas
```

Ornek alanlar:

```text
events.machine_id
events.data_item_id
events.event_timestamp
events.value_numeric
events.value_text
events.unit

machine_state_1m.machine_id
machine_state_1m.minute_ts
machine_state_1m.run_seconds
machine_state_1m.idle_seconds
machine_state_1m.down_seconds

machine_counts_1m.machine_id
machine_counts_1m.minute_ts
machine_counts_1m.total_count
```

Bu tablolardan uretilmesi mantikli grafikler:

- Makine bazli durus suresi
- Dakika bazli calisma/bekleme/durus grafigi
- Makine bazli uretim adedi
- Zaman serisi sensör trendleri
- OEE hesaplama icin ham bilesenler
- Durus araligi analizi
- Makine durum dagilimi

### 4.2 ERP Verisi: CDL_ERP_PRD

Bu database cok buyuktur:

```text
1753 tablo
17879 kolon
```

Bu durum iki sonuc dogurur:

1. Veri zenginligi yuksek.
2. Ham tablo/kolonlar kullaniciya kesinlikle acilmamali.

ERP tarafinda muhtemel alanlar:

- urun
- stok
- satis
- satin alma
- kalite
- personel
- tedarikci
- siparis
- maliyet

Bu alanlar AI Report Studio icin gereklidir, fakat dogrudan kullanilamaz. Araya semantic layer gerekir.

---

## 5. Semantic Layer / Veri Katalogu

Bu sistemin en kritik parcasi semantic layer'dir.

Kullaniciya sunu gostermeyecegiz:

```text
public.machine_state_1m.down_seconds
codleanhist.transhist.matdocseq
```

Kullanici sunu gorecek:

```text
Duruş Süresi
Makine
Üretim Adedi
Ürün
Satış Tutarı
Alım Fiyatı
Fire Oranı
Vardiya
Operatör
```

Semantic layer su sorulara cevap verir:

- Bu alan hangi tabloda?
- Hangi kolon?
- Veri tipi ne?
- Hangi aggregation desteklenir?
- Filtrelenebilir mi?
- X ekseni olabilir mi?
- Y ekseni olabilir mi?
- Hangi birimle gosterilir?
- Hangi es anlamlilari vardir?
- Hangi tenant/musteri icin gecerlidir?

Ornek semantic field:

```json
{
  "field_id": "downtime_minutes",
  "display_name": "Duruş Süresi",
  "source_table": "public.machine_state_1m",
  "source_column": "down_seconds",
  "transform": "down_seconds / 60",
  "data_type": "number",
  "unit": "dk",
  "allowed_roles": ["admin", "manager", "maintenance"],
  "synonyms": ["duruş", "stop", "arıza süresi", "bekleme"],
  "can_be_x_axis": false,
  "can_be_y_axis": true,
  "default_aggregation": "sum"
}
```

Neden gerekli?

- ERP database cok buyuk.
- Kullanici teknik kolon bilmez.
- Text-to-SQL araclarinin dogru SQL yazmasi icin is anlami gerekir.
- Grafik builder'in dogru alanlari onermesi gerekir.
- Guvenlik icin kullanici sadece izinli alanlari gormelidir.

---

## 6. Onerilen Teknik Mimari

```text
Custom UI (React + ECharts)
        |
        v
FastAPI Backend
        |
        v
LangGraph Orchestrator
        |
        +--> SQL/Data Agent
        +--> Chart Agent
        +--> Document Agent
        +--> Report Writer Agent
        +--> Memory/History Agent
        |
        v
PostgreSQL / ERP DB / Vector DB / Temporary File Store
        |
        v
JSON Chart Spec + Table Data + Turkish Explanation + Export
```

---

## 7. Teknoloji Kararlari

### 7.1 Custom UI: React veya Vue

Karar: AdminLTE yerine ozel UI.

Neden?

- Report Studio klasik admin panel degil.
- Kullanici grafik tasarlayacak, filtre sececek, asistanla konusacak.
- Sag panel asistan, orta grafik, sol veri katalogu gibi ozel layout gerekiyor.
- Musteriye premium ve modern bir deneyim sunmak istiyoruz.

React/Vue secimi:

- React ekosistemi ECharts, grid layout, query state ve AI streaming icin cok zengin.
- Vue de gayet uygun; ekip hangi frameworkte rahatsa o secilebilir.
- Benim onerim: ekip React biliyorsa React + TypeScript.

Neden AdminLTE degil?

- AdminLTE Bootstrap tabanli klasik dashboard hissi verir.
- Hedefimiz ProManage Report Factory benzeri modern ve urune ozel bir deneyim.
- AdminLTE ic admin panelde kullanilabilir ama musteriye acilan ana deneyim icin ideal degil.

---

### 7.2 Grafik Motoru: Apache ECharts

Karar: ECharts ana grafik motoru olsun.

Neden?

- Apache ECharts acik kaynak bir JavaScript gorsellestirme kutuphanesidir.
- Resmi ozellik sayfasinda PC ve mobil icin optimize oldugu, modern tarayicilarla uyumlu oldugu belirtilir.
- Line, bar, scatter, pie, heatmap, graph, treemap, gauge gibi cok sayida grafik tipini destekler.
- Dataset ve encode yapisi sayesinde veri ile gorsel konfigurasyon ayrilabilir.
- Interaktif grafikler icin tooltip, zoom, legend, filtre, secim gibi kabiliyetler vardir.

Bizim icin onemi:

- LLM grafik cizmez; LLM sadece chart spec uretir.
- Frontend ECharts ile bu spec'i gorsellestirir.
- Bu sayede grafikler deterministik, test edilebilir ve hizli olur.

Ornek chart spec:

```json
{
  "chart_type": "bar",
  "title": "Makine Bazlı Duruş Süresi",
  "x": "machine_name",
  "y": "downtime_minutes",
  "series": [
    { "machine_name": "CNC-01", "downtime_minutes": 292 },
    { "machine_name": "CNC-02", "downtime_minutes": 146 }
  ]
}
```

Alternatifler:

- Plotly: bilimsel/3D grafiklerde guclu, ancak dashboard UX icin bazen agir kalabilir.
- Recharts: React icin kolay, fakat kompleks MES raporlama icin ECharts kadar guclu degil.
- Nivo: guzel tasarimli ama buyuk/karma veri senaryolarinda ECharts daha esnek.

Karar:

```text
Ana grafik motoru: ECharts
Ozel 3D/sunum ihtiyaci: ECharts GL veya Plotly ile PoC
```

Kaynak: Apache ECharts resmi sayfasinda cok sayida chart tipi, interaktif ve ozellestirilebilir grafik desteği anlatilir.

---

### 7.3 Backend: FastAPI

Karar: Yeni AI Report Studio backend'i FastAPI ile tasarlansin.

Neden?

- API tabanli modern frontend icin uygun.
- Async isler, streaming cevaplar ve dosya yukleme akislari daha rahat yonetilir.
- Pydantic ile request/response modelleri net tanimlanir.
- FastAPI resmi dokumaninda OpenAPI tabanli otomatik dokumantasyon, Swagger UI ve ReDoc destegi vardir.
- Gelistirici ekibin endpointleri test etmesi kolaylasir.

Bizim kullanim alanlari:

- `/api/report-studio/datasets`
- `/api/report-studio/fields`
- `/api/report-studio/preview`
- `/api/report-studio/save`
- `/api/chat/ask`
- `/api/files/analyze`
- `/api/reports/export`
- `/api/history/charts`

Neden mevcut Flask degil?

- Mevcut repo Flask ile calisiyor ve korunabilir.
- Ancak yeni AI ajan, dosya isleme, async job, streaming ve buyuyen API ihtiyaclari icin FastAPI daha uygun.
- Gecis bir anda olmak zorunda degil. Ilk PoC mevcut Flask yanina ayri FastAPI servis olarak kurulabilir.

Karar:

```text
Mevcut sistem: korunur
Yeni AI Report Studio API: FastAPI servis olarak baslatilir
```

---

### 7.4 Orkestrasyon: LangGraph

Karar: LangGraph sinirli ve kontrollu agent orkestrasyonu icin kullanilsin.

Neden?

- Kullanici istegi tek tip degil.
- Bazen SQL gerekir.
- Bazen PDF/Excel gerekir.
- Bazen mevcut grafik yorumu gerekir.
- Bazen rapor yazimi/export gerekir.

LangGraph burada stateful akisi yonetir:

```text
Kullanici istegi
  -> intent_router
  -> data_agent veya document_agent
  -> chart_agent
  -> report_writer
  -> safety_review
  -> response
```

LangGraph resmi dokumaninda stateful, uzun sureli agent workflow'lari icin dusuk seviyeli bir orchestration framework olarak konumlanir. Bu bizim cok adimli rapor uretim akisimiza uyar.

Dikkat:

- Her seyi ajan yapmamak gerekir.
- Deterministik kodla cozulmesi gereken isler ajan olmamali.
- SQL validator, permission check, tenant filter gibi isler klasik kod olmali.

LangGraph nerede kullanilir?

- Intent routing
- Multi-step workflow
- Agent state
- Hata/fallback akislari
- Insan onayi gerektiren adimlar

LangGraph nerede kullanilmaz?

- SQL dogrulama
- Grafik cizme
- Yetki kontrolu
- Dosya silme
- Tenant enforcement

---

### 7.5 Text-to-SQL: Vanna veya WrenAI PoC

Karar: Text-to-SQL icin Vanna/WrenAI PoC yapilsin, fakat dogrudan cekirdek bagimlilik yapilmasin.

Problem:

Kullanici sunu sorar:

```text
Dün en fazla plansız duruş hangi makinedeydi?
Mart ayında en çok satış yapan ürün hangisi?
Son 30 günde fire oranı artan ürünleri göster.
```

Bu istekleri SQL'e cevirmek gerekir.

Vanna:

- Dogal dilden SQL uretme ve veritabanina soru sorma konusunda kullanisli bir arac.
- PoC icin degerli.
- Ancak repo durumu ve uzun vadeli bakim riski incelenmelidir.

WrenAI:

- Semantic/context layer ve governed SQL yaklasimi nedeniyle bizim projeye daha yakin olabilir.
- ERP gibi buyuk ve karma semalarda is anlamini yonetmek icin daha uygun olabilir.

Bizim kararimiz:

```text
Faz 1: Kendi semantic layer + guvenli SQL endpoint
Faz 2: Vanna/WrenAI PoC
Faz 3: Hangisi daha dogruysa sinirli kapsamda entegre et
```

En kritik nokta:

SQL agent ne uretirse uretsin, direkt DB'ye gitmeyecek.

```text
Generated SQL
  -> SQL parser/validator
  -> SELECT-only check
  -> tenant filter injection/check
  -> table allowlist
  -> timeout
  -> row limit
  -> read-only user
  -> execution
```

---

### 7.6 Dokuman/RAG: LlamaIndex

Karar: PDF/Excel/dokuman akislari icin LlamaIndex degerlendirilsin.

Neden?

- LlamaIndex LLM uygulamalari icin veri baglama, RAG, dokuman parcalama, retrieval ve response synthesis akislari sunar.
- Resmi dokumaninda RAG icin dokumanlarin node/chunk haline getirilmesi, sorguya gore ilgili chunk'larin getirilmesi ve cevap sentezi anlatilir.
- PDF, Excel, prosedur, kalite raporu, bakim dokumani gibi veriler icin uygundur.

Bizim kullanim:

```text
PDF/Excel upload
  -> text/table extraction
  -> chunking
  -> embedding
  -> temporary/vector index
  -> user query
  -> retrieved context
  -> report/chart recommendation
```

Dikkat:

- Excel icin dogrudan pandas/openpyxl daha deterministik olabilir.
- LlamaIndex daha cok dokuman semantigi ve RAG icin kullanilmali.
- Dosya kalici saklanmayacaksa temporary index stratejisi gerekir.

Karar:

```text
Excel tablo okuma: pandas/openpyxl
PDF metin/tablo okuma: PyMuPDF + tablo extractor
RAG/dokuman soru-cevap: LlamaIndex
Vector store: pgvector veya Qdrant
```

---

### 7.7 Vector DB: pgvector veya Qdrant

Kullanim alanlari:

- Yuklenen dokuman ozetleri
- Rapor hafizasi
- Gecmis grafik aciklamalari
- Semantic field arama
- Kullanici dogal dil aramalarinda ilgili alan bulma

Baslangic onerisi:

```text
Mevcut PostgreSQL ekosistemi nedeniyle pgvector ile basla.
Veri buyurse veya RAG yogunlasirsa Qdrant'a gec.
```

Neden pgvector?

- PostgreSQL zaten sistemde var.
- Operasyonel karmasiklik az.
- Ilk MVP icin yeterli.

Neden Qdrant?

- Daha buyuk olcekli vector search ihtiyacinda daha performansli/yonetilebilir olabilir.
- Multi-tenant vector collection senaryolari icin dusunulebilir.

---

### 7.8 Export: PDF, Excel, PowerPoint

Kullanici raporu disari almak isteyebilir.

Fazlar:

1. PDF export
2. Excel export
3. PowerPoint export

Neden gerekli?

- Yoneticiler toplantida PDF/PPT ister.
- Kalite, bakim, uretim ekipleri Excel uzerinden calismaya devam edebilir.
- Musteriye deger algisi artar.

Teknik:

- PDF: server-side HTML -> PDF rendering
- Excel: openpyxl/xlsxwriter
- PowerPoint: python-pptx veya frontend template export

---

## 8. Ajan Mimarisi

### 8.1 Intent Router

Gorev:

Kullanici istegini siniflandirir.

Ornek intentler:

- `create_chart`
- `query_database`
- `analyze_chart`
- `analyze_file`
- `write_report`
- `compare_with_history`
- `export_report`

Neden gerekli?

Tek bir chatbot prompt'u ile tum sistemi yonetmeye calismak risklidir. Router, dogru araci calistirir.

---

### 8.2 SQL/Data Agent

Gorev:

- Semantic layer uzerinden dogru dataset/field bulur.
- SQL taslagi uretir.
- SQL validator'a gonderir.
- Sonucu tablo halinde dondurur.

Bu agent DB'ye direkt yazamaz.

---

### 8.3 Chart Agent

Gorev:

- Veriye uygun grafik tipini secer.
- Chart spec uretir.
- Eksenleri, basligi, renk temasini ve insight metnini olusturur.

Grafik cizmez.

Yanlis yaklasim:

```text
LLM grafik cizsin.
```

Dogru yaklasim:

```text
LLM chart spec uretsin, frontend ECharts cizsin.
```

---

### 8.4 Document Agent

Gorev:

- PDF/Excel dosyasini okur.
- Tablo ve metinleri cikarir.
- Alanlari anlamlandirir.
- Grafik onerileri uretir.
- RAG gerekiyorsa LlamaIndex akisini baslatir.

---

### 8.5 Report Writer Agent

Gorev:

- Grafik ve tablo sonuclarini yonetici diline cevirir.
- Kisa ozet, detayli analiz ve aksiyon onerisi uretir.
- Export edilecek rapor metnini hazirlar.

Ornek cikti:

```text
Son 30 gunde en yuksek durus CNC-01 makinesinde gorulmustur.
Toplam durus suresi 292 dakikadir.
Durusun ana nedeni kalip degisim surelerinin uzamasidir.
Ilk aksiyon olarak kalip degisim sureci icin SMED analizi onerilir.
```

---

### 8.6 Memory/History Agent

Gorev:

- Gecmis grafik ve raporlari bulur.
- Kullanici "gecen ayki rapor" dediginde ilgili kaydi getirir.
- Yeni raporu eski raporla karsilastirir.

Bu agent kalici dosyaya degil, kayitli chart/report metadata'sina dayanir.

---

## 9. Guvenlik ve Yetki

Bu sistemde en kritik risk SQL ve veri erisimidir.

### 9.1 DB Kullanici Yetkisi

Uygulama `postgres` admin kullanicisi ile calismamalidir.

Oneri:

```sql
CREATE USER mes_ai_reader WITH PASSWORD '...';
GRANT CONNECT ON DATABASE "CDL_MES_EVENTS" TO mes_ai_reader;
GRANT USAGE ON SCHEMA public TO mes_ai_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO mes_ai_reader;
```

ERP tarafinda dogrudan tum tablolara SELECT vermek yerine view veya semantic allowlist tercih edilmelidir.

### 9.2 SQL Validator

Kurallar:

- Sadece SELECT
- INSERT/UPDATE/DELETE/DROP/ALTER yasak
- `;` ile coklu sorgu yasak
- Allowlist disi tablo yasak
- Tenant filtresi zorunlu
- LIMIT zorunlu
- Timeout zorunlu

### 9.3 Tenant Izolasyonu

SaaS/cok musterili yapi icin her kayit tenant farkindaligi tasimalidir.

```text
tenant_id
organization_id
user_id
role_id
```

Her sorgu tenant filtreli calismalidir.

### 9.4 Dosya Guvenligi

PDF/Excel yukleme icin:

- Dosya boyutu limiti
- Dosya tipi kontrolu
- Antivirus/malware taramasi
- Temporary storage
- Islem sonrasi silme
- Loglama

---

## 10. Uygulama Veritabani Tasarimi

AI Report Studio icin ayri uygulama tablolari gerekir.

### 10.1 semantic_datasets

```sql
CREATE TABLE semantic_datasets (
  id UUID PRIMARY KEY,
  tenant_id UUID NULL,
  name TEXT NOT NULL,
  display_name TEXT NOT NULL,
  description TEXT,
  source_database TEXT NOT NULL,
  source_schema TEXT NOT NULL,
  source_table TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 10.2 semantic_fields

```sql
CREATE TABLE semantic_fields (
  id UUID PRIMARY KEY,
  dataset_id UUID NOT NULL,
  field_key TEXT NOT NULL,
  display_name TEXT NOT NULL,
  source_column TEXT NOT NULL,
  expression TEXT,
  data_type TEXT NOT NULL,
  unit TEXT,
  synonyms JSONB NOT NULL DEFAULT '[]',
  can_be_dimension BOOLEAN NOT NULL DEFAULT FALSE,
  can_be_measure BOOLEAN NOT NULL DEFAULT FALSE,
  default_aggregation TEXT,
  is_filterable BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 10.3 chart_definitions

```sql
CREATE TABLE chart_definitions (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  owner_user_id UUID NOT NULL,
  title TEXT NOT NULL,
  chart_type TEXT NOT NULL,
  dataset_id UUID NOT NULL,
  x_field_id UUID,
  y_field_id UUID,
  breakdown_field_id UUID,
  filters JSONB NOT NULL DEFAULT '{}',
  style JSONB NOT NULL DEFAULT '{}',
  semantic_description TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 10.4 report_definitions

```sql
CREATE TABLE report_definitions (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  owner_user_id UUID NOT NULL,
  title TEXT NOT NULL,
  sections JSONB NOT NULL,
  linked_chart_ids JSONB NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 10.5 chat_sessions / chat_messages

```sql
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  user_id UUID NOT NULL,
  context_type TEXT,
  context_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE chat_messages (
  id UUID PRIMARY KEY,
  session_id UUID NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### 10.6 uploaded_file_jobs

Dosyalar kalici saklanmayacak olsa bile islem kaydi tutulabilir.

```sql
CREATE TABLE uploaded_file_jobs (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  user_id UUID NOT NULL,
  original_filename TEXT NOT NULL,
  file_type TEXT NOT NULL,
  status TEXT NOT NULL,
  extracted_schema JSONB,
  generated_suggestions JSONB,
  file_deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 11. API Tasarimi

### 11.1 Veri Katalogu

```text
GET /api/datasets
GET /api/datasets/{id}/fields
GET /api/fields/search?q=durus
```

### 11.2 Grafik Builder

```text
POST /api/charts/preview
POST /api/charts/save
GET /api/charts
GET /api/charts/{id}
POST /api/charts/{id}/explain
```

### 11.3 Chat

```text
POST /api/chat/ask
GET /api/chat/sessions
GET /api/chat/sessions/{id}
```

### 11.4 Dosya

```text
POST /api/files/analyze
POST /api/files/{job_id}/generate-chart
POST /api/files/{job_id}/generate-report
```

### 11.5 Export

```text
POST /api/reports/{id}/export/pdf
POST /api/reports/{id}/export/xlsx
POST /api/reports/{id}/export/pptx
```

---

## 12. Akislar

### 12.1 UI ile Grafik Olusturma Akisi

```text
1. Kullanici Rapor Stüdyosu'nu acar.
2. Frontend /api/datasets endpointinden anlamli veri setlerini alir.
3. Kullanici veri seti secer.
4. Frontend ilgili semantic fields listesini alir.
5. Kullanici X/Y/kirilim/filtre/grafik tipi secer.
6. Frontend /api/charts/preview cagirir.
7. Backend semantic layer uzerinden guvenli SQL olusturur.
8. SQL validator sorguyu kontrol eder.
9. Read-only DB kullanicisi ile veri cekilir.
10. Backend chart spec + data dondurur.
11. Frontend ECharts ile grafigi cizer.
12. Kullanici onaylarsa /api/charts/save cagrilir.
```

### 12.2 Dogal Dil ile Rapor Uretme Akisi

```text
1. Kullanici: "Mart ayi satis grafigini cikar."
2. FastAPI istegi LangGraph'e iletir.
3. Intent Router istegi query_database + create_chart olarak siniflandirir.
4. SQL/Data Agent semantic layer uzerinden ilgili alanlari bulur.
5. SQL uretir, validator'dan gecer.
6. Veri cekilir.
7. Chart Agent chart spec uretir.
8. Report Writer kisa Turkce aciklama uretir.
9. Frontend grafik + tablo + aciklamayi gosterir.
10. Kullanici onaylarsa kaydedilir.
```

### 12.3 PDF/Excel ile Rapor Uretme Akisi

```text
1. Kullanici dosya yukler.
2. Backend dosyayi temporary alana kaydeder.
3. Dosya tipi ve guvenlik kontrolleri yapilir.
4. Excel ise pandas/openpyxl ile tablo okunur.
5. PDF ise PyMuPDF/tablo extractor ile metin ve tablolar cikarilir.
6. LlamaIndex gerekiyorsa chunk + retrieval akisi kurulur.
7. Sistem grafik ve rapor onerileri uretir.
8. Kullanici bir oneriyi secer.
9. Chart Agent chart spec uretir.
10. Report Writer aciklama yazar.
11. Dosya silinir.
12. Metadata ve kullanici onayli rapor/grafik kaydedilir.
```

---

## 13. MVP Fazlari

### Faz 0 - Tasarim ve Veri Kesfi

- DB sema kesfi
- MES tablolarinin semantic mapping'i
- ERP tarafinda urun/satis/satin alma tablolarinin bulunmasi
- UI prototipinin guncellenmesi

### Faz 1 - Grafik Builder MVP

- React + ECharts UI
- Semantic dataset/field listesi
- Grafik onizleme
- Chart definition kaydetme
- Basit dashboard'a ekleme

### Faz 2 - ChatReport MVP

- Dogal dil intent router
- Mevcut grafik uzerinden soru-cevap
- SQL agent PoC
- Turkce rapor ozeti

### Faz 3 - PDF/Excel Analizi

- Excel tablo okuma
- PDF metin/tablo okuma
- Otomatik grafik onerisi
- Dosya islem sonrasi silme

### Faz 4 - Gecmis Hafiza ve Karsilastirma

- Kayitli grafiklerle sohbet
- "Gecen ayki raporla karsilastir" akisi
- Rapor versiyonlama

### Faz 5 - Export

- PDF export
- Excel export
- PowerPoint export

### Faz 6 - Gelismis Analiz

- Anomali tespiti
- Trend analizi
- Kestirimci bakim/kalite
- Zaman serisi tahminleme

---

## 14. Riskler ve Onlemler

### Risk: SQL agent hatali veya zararli sorgu uretir

Onlem:

- SELECT-only validator
- read-only DB user
- allowlist
- tenant filter
- timeout
- limit

### Risk: ERP semasi cok buyuk

Onlem:

- Ham semayi UI'a acma
- Semantic dataset kur
- Ilk fazda sadece secili domainleri ac

### Risk: LLM yanlis yorum yapar

Onlem:

- Cevaplarda kaynak veri tablosu goster
- Sayisal hesaplari LLM'e yaptirma, kodla hesapla
- LLM sadece aciklama yazsin

### Risk: PDF/Excel parsing hatalari

Onlem:

- Kullaniciya cikarilan tablo onizlemesi goster
- Grafik uretmeden once onay al
- Dosya confidence skoru tut

### Risk: Performans

Onlem:

- Aggregated tablolar kullan
- Cache
- Query limit
- Background job
- Read replica

---

## 15. Net Sonuc

Bu proje icin dogru mimari su:

```text
Ozel UI + Semantic Layer + Guvenli SQL + LangGraph Orkestrasyon + LlamaIndex RAG + ECharts Gorsellestirme
```

En onemli kararlar:

1. AdminLTE kullanilmayacak; ozel UI yapilacak.
2. Kullanici ham tablo/kolon degil anlamlandirilmis alan gorecek.
3. Grafikler chart definition olarak kaydedilecek.
4. Dogal dil istekleri ajanlar tarafindan yonlendirilecek.
5. SQL guvenligi merkezi ve zorunlu olacak.
6. PDF/Excel dosyalari ilk fazda kalici saklanmayacak.
7. Gecmis grafik/rapor hafizasi tutulacak.
8. Export desteklenecek.
9. MES verisi icin `CDL_MES_EVENTS`, ERP verisi icin secilmis/semantic olarak filtrelenmis `CDL_ERP_PRD` kullanilacak.

Bu yapi hem musterinin gordugu urun deneyimini guclendirir hem de teknik olarak buyumeye uygun bir temel verir.

---

## 16. Kaynak Notlari

- FastAPI resmi dokumanlari OpenAPI tabanli otomatik dokumantasyon, Swagger UI ve ReDoc destegini vurgular.
- Apache ECharts resmi dokumanlari cok sayida grafik tipi, interaktif ve ozellestirilebilir grafikler, dataset/encode yaklasimi ve buyuk veri icin performans ozelliklerini anlatir.
- LangGraph resmi dokumanlari uzun sureli, stateful agent workflow'lari icin orkestrasyon runtime'i olarak konumlanir.
- LlamaIndex resmi dokumanlari RAG, dokuman chunk/node yapisi, retrieval ve response synthesis akisini aciklar.

