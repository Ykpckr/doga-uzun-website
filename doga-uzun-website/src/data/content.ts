import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

export type IconName =
  | 'balance' | 'sprout' | 'pulse' | 'bloom' | 'stride' | 'screen'
  | 'arrow' | 'close' | 'menu' | 'whatsapp' | 'instagram' | 'mail' | 'phone'
  | 'pin' | 'clock' | 'check' | 'plus' | 'leaf' | 'flask' | 'calendar' | 'chat';

export interface Service {
  id: string;
  icon: IconName;
  title: L;
  short: L;
  body: L;
  helps: Record<Lang, string[]>;
}

export const services: Service[] = [
  {
    id: 'kilo-yonetimi',
    icon: 'balance',
    title: { tr: 'Sürdürülebilir kilo yönetimi', en: 'Sustainable weight management' },
    short: {
      tr: 'Aç kalmadan, yasak listesi olmadan; bitince bırakılan değil, ömür boyu sürdürülebilen bir düzen.',
      en: 'No going hungry and no list of forbidden foods: a way of eating you keep, not one you quit.',
    },
    body: {
      tr: 'Hızlı kayıplar çoğu zaman hızlı geri döner. Birlikte, iş saatlerinize, mutfağınıza ve sevdiğiniz yemeklere uyan bir plan kuruyoruz. Porsiyon dengesini, öğün düzenini ve tokluk sinyallerini öğrendikçe kilo kaybı bir sonuç olarak geliyor.',
      en: 'Fast losses usually come back fast. Together we build a plan that fits your working hours, your kitchen and the food you love. As you learn portion balance, meal rhythm and your own fullness cues, weight loss follows as a result.',
    },
    helps: {
      tr: ['Sık sık başlayıp bırakılan diyetler', 'Akşam ve gece atıştırmaları', 'Yoğun iş temposu', 'Diyet sonrası kilonun korunması'],
      en: ['Diets that keep starting and stopping', 'Evening and late-night snacking', 'Busy work schedules', 'Keeping the weight off afterwards'],
    },
  },
  {
    id: 'fonksiyonel-beslenme',
    icon: 'sprout',
    title: { tr: 'Fonksiyonel beslenme', en: 'Functional nutrition' },
    short: {
      tr: 'Bağırsak sağlığı, enerji düşüklüğü ve uyku kalitesi için kan tahlillerinizden yola çıkan bir yaklaşım.',
      en: 'An approach that starts from your blood tests, for gut health, low energy and sleep quality.',
    },
    body: {
      tr: 'Şişkinlik, öğleden sonra çöken enerji, tatlı krizleri ya da kalitesiz uyku çoğu zaman tabağımızla ilgilidir. Tahlil sonuçlarınızı ve günlük alışkanlıklarınızı birlikte okuyup sindirimi, kan şekeri dengesini ve iltihabı destekleyen bir düzen kuruyoruz.',
      en: 'Bloating, an afternoon energy crash, sugar cravings or poor sleep are often linked to what is on our plate. We read your test results and daily habits together, then build a routine that supports digestion, blood sugar balance and inflammation.',
    },
    helps: {
      tr: ['Şişkinlik ve sindirim sorunları', 'Gün içinde enerji dalgalanmaları', 'Tatlı krizleri', 'Uyku kalitesi'],
      en: ['Bloating and digestive trouble', 'Energy swings during the day', 'Sugar cravings', 'Sleep quality'],
    },
  },
  {
    id: 'hastaliklarda-beslenme',
    icon: 'pulse',
    title: { tr: 'Hastalıklarda beslenme', en: 'Medical nutrition therapy' },
    short: {
      tr: 'İnsülin direnci, tiroid, PCOS, diyabet, hipertansiyon ve kolesterolde tedavinize eşlik eden beslenme.',
      en: 'Nutrition that supports your treatment for insulin resistance, thyroid conditions, PCOS, diabetes, high blood pressure and cholesterol.',
    },
    body: {
      tr: 'Tanı konmuş bir durumda beslenme, doktorunuzun tedavisini tamamlayan güçlü bir araçtır. Kullandığınız ilaçları, tahlil değerlerinizi ve doktorunuzun önerilerini dikkate alarak uygulanabilir bir plan hazırlıyor, değerleriniz değiştikçe planı güncelliyoruz.',
      en: 'With a diagnosed condition, nutrition is a powerful partner to your doctor’s treatment. We take your medication, test results and your doctor’s advice into account, build a plan you can actually follow, and update it as your results change.',
    },
    helps: {
      tr: ['İnsülin direnci ve diyabet', 'Hashimoto ve hipotiroidi', 'PCOS', 'Yüksek tansiyon ve kolesterol'],
      en: ['Insulin resistance and diabetes', 'Hashimoto’s and hypothyroidism', 'PCOS', 'High blood pressure and cholesterol'],
    },
  },
  {
    id: 'gebelik-emzirme',
    icon: 'bloom',
    title: { tr: 'Gebelik ve emzirme dönemi', en: 'Pregnancy and breastfeeding' },
    short: {
      tr: 'Sizin ve bebeğinizin ihtiyaçlarına göre; acele etmeden, sütü koruyarak.',
      en: 'Built around your needs and your baby’s: unhurried, and protective of your milk supply.',
    },
    body: {
      tr: 'Gebelikte doğru kilo artışı, bulantı ve kabızlık gibi şikâyetler; emzirme döneminde ise süt verimini koruyarak eski formunuza yavaş yavaş dönmek. Her dönemin ihtiyacı farklı; planınız da dönemle birlikte değişiyor.',
      en: 'In pregnancy: healthy weight gain and relief from nausea or constipation. While breastfeeding: returning to your pre-pregnancy shape gradually while protecting your milk supply. Each stage needs something different, so your plan changes with it.',
    },
    helps: {
      tr: ['Gebelik öncesi hazırlık', 'Gebelikte kilo takibi', 'Gestasyonel diyabet', 'Emzirirken sağlıklı kilo verme'],
      en: ['Preparing for pregnancy', 'Healthy weight gain in pregnancy', 'Gestational diabetes', 'Losing weight safely while breastfeeding'],
    },
  },
  {
    id: 'sporcu-beslenmesi',
    icon: 'stride',
    title: { tr: 'Aktif yaşam ve sporcu beslenmesi', en: 'Active living and sports nutrition' },
    short: {
      tr: 'Antrenman günlerinize göre makro planlama, performans ve toparlanma.',
      en: 'Macro planning around your training days, for performance and recovery.',
    },
    body: {
      tr: 'İster haftada üç gün spor salonuna gidin ister maraton hazırlığında olun: antrenman öncesi ve sonrası öğünleri, protein dağılımını ve sıvı dengesini programınıza göre ayarlıyoruz.',
      en: 'Whether you go to the gym three days a week or you are training for a marathon, we time your pre- and post-workout meals, protein and hydration around your programme.',
    },
    helps: {
      tr: ['Kas kazanımı', 'Yağ oranını düşürme', 'Dayanıklılık sporları', 'Antrenman sonrası toparlanma'],
      en: ['Building muscle', 'Lowering body fat', 'Endurance sports', 'Recovery after training'],
    },
  },
  {
    id: 'online-takip',
    icon: 'screen',
    title: { tr: 'Online bireysel takip', en: 'Online one-to-one coaching' },
    short: {
      tr: 'Türkiye’nin ve dünyanın her yerinden görüntülü görüşme ve haftalık birebir takip.',
      en: 'Video consultations and weekly one-to-one follow-up, from anywhere in Turkey or abroad.',
    },
    body: {
      tr: 'Kliniğe gelemediğiniz her durumda süreç aynı özenle ilerliyor: görüntülü ilk değerlendirme, size özel plan ve hafta içinde mesajla destek. Yurt dışında yaşıyorsanız listeler bulunduğunuz ülkenin marketlerine göre hazırlanıyor.',
      en: 'When you can’t come to the clinic, the process runs with the same care: a video assessment, a plan made for you, and message support during the week. If you live abroad, your plan uses what your local supermarkets actually sell.',
    },
    helps: {
      tr: ['Ankara dışında yaşayanlar', 'Yurt dışındaki danışanlar', 'Yoğun ve değişken programlar', 'Klinik sonrası takip'],
      en: ['People outside Ankara', 'Clients living abroad', 'Busy or changing schedules', 'Follow-up after clinic visits'],
    },
  },
];

