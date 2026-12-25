import type { BunnyName, FoodName } from './bunnies'
import type { Text } from './i18n'

/**
 * Site content in one place, in Turkish (`tr`) and English (`en`).
 * Everything marked "örnek" is a placeholder: replace it before publishing.
 */

export const studio = {
  name: 'one more hoop.',
  tagline: 'Small worlds, endless stories.',
  taglineTr: 'küçük dünyalar, sonsuz hikâyeler',
  email: 'hello@onemorehoop.studio',
  pressEmail: 'hello@onemorehoop.studio',
  founded: '2025', // örnek
  base: { tr: 'Türkiye', en: 'Türkiye' }, // örnek
  size: { tr: '2 kişilik bağımsız ekip', en: 'Independent team of two' },
  discord: 'https://discord.gg/gD5zxdeAeG',
}

/** Leave `url` empty until the account exists; it is shown as "yakında / soon". */
export const socials: { name: string; handle: string; url: string }[] = [
  { name: 'Discord', handle: 'One More Hoop', url: 'https://discord.gg/gD5zxdeAeG' },
  { name: 'Instagram', handle: '@onemorehoop', url: '' },
  { name: 'X', handle: '@onemorehoop', url: '' },
  { name: 'Bluesky', handle: '@onemorehoop', url: '' },
  { name: 'TikTok', handle: '@onemorehoop', url: '' },
  { name: 'YouTube', handle: 'One More Hoop', url: '' },
  { name: 'itch.io', handle: 'onemorehoop', url: '' },
]

export const game = {
  slug: 'cozy-japanese-restaurant',
  title: 'Cozy Japanese Restaurant',
  status: { tr: 'Geliştiriliyor', en: 'In development' },
  short: {
    tr: 'Kendi küçük Japon restoranını aç. Yemek hazırla, misafirlerine servis yap ve zamanla mekânı kendi zevkine göre büyüt.',
    en: 'Open your own little Japanese restaurant. Cook, serve your guests, and slowly grow the place into something that feels like yours.',
  },
  long: [
    {
      tr: 'Sakin bir sokağın köşesinde, eski ama sevimli bir dükkân devraldın. Önce birkaç masa, tek bir ocak ve bir avuç tarif var. Gerisi sana kalmış.',
      en: 'You have taken over an old but charming shop on the corner of a quiet street. A few tables, a single stove and a handful of recipes to start with. The rest is up to you.',
    },
    {
      tr: 'Sabahları pazardan malzeme seç, öğlen ramen ve onigiri hazırla, akşamları fenerleri yakıp düzenli müşterilerinin hikâyelerini dinle. Kazandıklarınla mutfağını geliştir, yeni tarifler öğren ve restoranını adım adım kendi küçük dünyana dönüştür.',
      en: 'Pick ingredients at the morning market, make ramen and onigiri at noon, light the lanterns in the evening and listen to your regulars’ stories. Upgrade your kitchen, learn new recipes and turn the restaurant, step by step, into your own small world.',
    },
  ] as Text[],
  facts: [
    [{ tr: 'Tür', en: 'Genre' }, { tr: 'Cozy restoran yönetimi', en: 'Cozy restaurant management' }],
    [{ tr: 'Oyuncu', en: 'Players' }, { tr: 'Tek oyunculu', en: 'Single-player' }],
    [{ tr: 'Platform', en: 'Platform' }, { tr: 'PC (planlanan)', en: 'PC (planned)' }],
    [{ tr: 'Diller', en: 'Languages' }, { tr: 'Türkçe, İngilizce (planlanan)', en: 'Turkish, English (planned)' }],
    [{ tr: 'Çıkış', en: 'Release' }, { tr: 'Henüz belli değil', en: 'To be announced' }],
  ] as [Text, Text][],
  features: [
    { title: { tr: 'Mutfakta yavaşla', en: 'Slow down in the kitchen' }, text: { tr: 'Her tarifin kendi küçük ritmi var: doğra, karıştır, demlenmesini bekle. Acele yok, sadece iyi yemek.', en: 'Every recipe has its own little rhythm: chop, stir, let it simmer. No rush, just good food.' }, icon: 'bowl' },
    { title: { tr: 'Misafirlerini tanı', en: 'Get to know your guests' }, text: { tr: 'Düzenli müşterilerin sevdikleri yemekleri hatırlar, zamanla sana kendi hikâyelerini anlatırlar.', en: 'Regulars remember the dishes they love and, over time, share their own stories with you.' }, icon: 'heart' },
    { title: { tr: 'Mekânı kendin süsle', en: 'Make the place yours' }, text: { tr: 'Masalar, fenerler, saksılar, perdeler. Restoranını kendi zevkine göre yerleştir ve dönüştür.', en: 'Tables, lanterns, plants, curtains. Arrange and transform the restaurant just the way you like.' }, icon: 'flower' },
    { title: { tr: 'Gündüzden geceye', en: 'From day to night' }, text: { tr: 'Sabah pazarı, öğle telaşı ve fenerlerin yandığı sakin akşamlar. Gün döngüsü restoranın havasını değiştirir.', en: 'Morning markets, the lunch rush and quiet lantern-lit evenings. The day cycle changes the whole mood.' }, icon: 'star' },
  ] as { title: Text; text: Text; icon: 'bowl' | 'heart' | 'flower' | 'star' }[],
  faqs: [
    [{ tr: 'Oyun ne zaman çıkacak?', en: 'When is the game coming out?' }, { tr: 'Henüz kesin bir tarihimiz yok. Küçük bir ekip olduğumuz için acele etmeden, oyunu sevdiğimiz hâle getirene kadar çalışıyoruz. Gelişmeleri geliştirme günlüğümüzde paylaşıyoruz.', en: 'We don’t have a date yet. As a small team we’re taking our time until the game feels right. We share progress in our devlog.' }],
    [{ tr: 'Hangi platformlarda olacak?', en: 'Which platforms will it be on?' }, { tr: 'İlk hedefimiz PC. Diğer platformları oyun olgunlaştıkça değerlendireceğiz.', en: 'PC comes first. We’ll look at other platforms as the game matures.' }],
    [{ tr: 'Oyunda zaman baskısı var mı?', en: 'Is there time pressure?' }, { tr: 'Hayır. Misafirler sabırlı, tarifler bağışlayıcı. Oyun rahatlamak için tasarlandı.', en: 'No. Guests are patient and recipes are forgiving. The game is made for unwinding.' }],
    [{ tr: 'Oyunu test edebilir miyim?', en: 'Can I playtest the game?' }, { tr: 'İleride küçük bir oyun testi yapmayı planlıyoruz. Haberdar olmak için bize e-posta ile yazabilirsin.', en: 'We plan to run a small playtest later on. Send us an email if you’d like to hear about it.' }],
  ] as [Text, Text][],
}

