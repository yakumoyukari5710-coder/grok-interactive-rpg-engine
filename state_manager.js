/**
 * Game State & Save Slot Manager
 * Tracks character affinity, scene flags, and local storage persistence.
 */

export class GameStateManager {
  constructor() {
    this.state = {
      turnCount: 0,
      location: 'Imperial Audience Hall',
      tensionLevel: 'Low',
      characters: {
        empress_dowager: { affinity: 50, status: 'guarded' },
        chancellor: { affinity: 60, status: 'neutral' }
      },
      unlockedFlags: []
    };
  }

  applyDelta(delta) {
    this.state.turnCount += 1;
    if (delta.affinity_change && delta.target_character) {
      const char = this.state.characters[delta.target_character];
      if (char) {
        char.affinity = Math.max(0, Math.min(100, char.affinity + delta.affinity_change));
      }
    }
    if (delta.scene_trigger && !this.state.unlockedFlags.includes(delta.scene_trigger)) {
      this.state.unlockedFlags.push(delta.scene_trigger);
    }
    return this.state;
  }

  saveSlot(slotId = 1) {
    localStorage.setItem(`grok_rpg_save_${slotId}`, JSON.stringify(this.state));
  }

  loadSlot(slotId = 1) {
    const raw = localStorage.getItem(`grok_rpg_save_${slotId}`);
    if (raw) {
      this.state = JSON.parse(raw);
      return true;
    }
    return false;
  }
}