export const process = [
  {
    icon: 'flask' as IconName,
    title: { tr: 'Detaylı ön değerlendirme', en: 'A detailed first assessment' },
    body: {
      tr: 'Alışkanlıklarınızı, sağlık geçmişinizi, son altı aydaki kan tahlillerinizi ve hedeflerinizi konuşuyoruz. Tahliliniz yoksa hangi değerlere bakmamız gerektiğini söylüyorum.',
      en: 'We talk through your habits, health history, blood tests from the last six months and your goals. If you don’t have recent tests, I’ll tell you which values we need.',
    },
  },
  {
    icon: 'calendar' as IconName,
    title: { tr: 'Size özel plan', en: 'A plan made for you' },
    body: {
      tr: 'İş ya da okul saatleriniz, mutfağınız ve sevdiğiniz yemekler üzerine kurulu, pahalı ya da bulunması zor ürün içermeyen haftalık bir plan.',
      en: 'A weekly plan built around your work or school hours, your kitchen and the food you like, with nothing expensive or hard to find.',
    },
  },
  {
    icon: 'chat' as IconName,
    title: { tr: 'Haftalık takip ve güncelleme', en: 'Weekly check-ins and updates' },
    body: {
      tr: 'Her hafta neyin iyi gittiğini, neyin zorladığını konuşup planı güncelliyoruz. Arada aklınıza takılanlar için mesajla ulaşabilirsiniz.',
      en: 'Each week we look at what went well and what was hard, then adjust the plan. In between, you can message me with any question.',
    },
  },
];

