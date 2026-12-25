/**
 * Brand artwork registry: rabbits and small doodles.
 *
 * To swap in new drawings, replace the files in `public/bunnies/` or
 * `public/doodles/` (keeping the same names), or point `src` at a new file and
 * update `width`/`height` to its pixel size. Transparent PNG, WebP, or SVG all work.
 *
 * Optional animation hints (pixel coordinates in the image itself):
 * - `eyes`: [left, top, right, bottom] box of each eye; a soft eyelid blinks over it.
 * - `ears`: `cut` is the row where the ears join the head, `split` the column
 *   between the two ears; each ear above `cut` flicks independently.
 * If you replace a drawing, update these numbers or simply delete them.
 */
export type Box = readonly [number, number, number, number]

export interface BunnyArt {
  src: string
  width: number
  height: number
  alt: { tr: string; en: string }
  eyes?: readonly Box[]
  ears?: { cut: number; split: number }
}

export const bunnies = {
  sit: { src: '/bunnies/sit.png', width: 208, height: 312, alt: { tr: 'Sakin sakin oturan tavşan', en: 'A rabbit sitting quietly' }, eyes: [[86, 152, 97, 169], [143, 146, 154, 162]] },
  side: { src: '/bunnies/side.png', width: 200, height: 296, alt: { tr: 'Yana bakan tavşan', en: 'A rabbit looking to the side' } },
  flower: { src: '/bunnies/flower.png', width: 220, height: 300, alt: { tr: 'Elinde küçük pembe bir çiçek tutan tavşan', en: 'A rabbit holding a small pink flower' }, eyes: [[63, 148, 75, 163], [118, 156, 128, 171]] },
  sleep: { src: '/bunnies/sleep.png', width: 292, height: 260, alt: { tr: 'Yere uzanmış uyuyan tavşan', en: 'A rabbit asleep on the ground' } },
  cheer: { src: '/bunnies/cheer.png', width: 276, height: 352, alt: { tr: 'Neşeyle zıplayıp el sallayan tavşan', en: 'A rabbit happily jumping and waving' }, eyes: [[116, 123, 128, 138], [173, 140, 185, 155]] },
  peek: { src: '/bunnies/peek.png', width: 300, height: 212, alt: { tr: 'Kenardan merakla bakan tavşan', en: 'A rabbit curiously peeking over the edge' }, eyes: [[125, 152, 137, 169], [187, 152, 199, 170]], ears: { cut: 63, split: 163.5 } },
  curious: { src: '/bunnies/curious.png', width: 220, height: 284, alt: { tr: 'Başını eğmiş meraklı tavşan', en: 'A curious rabbit tilting its head' }, eyes: [[104, 140, 116, 155], [155, 121, 167, 136]] },
  heart: { src: '/bunnies/heart.png', width: 248, height: 308, alt: { tr: 'Kucağında yuvarlak bir çörek tutan mutlu tavşan', en: 'A happy rabbit hugging a round bun' }, eyes: [[77, 146, 87, 161], [132, 150, 142, 165]], ears: { cut: 52, split: 101 } },
  back: { src: '/bunnies/back.png', width: 208, height: 280, alt: { tr: 'Arkası dönük, ponpon kuyruklu tavşan', en: 'A rabbit facing away, showing its pom-pom tail' } },
  read: { src: '/bunnies/read.png', width: 260, height: 308, alt: { tr: 'Kitap okuyan tavşan', en: 'A rabbit reading a book' }, eyes: [[89, 149, 100, 163], [137, 160, 148, 174]] },
  faceCalm: { src: '/bunnies/face-calm.png', width: 196, height: 208, alt: { tr: 'Sakin tavşan yüzü', en: 'Calm rabbit face' }, eyes: [[67, 132, 77, 149], [118, 131, 128, 149]] },
  faceHappy: { src: '/bunnies/face-happy.png', width: 200, height: 204, alt: { tr: 'Gülümseyen tavşan yüzü', en: 'Smiling rabbit face' } },
  faceLaugh: { src: '/bunnies/face-laugh.png', width: 204, height: 204, alt: { tr: 'Kahkaha atan tavşan yüzü', en: 'Laughing rabbit face' } },
  faceSleepy: { src: '/bunnies/face-sleepy.png', width: 184, height: 200, alt: { tr: 'Uykulu tavşan yüzü', en: 'Sleepy rabbit face' } },
} satisfies Record<string, BunnyArt>

export type BunnyName = keyof typeof bunnies

export const doodles = {
  flower: { src: '/doodles/flower.png', width: 74, height: 74 },
  leaf: { src: '/doodles/leaf.png', width: 94, height: 82 },
  star: { src: '/doodles/star.png', width: 70, height: 70 },
  heart: { src: '/doodles/heart.png', width: 78, height: 70 },
  carrot: { src: '/doodles/carrot.png', width: 78, height: 98 },
  bow: { src: '/doodles/bow.png', width: 118, height: 86 },
} as const

export type DoodleName = keyof typeof doodles

/** Food illustrations. `src` is used on the site, `download` in the press kit. */
export const foods = {
  ramen: { src: '/food/ramen.webp', download: '/food/ramen.png', width: 520, height: 497, alt: { tr: 'Yumurta, chashu, nori ve narutolu, sakura desenli kâsede bir kâse ramen', en: 'A bowl of ramen with egg, chashu, nori and naruto in a sakura-patterned bowl' } },
} as const

export type FoodName = keyof typeof foods