export const devlog: { date: string; tag: Text; title: Text; text: Text }[] = [
  { date: '2026-12-12', tag: { tr: 'Mutfak', en: 'Kitchen' }, title: { tr: 'İlk ramen kâsesi pişti', en: 'The first bowl of ramen is ready' }, text: { tr: 'Pişirme sistemi ilk kez baştan sona çalıştı. Kâse henüz biraz eğri ama buharı çok güzel.', en: 'The cooking system worked end to end for the first time. The bowl is still a bit wonky, but the steam looks lovely.' } },
  { date: '2026-11-28', tag: { tr: 'Çizim', en: 'Art' }, title: { tr: 'Tavşanın on dört hâli', en: 'Fourteen moods of a rabbit' }, text: { tr: 'Karakter sayfamızı tamamladık. Utangaç, uykulu, meraklı ve bolca mutlu tavşanlar.', en: 'Our character sheet is done. Shy, sleepy, curious and very happy rabbits.' } },
  { date: '2026-11-09', tag: { tr: 'Mekân', en: 'Places' }, title: { tr: 'Fenerler yandığında', en: 'When the lanterns come on' }, text: { tr: 'Restoranın akşam ışıklarını deniyoruz. Sıcak sarı mı, biraz turuncu mu? Hâlâ karar veremedik.', en: 'We’re testing the restaurant’s evening lights. Warm yellow or a touch of orange? Still undecided.' } },
] // örnek günlük notları

export const team: { name: string; role: Text; note: Text; bunny: BunnyName }[] = [
  { name: 'Echno', role: { tr: 'Oyun tasarımı & kod', en: 'Game design & code' }, note: { tr: 'Sistemlerin sakin ama derin hissetmesinden sorumlu.', en: 'Makes sure the systems feel calm, yet deep.' }, bunny: 'faceCalm' },
  { name: 'Betichno', role: { tr: 'Çizim & animasyon', en: 'Art & animation' }, note: { tr: 'Tavşanların bütün yüz ifadeleri onun defterinden çıkıyor.', en: 'Every one of the rabbits’ expressions comes from her sketchbook.' }, bunny: 'faceHappy' },
]

export const principles: [Text, Text][] = [
  [{ tr: 'Küçük ama özenli', en: 'Small, but made with care' }, { tr: 'Büyük haritalar yerine, her köşesine dokunduğumuz küçük dünyalar yapıyoruz.', en: 'Instead of huge maps, we make small worlds where every corner has been touched by hand.' }],
  [{ tr: 'Acele ettirmeyen oyunlar', en: 'Games that never rush you' }, { tr: 'Oyuncunun kendi temposunda nefes alabileceği, istediği zaman dönebileceği yerler kuruyoruz.', en: 'We build places where you can breathe at your own pace and come back whenever you like.' }],
  [{ tr: 'Elle çizilmiş sıcaklık', en: 'Hand-drawn warmth' }, { tr: 'Her şeyi önce kâğıtta çiziyoruz. Biraz eğri çizgiler bizim imzamız.', en: 'Everything starts on paper. Slightly wobbly lines are our signature.' }],
]