export const principles = [
  {
    title: { tr: 'Yasak yok', en: 'Nothing is forbidden' },
    body: {
      tr: 'Sevdiğiniz yemekler planın dışında kalmıyor; nasıl ve ne kadar sorusunu birlikte cevaplıyoruz.',
      en: 'The food you love stays in the plan. We work out how and how much, together.',
    },
  },
  {
    title: { tr: 'Aç kalmak yok', en: 'No going hungry' },
    body: {
      tr: 'Tokluk veren, dengeli öğünler. Açlıkla geçen bir diyet uzun sürmez, sürmemeli de.',
      en: 'Balanced meals that keep you full. A diet built on hunger doesn’t last, and it shouldn’t.',
    },
  },
  {
    title: { tr: 'Tamamen size özel', en: 'Entirely yours' },
    body: {
      tr: 'Hazır liste yok. Tahlilleriniz, rutininiz ve bütçeniz planın kendisi.',
      en: 'No ready-made lists. Your test results, routine and budget are the plan.',
    },
  },
];

export const faq = [
  {
    q: { tr: 'Online diyet danışmanlığı nasıl işliyor?', en: 'How does online nutrition counselling work?' },
    a: {
      tr: 'Görüntülü bir ön görüşmeyle başlıyoruz. Ardından size özel programınızı hazırlıyorum; haftalık görüntülü kontrollerle ilerliyor, hafta içinde mesajla iletişimde kalıyoruz. Kliniğe gelen danışanlarla aynı süreç, aynı özen.',
      en: 'We start with a video call. I then prepare your personal programme, and we continue with weekly video check-ins and message support during the week. It’s the same process and the same care as in the clinic.',
    },
  },
  {
    q: { tr: 'İlk görüşmeden önce kan tahlili yaptırmam gerekiyor mu?', en: 'Do I need blood tests before the first consultation?' },
    a: {
      tr: 'Son altı ay içinde yaptırdığınız tahliller varsa çok faydalı olur. Yoksa sorun değil; ilk görüşmede hangi temel değerlere bakmamız gerektiğini birlikte belirliyoruz.',
      en: 'Tests from the last six months are very helpful if you have them. If not, that’s fine: in the first session we decide together which basic values to check.',
    },
  },
  {
    q: { tr: 'Listelerde pahalı ya da bulunması zor ürünler oluyor mu?', en: 'Will my plan include expensive or hard-to-find foods?' },
    a: {
      tr: 'Hayır. Planlar, mahalle marketinde ve pazarda kolayca bulabileceğiniz, bütçenizi zorlamayan besinlerle hazırlanıyor. Mevsiminde ürünü tercih etmek de hem cebe hem sağlığa iyi geliyor.',
      en: 'No. Plans use affordable food you can find at your local market or supermarket. Choosing what’s in season is good for your budget and your health.',
    },
  },
  {
    q: { tr: 'Dışarıda yediğim ya da çok yoğun olduğum günlerde ne oluyor?', en: 'What about days when I eat out or I’m very busy?' },
    a: {
      tr: 'Plan bu günleri de hesaba katıyor. Restoran, ofis, seyahat ve misafirlik için değişim listeleri veriyorum; bir öğünün planın dışında kalması süreci bozmuyor.',
      en: 'The plan accounts for those days too. I give you swap lists for restaurants, the office, travel and visits; one meal off-plan doesn’t undo the process.',
    },
  },
  {
    q: { tr: 'Kliniğe mi gelmeliyim, online mı görüşelim?', en: 'Should I come to the clinic or meet online?' },
    a: {
      tr: 'Ankara’daysanız kliniğe gelebilir, ölçümlerinizi yüz yüze aldırabilirsiniz. Şehir dışındaysanız ya da programınız yoğunsa online görüşmeler aynı verimle ilerliyor. İkisini karıştırmak da mümkün.',
      en: 'If you’re in Ankara you can come to the clinic and have your measurements taken in person. If you live elsewhere or are short on time, online sessions work just as well. You can also mix the two.',
    },
  },
  {
    q: { tr: 'Ücretler ve paketler hakkında nasıl bilgi alabilirim?', en: 'How can I find out about fees and packages?' },
    a: {
      tr: 'İletişim formunu doldurduğunuzda ya da Instagram’dan mesaj attığınızda, hedeflerinize uygun paket seçeneklerini ve ücretleri size iletiyorum.',
      en: 'Fill in the contact form or send me a message on Instagram, and I’ll share the package options and fees that suit your goals.',
    },
  },
];

