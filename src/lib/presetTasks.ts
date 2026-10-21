import type { CharacterTask, ResetCycle } from '@/types';
import { PRESET_TASKS } from '@/data/presetTasks.data';
import { PRESET_TASK_GROUPS } from '@/data/presetTaskGroups.data';
import { compareByOrder } from '@/lib/order';

export { PRESET_TASKS, PRESET_TASK_GROUPS };

export interface PresetTask {
  id: string;
  name: string;
  category: string;
  resetCycle: ResetCycle;
  /** 每週任務的重置星期幾(0=日 ~ 6=六),未設定則沿用全域設定 */
  weeklyResetDay?: number;
  /** 是否仍可在「新增任務」流程中選取,預設 true;設為 false 代表已下架但保留歷史資料 */
  active?: boolean;
  /** 活動/限時任務的最後一天(YYYY-MM-DD),當天結束後自動視為已下架;未設定代表無期限 */
  expiresAt?: string;
  /** 來源 id,用於建立任務時回填 CharacterTask.presetId;群組展開出的任務會設成群組 id,未設定則視為自己的 id */
  sourceId?: string;
  /** 上架日期(YYYY-MM-DD),當天 00:00 前不會出現在「新增任務」挑選清單,上架後 7 天內所屬分類顯示 NEW 標籤;未設定代表一直在架上且不參與新舊判斷 */
  addedAt?: string;
}

/** 奧術之河/格蘭蒂斯等地區內的單一區域,依角色等級決定是否解鎖 */
export interface PresetZone {
  /** 區域名稱,套用後會建立成一筆同名的每日任務 */
  name: string;
  /** 進入該區域所需的最低角色等級 */
  minLevel: number;
}

/** 依角色等級展開成多筆任務的預設任務群組,例如奧術之河/格蘭蒂斯地區每日任務 */
export interface PresetTaskGroup {
  id: string;
  /** 選取按鈕上顯示的文字 */
  label: string;
  /** 在預設任務挑選清單裡的分類分組 */
  pickerCategory: string;
  /** 套用後,建立出來的任務要歸類到哪個分類 */
  taskCategory: string;
  resetCycle: ResetCycle;
  /** 每週任務的重置星期幾(0=日 ~ 6=六),未設定則沿用全域設定 */
  weeklyResetDay?: number;
  /** 依所需等級由低到高排序的區域列表 */
  zones: PresetZone[];
  /** 是否仍可在「新增任務」流程中選取,預設 true;設為 false 代表整個群組(所有區域)已下架但保留歷史資料 */
  active?: boolean;
  /** 活動/限時群組的最後一天(YYYY-MM-DD),當天結束後自動視為已下架;未設定代表無期限 */
  expiresAt?: string;
  /** 上架日期(YYYY-MM-DD),當天 00:00 前整個群組不會出現在「新增任務」挑選清單,上架後 7 天內所屬分類顯示 NEW 標籤;未設定代表一直在架上且不參與新舊判斷 */
  addedAt?: string;
}

/** 分類顯示順序:每日 -> 每週 -> 公會,未列出的分類排在最後 */
const CATEGORY_DISPLAY_ORDER = ['每日任務', '每週任務', '公會'];

/** 依 CATEGORY_DISPLAY_ORDER 排序分類清單,用於預設任務挑選/預覽畫面 */
export function sortByCategoryOrder<T>(entries: [string, T][]): [string, T][] {
  return [...entries].sort(([a], [b]) => {
    const indexA = CATEGORY_DISPLAY_ORDER.indexOf(a);
    const indexB = CATEGORY_DISPLAY_ORDER.indexOf(b);
    const orderA = indexA === -1 ? CATEGORY_DISPLAY_ORDER.length : indexA;
    const orderB = indexB === -1 ? CATEGORY_DISPLAY_ORDER.length : indexB;
    return orderA - orderB;
  });
}

/** 「新增任務」挑選清單判斷分類是否顯示 NEW 標籤的天數門檻 */
const NEW_CATEGORY_WINDOW_DAYS = 7;

/** 判斷上架日期(YYYY-MM-DD)是否落在最近 NEW_CATEGORY_WINDOW_DAYS 天內(含當天) */
export function isRecentlyAdded(addedAt: string, now: Date = new Date()): boolean {
  const added = new Date(addedAt);
  added.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((now.getTime() - added.getTime()) / 86_400_000);
  return diffDays >= 0 && diffDays < NEW_CATEGORY_WINDOW_DAYS;
}

/**
 * 判斷上架日期(YYYY-MM-DD)是否還沒到,當天 00:00(本地時間)起才算上架,用於「新增任務」挑選清單隱藏尚未上架的項目。
 * @param addedAt 上架日期;未設定代表一直都在架上
 * @param now 目前時間
 * @returns 尚未上架回傳 true
 */
export function isNotYetAdded(addedAt: string | undefined, now: Date = new Date()): boolean {
  if (!addedAt) return false;
  const [year, month, day] = addedAt.split('-').map(Number);
  return now.getTime() < new Date(year, month - 1, day).getTime();
}

/** 群組內角色等級可進入的區域(依 minLevel 由低到高) */
export function getUnlockedZones(group: PresetTaskGroup, characterLevel: number): PresetZone[] {
  return group.zones.filter((zone) => characterLevel >= zone.minLevel);
}

/** 角色等級是否已達群組最低門檻(第一個區域的需求等級) */
export function isPresetGroupUnlocked(group: PresetTaskGroup, characterLevel: number): boolean {
  return group.zones.length > 0 && characterLevel >= group.zones[0].minLevel;
}

