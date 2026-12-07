import { describe, expect, it } from 'vitest';
import type { CharacterBossTrackList } from '@/types';
import { reconcileBossesWithCatalog } from '@/lib/bossCatalogReconcile';

const UPDATED_AT = '2026-11-01T00:00:00.000Z';

/** 建立一筆 BOSS 追蹤紀錄,未指定的欄位用固定預設值 */
function tracked(overrides: Partial<CharacterBossTrackList>): CharacterBossTrackList {
  return {
    id: 'b1',
    characterId: 'c1',
    bossName: '測試王',
    difficulty: '普通',
    resetCycle: 'weekly',
    weeklyResetDay: 4,
    crystalValue: 1,
    partySize: 1,
    checked: false,
    lastResetAt: UPDATED_AT,
    updatedAt: UPDATED_AT,
    ...overrides,
  };
}

describe('reconcileBossesWithCatalog', () => {
  it('結晶價值依目錄更新,且不更新 updatedAt', () => {
    const boss = tracked({ bossCatalogId: 'black-mage', difficulty: '極限', resetCycle: 'monthly', weeklyResetDay: undefined, crystalValue: 3_000_000_000 });
    const result = reconcileBossesWithCatalog([boss], []);
    expect(result.bosses[0]).toMatchObject({ crystalValue: 2_400_000_000, updatedAt: UPDATED_AT });
    expect(result.tombstones).toEqual([]);
  });

  it('目錄改成每日的難度:週期改成每日並清掉 weeklyResetDay', () => {
    const boss = tracked({ bossCatalogId: 'hilla', difficulty: '困難', crystalValue: 6_677_700 });
    const result = reconcileBossesWithCatalog([boss], []);
    expect(result.bosses[0]).toMatchObject({ resetCycle: 'daily', crystalValue: 1_336_000 });
    expect(result.bosses[0].weeklyResetDay).toBeUndefined();
  });

  it('目錄已刪除的難度:移除紀錄並留下墓碑', () => {
    const boss = tracked({ id: 'cygnus-easy', bossCatalogId: 'cygnus', difficulty: '簡單' });
    const result = reconcileBossesWithCatalog([boss], []);
    expect(result.bosses).toEqual([]);
    expect(result.tombstones.map((t) => t.id)).toEqual(['cygnus-easy']);
  });

  it('轉成每日後同一角色同一隻王有兩個每日難度:只留結晶較高的,另一筆留墓碑', () => {
    const normal = tracked({ id: 'hilla-normal', bossCatalogId: 'hilla', difficulty: '普通', resetCycle: 'daily', weeklyResetDay: undefined, crystalValue: 463_500 });
    const hard = tracked({ id: 'hilla-hard', bossCatalogId: 'hilla', difficulty: '困難', crystalValue: 6_677_700 });
    const otherCharacter = tracked({ id: 'other-normal', characterId: 'c2', bossCatalogId: 'hilla', difficulty: '普通', resetCycle: 'daily', weeklyResetDay: undefined, crystalValue: 463_500 });
    const result = reconcileBossesWithCatalog([normal, hard, otherCharacter], []);
    expect(result.bosses.map((b) => b.id)).toEqual(['hilla-hard', 'other-normal']);
    expect(result.tombstones.map((t) => t.id)).toEqual(['hilla-normal']);
  });

  it('VIP 紀錄只更新結晶價值,週期與重置星期維持由券決定', () => {
    const boss = tracked({ bossCatalogId: 'hilla', difficulty: '困難', category: 'vip', vipTicketLevel: '下', weeklyResetDay: 2, crystalValue: 6_677_700 });
    const result = reconcileBossesWithCatalog([boss], []);
    expect(result.bosses[0]).toMatchObject({ resetCycle: 'weekly', weeklyResetDay: 2, crystalValue: 1_336_000 });
  });

  it('沒有 bossCatalogId 或目錄查無的紀錄不動', () => {
    const legacy = tracked({ id: 'legacy' });
    const unknown = tracked({ id: 'unknown', bossCatalogId: 'no-such-boss' });
    const bosses = [legacy, unknown];
    const tombstones: never[] = [];
    const result = reconcileBossesWithCatalog(bosses, tombstones);
    expect(result.bosses).toBe(bosses);
    expect(result.tombstones).toBe(tombstones);
  });

  it('已經與目錄一致時回傳原本的陣列參照(重複執行不產生變化)', () => {
    const first = reconcileBossesWithCatalog([tracked({ bossCatalogId: 'hilla', difficulty: '困難' })], []);
    const second = reconcileBossesWithCatalog(first.bosses, first.tombstones);
    expect(second.bosses).toBe(first.bosses);
    expect(second.tombstones).toBe(first.tombstones);
  });
});
