import type { BossCatalogEntry } from '@/lib/bossCatalog';

/**
 * BOSS 名單:內建常見週/日 BOSS,收益數字為參考值,套用後可在畫面上手動覆寫。
 * 若名單缺某隻王,需由開發端擴充此清單,使用者無法自行新增。
 */
export const BOSS_CATALOG: BossCatalogEntry[] = [
  {
    id: 'barlog',
    name: '巴洛古',
    difficulties: [
      { difficulty: '簡單', crystalValue: 120_000_000, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'zakum',
    name: '炎魔',
    difficulties: [
      { difficulty: '簡單', crystalValue: 115_800, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 384_000, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 6_354_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'magnus',
    name: '梅格耐斯',
    difficulties: [
      { difficulty: '簡單', crystalValue: 318_300, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 1_501_700, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 7_937_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'hilla',
    name: '希拉',
    difficulties: [
      { difficulty: '普通', crystalValue: 463_500, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 1_336_000, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'mori-ranmaru',
    name: '森蘭丸',
    difficulties: [
      { difficulty: '普通', crystalValue: 375_500, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 1_543_700, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'kawoong',
    name: '卡翁',
    difficulties: [
      { difficulty: '普通', crystalValue: 724_200, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'papulatus',
    name: '拉圖斯',
    difficulties: [
      { difficulty: '簡單', crystalValue: 396_500, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 1_543_700, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 12_053_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'crimson-queen',
    name: '血腥皇后',
    difficulties: [
      { difficulty: '普通', crystalValue: 560_800, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 6_914_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'pierre',
    name: '比艾樂',
    difficulties: [
      { difficulty: '普通', crystalValue: 560_800, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 6_582_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'von-bon',
    name: '斑斑',
    difficulties: [
      { difficulty: '普通', crystalValue: 560_800, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 6_924_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'vellum',
    name: '貝倫',
    difficulties: [
      { difficulty: '普通', crystalValue: 560_800, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 8_163_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'von-leon',
    name: '凡雷恩',
    difficulties: [
      { difficulty: '簡單', crystalValue: 612_900, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 814_700, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 1_419_500, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'horntail',
    name: '闇黑龍王',
    difficulties: [
      { difficulty: '簡單', crystalValue: 511_000, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 586_600, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 783_300, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'arkarium',
    name: '阿卡伊農',
    difficulties: [
      { difficulty: '簡單', crystalValue: 667_400, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 1_460_300, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'princess-no',
    name: '濃姬',
    difficulties: [{ difficulty: '普通', crystalValue: 11_100_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 }],
  },
  {
    id: 'pink-bean',
    name: '粉豆',
    difficulties: [
      { difficulty: '普通', crystalValue: 813_700, resetCycle: 'daily', maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 1_526_000, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'cygnus',
    name: '西格諾斯',
    difficulties: [
      { difficulty: '普通', crystalValue: 1_742_000, resetCycle: 'daily', maxPartySize: 6 },
    ],
  },
  {
    id: 'lotus',
    name: '史烏',
    difficulties: [
      { difficulty: '普通', crystalValue: 16_324_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 64_330_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '極限', crystalValue: 323_500_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'damien',
    name: '戴米安',
    difficulties: [
      { difficulty: '普通', crystalValue: 17_306_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 59_990_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'lucid',
    name: '露希妲',
    difficulties: [
      { difficulty: '簡單', crystalValue: 32_280_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 38_580_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 71_680_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'will',
    name: '威爾',
    difficulties: [
      { difficulty: '簡單', crystalValue: 34_440_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 44_520_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 89_180_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'guardian-angel-slime',
    name: '守護天使綠水靈',
    difficulties: [
      { difficulty: '普通', crystalValue: 25_800_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 88_550_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'gloom',
    name: '戴斯克',
    difficulties: [
      { difficulty: '普通', crystalValue: 47_700_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 77_840_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'verus-hilla',
    name: '真希拉',
    difficulties: [
      { difficulty: '普通', crystalValue: 87_080_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 101_640_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'darknell',
    name: '頓凱爾',
    difficulties: [
      { difficulty: '普通', crystalValue: 50_820_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 93_388_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'black-mage',
    name: '黑魔法師',
    difficulties: [
      { difficulty: '困難', crystalValue: 600_000_000, resetCycle: 'monthly', maxPartySize: 6 },
      { difficulty: '極限', crystalValue: 2_400_000_000, resetCycle: 'monthly', maxPartySize: 6 },
    ],
  },
  {
    id: 'seren',
    name: '受選的賽蓮',
    difficulties: [
      { difficulty: '普通', crystalValue: 127_330_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 249_872_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '極限', crystalValue: 818_346_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'kalos',
    name: '卡洛斯',
    difficulties: [
      { difficulty: '簡單', crystalValue: 225_055_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 284_280_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '渾沌', crystalValue: 550_732_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '極限', crystalValue: 1_583_488_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'first-adversary',
    name: '最初的敵對者',
    difficulties: [
      { difficulty: '簡單', crystalValue: 240_065_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '普通', crystalValue: 305_000_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '困難', crystalValue: 763_840_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '極限', crystalValue: 1_814_400_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'kaling',
    name: '咖凌',
    difficulties: [
      { difficulty: '簡單', crystalValue: 258_300_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '普通', crystalValue: 405_104_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '困難', crystalValue: 807_632_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
      { difficulty: '極限', crystalValue: 2_020_620_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 6 },
    ],
  },
  {
    id: 'limbo',
    name: '林波',
    difficulties: [
      { difficulty: '普通', crystalValue: 525_000_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '困難', crystalValue: 898_800_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'baldrix',
    name: '巴德利斯',
    difficulties: [
      { difficulty: '普通', crystalValue: 694_400_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '困難', crystalValue: 1_108_800_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'radiant-ominous-star',
    name: '燦爛的凶星',
    difficulties: [
      { difficulty: '普通', crystalValue: 397_959_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '困難', crystalValue: 981_012_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'yubitae',
    name: '尤比太',
    difficulties: [
      { difficulty: '普通', crystalValue: 789_600_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '困難', crystalValue: 1_941_520_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'malitia',
    name: '瑪麗西亞',
    difficulties: [
      { difficulty: '普通', crystalValue: 150_000_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
      { difficulty: '終極', crystalValue: 2_175_000_000, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 3 },
    ],
  },
  {
    id: 'kai',
    name: '凱伊',
    category: 'season',
    expiresAt: '2026-10-20',
    difficulties: [
      { difficulty: '普通', crystalValue: 0, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 1 },
      { difficulty: '困難', crystalValue: 0, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 1 },
    ],
  },
  {
    id: 'merin',
    name: '梅琳',
    category: 'season',
    expiresAt: '2027-04-06',
    difficulties: [
      { difficulty: '普通', crystalValue: 0, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 1 },
      { difficulty: '困難', crystalValue: 0, resetCycle: 'weekly', weeklyResetDay: 4, maxPartySize: 1 },
    ],
  },
];