/** Produce at its best in Ankara’s markets, month by month (index 0 = January). */
export const seasons: { tr: string[]; en: string[] }[] = [
  { tr: ['Portakal', 'Mandalina', 'Pırasa', 'Kereviz', 'Ispanak'], en: ['Oranges', 'Mandarins', 'Leeks', 'Celeriac', 'Spinach'] },
  { tr: ['Greyfurt', 'Limon', 'Karnabahar', 'Lahana', 'Pazı'], en: ['Grapefruit', 'Lemons', 'Cauliflower', 'Cabbage', 'Chard'] },
  { tr: ['Limon', 'Enginar', 'Ispanak', 'Taze soğan', 'Roka'], en: ['Lemons', 'Artichokes', 'Spinach', 'Spring onions', 'Rocket'] },
  { tr: ['Çağla', 'Taze bakla', 'Enginar', 'Kuşkonmaz', 'Marul'], en: ['Green almonds', 'Broad beans', 'Artichokes', 'Asparagus', 'Lettuce'] },
  { tr: ['Çilek', 'Can erik', 'Bezelye', 'Semizotu', 'Taze sarımsak'], en: ['Strawberries', 'Green plums', 'Peas', 'Purslane', 'Wet garlic'] },
  { tr: ['Kiraz', 'Kayısı', 'Taze fasulye', 'Kabak', 'Salatalık'], en: ['Cherries', 'Apricots', 'Green beans', 'Courgettes', 'Cucumbers'] },
  { tr: ['Şeftali', 'Karpuz', 'Domates', 'Biber', 'Patlıcan'], en: ['Peaches', 'Watermelon', 'Tomatoes', 'Peppers', 'Aubergines'] },
  { tr: ['Kavun', 'İncir', 'Üzüm', 'Mısır', 'Bamya'], en: ['Melon', 'Figs', 'Grapes', 'Sweetcorn', 'Okra'] },
  { tr: ['Üzüm', 'İncir', 'Armut', 'Kırmızı biber', 'Patlıcan'], en: ['Grapes', 'Figs', 'Pears', 'Red peppers', 'Aubergines'] },
  { tr: ['Nar', 'Ayva', 'Elma', 'Balkabağı', 'Mantar'], en: ['Pomegranates', 'Quinces', 'Apples', 'Pumpkin', 'Mushrooms'] },
  { tr: ['Nar', 'Ayva', 'Kestane', 'Trabzon hurması', 'Brokoli'], en: ['Pomegranates', 'Quinces', 'Chestnuts', 'Persimmons', 'Broccoli'] },
  { tr: ['Portakal', 'Mandalina', 'Karnabahar', 'Havuç', 'Lahana'], en: ['Oranges', 'Mandarins', 'Cauliflower', 'Carrots', 'Cabbage'] },
];
