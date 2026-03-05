import { EventBus } from './EventBus';
import { HistoryEntry, StoryEvent, CharacterStatus } from '../types';

export class StateStore {
  private flags: Record<string, boolean> = {};
  private vars: Record<string, number> = {};
  private characterStatuses: Record<string, CharacterStatus> = {};
  private history: string[] = [];
  private criticalDecisions: HistoryEntry[] = [];

  constructor(initialState?: { 
    flags?: Record<string, boolean>; 
    vars?: Record<string, number>; 
    characterStatuses?: Record<string, CharacterStatus>;
    history?: string[]; 
    criticalDecisions?: HistoryEntry[] 
  }) {
    if (initialState) {
      this.flags = initialState.flags || {};
      this.vars = initialState.vars || {};
      this.characterStatuses = initialState.characterStatuses || {};
      this.history = initialState.history || [];
      this.criticalDecisions = initialState.criticalDecisions || [];
    }
  }

  setCharacterStatus(id: string, status: CharacterStatus) {
    const old = this.characterStatuses[id];
    if (old !== status) {
      this.characterStatuses[id] = status;
      if (status === 'dead') {
        EventBus.emit(StoryEvent.CHARACTER_DIED, id);
      } else {
        EventBus.emit(StoryEvent.CHARACTER_REVIVED, id);
      }
    }
  }

  getCharacterStatus(id: string): CharacterStatus {
    return this.characterStatuses[id] || 'alive';
  }

  getAllCharacterStatuses(): Record<string, CharacterStatus> {
    return { ...this.characterStatuses };
  }

  setFlag(name: string, value: boolean) {
    const old = this.flags[name];
    if (old !== value) {
      this.flags[name] = value;
      EventBus.emit(StoryEvent.FLAG_CHANGED, { name, value });
    }
  }

  getFlag(name: string): boolean {
    return !!this.flags[name];
  }

  setVar(name: string, value: number) {
    this.vars[name] = value;
  }

  getVar(name: string): number {
    return this.vars[name] || 0;
  }

  addVar(name: string, amount: number) {
    this.vars[name] = (this.vars[name] || 0) + amount;
  }

  addToHistory(nodeId: string) {
    if (!this.history.includes(nodeId)) {
      this.history.push(nodeId);
    }
  }

  getHistory(): string[] {
    return [...this.history];
  }

  addCriticalDecision(entry: HistoryEntry) {
    this.criticalDecisions.push(entry);
  }

  getCriticalDecisions(): HistoryEntry[] {
    return [...this.criticalDecisions];
  }

  getAllFlags(): Record<string, boolean> {
    return { ...this.flags };
  }

  getAllVars(): Record<string, number> {
    return { ...this.vars };
  }

  reset() {
    this.flags = {};
    this.vars = {};
    this.characterStatuses = {};
    this.history = [];
    this.criticalDecisions = [];
  }
}