/** 將群組依角色等級展開成實際要建立的任務清單 */
export function expandPresetGroup(group: PresetTaskGroup, characterLevel: number): PresetTask[] {
  return getUnlockedZones(group, characterLevel).map((zone) => ({
    id: `${group.id}:${zone.name}`,
    name: zone.name,
    category: group.taskCategory,
    resetCycle: group.resetCycle,
    weeklyResetDay: group.weeklyResetDay,
    sourceId: group.id,
  }));
}

/** 依照已選取的預設任務 id(含一般任務與地區群組)與角色等級,解析出最終要建立的任務清單 */
export function resolveSelectedPresetTasks(selectedIds: Set<string>, characterLevel: number): PresetTask[] {
  const tasks = PRESET_TASKS.filter((task) => selectedIds.has(task.id));
  for (const group of PRESET_TASK_GROUPS) {
    if (selectedIds.has(group.id)) {
      tasks.push(...expandPresetGroup(group, characterLevel));
    }
  }
  return tasks;
}

/**
 * 找出角色已經建立過的預設任務 id(含地區群組),用於「新增任務」挑選清單標示已加入並鎖住。
 * 依任務名稱比對,與套用時跳過重複任務的規則一致;地區群組要所有已解鎖區域都已建立才算,
 * 角色升級解鎖新區域後群組會變回可選,套用時只會補上新區域。
 * @param existingTaskNames 角色目前所有任務的名稱
 * @param characterLevel 角色等級,決定地區群組展開哪些區域
 * @returns 已全部建立過的預設任務/群組 id
 */
export function findAddedPresetIds(existingTaskNames: ReadonlySet<string>, characterLevel: number): Set<string> {
  const added = new Set<string>();
  for (const task of PRESET_TASKS) {
    if (existingTaskNames.has(task.name)) added.add(task.id);
  }
  for (const group of PRESET_TASK_GROUPS) {
    const tasks = expandPresetGroup(group, characterLevel);
    if (tasks.length > 0 && tasks.every((t) => existingTaskNames.has(t.name))) added.add(group.id);
  }
  return added;
}

/** 計算單一已建立任務在預設任務目錄中的排序權重:一般任務用 PRESET_TASKS 的位置,群組展開出的任務用「群組位置 + 區域位置」;查無來源(手動建立/已被移除)回傳 Infinity */
function presetTaskRank(task: Pick<CharacterTask, 'presetId' | 'name'>): number {
  if (!task.presetId) return Infinity;
  const taskIndex = PRESET_TASKS.findIndex((t) => t.id === task.presetId);
  if (taskIndex !== -1) return taskIndex;
  const groupIndex = PRESET_TASK_GROUPS.findIndex((g) => g.id === task.presetId);
  if (groupIndex === -1) return Infinity;
  const zoneIndex = PRESET_TASK_GROUPS[groupIndex].zones.findIndex((zone) => zone.name === task.name);
  return PRESET_TASKS.length + groupIndex * 1000 + (zoneIndex === -1 ? 0 : zoneIndex);
}

/**
 * 依預設任務目錄的順序排序「已建立」的任務,不論分幾次套用都會得到同一個順序;
 * 查無對應來源(手動建立的任務、或來源已被移除)的排到最後,彼此保持原本的相對順序。
 */
export function sortTasksByPresetOrder(tasks: CharacterTask[]): CharacterTask[] {
  return [...tasks].sort((a, b) => presetTaskRank(a) - presetTaskRank(b));
}

/**
 * 把同一個角色的任務依預設目錄順序重新編號 order;非 preset 的手動任務排最後,彼此維持原本 (order, id) 的相對順序。
 * order 沒變的任務沿用原物件,呼叫端可以用陣列參照判斷有沒有異動。
 * @param tasks 同一個角色的所有任務
 * @returns 依新順序排列、order 為 0 起算連號的任務
 */
export function renumberByPresetOrder(tasks: CharacterTask[]): CharacterTask[] {
  return sortTasksByPresetOrder([...tasks].sort(compareByOrder)).map((task, index) =>
    task.order === index ? task : { ...task, order: index },
  );
}

/** 判斷 expiresAt(YYYY-MM-DD)是否已超過當天結束(23:59:59.999) */
function isDateExpired(expiresAt: string, now: Date): boolean {
  const end = new Date(expiresAt);
  end.setHours(23, 59, 59, 999);
  return now.getTime() > end.getTime();
}

/** 依 presetId(單筆任務或群組的 id)查找對應來源是否已過期(下架):手動 active === false,或已超過 expiresAt 當天;查無來源視為未過期 */
export function isPresetExpired(presetId: string, now: Date = new Date()): boolean {
  const task = PRESET_TASKS.find((t) => t.id === presetId);
  if (task) return task.active === false || (task.expiresAt !== undefined && isDateExpired(task.expiresAt, now));
  const group = PRESET_TASK_GROUPS.find((g) => g.id === presetId);
  if (group) return group.active === false || (group.expiresAt !== undefined && isDateExpired(group.expiresAt, now));
  return false;
}

/** 任務對應的預設範本是否已下架(沒有 presetId 的任務視為未下架) */
export function isTaskExpired(task: Pick<CharacterTask, 'presetId'>, now: Date = new Date()): boolean {
  return task.presetId ? isPresetExpired(task.presetId, now) : false;
}

/** 依 presetId(單筆任務或群組的 id)查找對應來源的 expiresAt;查無來源或未設定回傳 undefined */
export function findPresetExpiresAt(presetId: string): string | undefined {
  const task = PRESET_TASKS.find((t) => t.id === presetId);
  if (task) return task.expiresAt;
  const group = PRESET_TASK_GROUPS.find((g) => g.id === presetId);
  if (group) return group.expiresAt;
  return undefined;
}