export type Artwork =
  | { kind: 'sketch'; variant: 'rabbit' | 'bowl' | 'herbs' }
  | { kind: 'bunny'; name: BunnyName }
  | { kind: 'scene'; night: boolean }
  | { kind: 'image'; name: FoodName }

export const sketchCategories = ['characters', 'places', 'food'] as const
export type SketchCategory = (typeof sketchCategories)[number]
export const categoryNames: Record<SketchCategory | 'all', Text> = {
  all: { tr: 'Tümü', en: 'All' },
  characters: { tr: 'Karakterler', en: 'Characters' },
  places: { tr: 'Mekânlar', en: 'Places' },
  food: { tr: 'Yemekler', en: 'Food' },
}

export interface SketchEntry { id: string; name: Text; note: Text; category: SketchCategory; color: string; art: Artwork }

export const sketches: SketchEntry[] = [
  { id: 'yuzler', name: { tr: 'Bir tavşanın günlüğü', en: 'A rabbit’s diary' }, note: { tr: 'Kulaklar biraz eğri, gülümseme biraz utangaç. Tavşanımızın ilk yüz ifadelerini kâğıtta deniyoruz.', en: 'Ears a little crooked, smile a little shy. Trying out our rabbit’s first expressions on paper.' }, category: 'characters', color: 'bg-[#efd3c6]', art: { kind: 'sketch', variant: 'rabbit' } },
  { id: 'ramen', name: { tr: 'Bir kâse mutluluk', en: 'A bowl of happiness' }, note: { tr: 'Menünün yıldızı: shoyu ramen. Yarım yumurta, iki dilim chashu, nori ve küçük bir naruto. Kâsedeki sakuralar da restoranın imzası.', en: 'The star of the menu: shoyu ramen. A soft egg, two slices of chashu, nori and a little naruto. The sakura on the bowl is the restaurant’s signature.' }, category: 'food', color: 'bg-[#f2dfbc]', art: { kind: 'image', name: 'ramen' } },
  { id: 'pencere', name: { tr: 'Pencere önü', en: 'Windowsill' }, note: { tr: 'Pencere pervazına sığan küçük bir bahçe. Mekânı yaşanmış hissettiren ayrıntılardan biri.', en: 'A tiny garden that fits on a windowsill. One of the details that make the place feel lived in.' }, category: 'places', color: 'bg-[#dce2cc]', art: { kind: 'sketch', variant: 'herbs' } },
  { id: 'cicek', name: { tr: 'Sana bir çiçek', en: 'A flower for you' }, note: { tr: 'Restorana ilk gelen misafir için çizdiğimiz karşılama pozu.', en: 'The welcome pose we drew for the restaurant’s very first guest.' }, category: 'characters', color: 'bg-[#f5e3cc]', art: { kind: 'bunny', name: 'flower' } },
  { id: 'gunduz', name: { tr: 'Öğle güneşi', en: 'Noon sun' }, note: { tr: 'Restoranın gündüz hâli. Bambular, sıcak pencereler ve kapıdaki noren.', en: 'The restaurant by day. Bamboo, warm windows and the noren at the door.' }, category: 'places', color: 'bg-[#dfe4cf]', art: { kind: 'scene', night: false } },
  { id: 'merak', name: { tr: 'Bu da ne?', en: 'What’s this?' }, note: { tr: 'Yeni bir tarif görünce tavşanımızın yüzü tam olarak böyle oluyor.', en: 'Exactly the face our rabbit makes when it spots a new recipe.' }, category: 'characters', color: 'bg-[#ecdcc6]', art: { kind: 'bunny', name: 'curious' } },
  { id: 'aksam', name: { tr: 'Fenerler yandı', en: 'Lanterns on' }, note: { tr: 'Akşam servisinin ışık denemesi. Sıcak sarıyla soğuk mavinin dengesini arıyoruz.', en: 'A lighting test for evening service, balancing warm yellow against cool blue.' }, category: 'places', color: 'bg-[#d9d9c7]', art: { kind: 'scene', night: true } },
  { id: 'corek', name: { tr: 'Fırından yeni çıktı', en: 'Fresh from the oven' }, note: { tr: 'Tatlı menüsünün maskotu olmaya aday. Çöreği bırakmaya hiç niyeti yok.', en: 'A candidate mascot for the dessert menu. It has no intention of letting go of that bun.' }, category: 'food', color: 'bg-[#f0d6c8]', art: { kind: 'bunny', name: 'heart' } },
  { id: 'mola', name: { tr: 'Kapanıştan sonra', en: 'After closing' }, note: { tr: 'Uzun bir servis gününün sonunda tezgâhın üstünde kısa bir şekerleme.', en: 'A quick nap on the counter after a long day of service.' }, category: 'characters', color: 'bg-[#e6e3d0]', art: { kind: 'bunny', name: 'sleep' } },
]
