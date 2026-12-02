import type { CharacterBossTrackList } from '@/types';
import { bossCatalogRank, findBossCatalogEntry, findDifficultyOption } from '@/lib/bossCatalog';
import { recordTombstone, type Tombstone } from '@/lib/tombstone';

/**
 * 依目前的 BOSS_CATALOG 校正已追蹤的 BOSS 紀錄。追蹤紀錄在加入當下複製了目錄的收益與週期,
 * 目錄之後改價、改週期或刪難度時,既有紀錄要靠這裡跟上。
 *
 * - 結晶價值一律改成目錄值
 * - 一般紀錄的重置週期與目錄不同時改成目錄的週期與重置星期;VIP 紀錄的週期由券決定,不動
 * - 目錄已沒有的難度:移除並記錄墓碑
 * - 週期被改掉的紀錄,若同角色同一隻王在新週期已有其他難度,只留結晶最高的(平手取目錄順序較前者),其餘移除並記錄墓碑
 *
 * 屬於衍生修正,不算使用者修改,不更新 updatedAt;已一致時重複執行不產生任何變化。
 * 沒有 bossCatalogId 或目錄查無的紀錄無法對照,維持原樣。
 *
 * @param bosses 全部角色的 BOSS 追蹤紀錄
 * @param tombstones 目前的 BOSS 墓碑
 * @returns 校正後的紀錄與墓碑;沒有任何變化時沿用傳入的陣列參照
 */
export function reconcileBossesWithCatalog(
  bosses: CharacterBossTrackList[],
  tombstones: Tombstone[],
): { bosses: CharacterBossTrackList[]; tombstones: Tombstone[] } {
  let changed = false;
  const removedIds = new Set<string>();
  const cycleChangedGroups = new Set<string>();
  const groupKey = (boss: CharacterBossTrackList) => `${boss.characterId}|${boss.bossCatalogId}|${boss.resetCycle}`;

  const updated = bosses.map((boss) => {
    const entry = boss.bossCatalogId ? findBossCatalogEntry(boss.bossCatalogId) : undefined;
    if (!entry) return boss;
    const option = findDifficultyOption(entry, boss.difficulty);
    if (!option) {
      removedIds.add(boss.id);
      return boss;
    }
    const cycleChanged = boss.category !== 'vip' && boss.resetCycle !== option.resetCycle;
    if (!cycleChanged && boss.crystalValue === option.crystalValue) return boss;

    changed = true;
    const next: CharacterBossTrackList = { ...boss, crystalValue: option.crystalValue };
    if (cycleChanged) {
      next.resetCycle = option.resetCycle;
      next.weeklyResetDay = option.weeklyResetDay;
      cycleChangedGroups.add(groupKey(next));
    }
    return next;
  });

  // 週期改掉後同組出現多個難度時,只保留結晶最高的一筆
  for (const key of cycleChangedGroups) {
    const group = updated.filter((boss) => boss.category !== 'vip' && !removedIds.has(boss.id) && groupKey(boss) === key);
    if (group.length < 2) continue;
    const [keep] = [...group].sort(
      (a, b) =>
        b.crystalValue - a.crystalValue ||
        bossCatalogRank(a.bossCatalogId ?? '', a.difficulty) - bossCatalogRank(b.bossCatalogId ?? '', b.difficulty),
    );
    for (const boss of group) if (boss !== keep) removedIds.add(boss.id);
  }

  if (!changed && removedIds.size === 0) return { bosses, tombstones };
  return {
    bosses: removedIds.size === 0 ? updated : updated.filter((boss) => !removedIds.has(boss.id)),
    tombstones: [...removedIds].reduce((acc, id) => recordTombstone(acc, id), tombstones),
  };
}
