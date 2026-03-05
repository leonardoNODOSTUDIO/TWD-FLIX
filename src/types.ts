export type CharacterStatus = 'alive' | 'dead';

export interface Character {
  id: string;
  name: string;
  status: CharacterStatus;
  avatar?: string;
  description?: string;
}

export interface Choice {
  rotulo: string;
  nextNodeId: string;
  setFlags?: Record<string, boolean>;
  addVars?: Record<string, number>;
  killCharacter?: string[]; // IDs of characters to kill
  reviveCharacter?: string[]; // IDs of characters to revive
  characterAlive?: string[]; // IDs of characters that must be alive
  characterDead?: string[]; // IDs of characters that must be dead
  feedback?: string;
  relationshipFeedback?: string; // New: "Character will remember that"
  condition?: string; // New: simple condition string like "trust > 5"
  critical?: boolean; // New: mark choice as critical
  criticalLevel?: 1 | 2 | 3; // New: intensity of the critical moment
}

export interface StoryNode {
  id: string;
  texto: string;
  choices?: Choice[];
  isEnding?: boolean;
  endingId?: string;
  endingTitle?: string;
  endingType?: 'heroico' | 'tragico' | 'sombrio' | 'secreto';
  chapterTitle?: string; // New: Cinematic chapter title
  chapterNumber?: number; // New: Chapter number for display
  timer?: number; // New: Timer in seconds for choices
  defaultNextNodeId?: string; // New: Fallback if timer expires
  isCritical?: boolean; // New: Cinematic shake effect
  criticalNode?: boolean; // New: if all choices are critical
  characterAlive?: string[]; // Node only visible if these are alive
  characterDead?: string[]; // Node only visible if these are dead
}

export interface Episode {
  id: string;
  titulo: string;
  descricao: string;
  startNodeId: string;
  nodes: StoryNode[];
  characters?: Character[]; // New: Characters in this episode
  version?: string;
}

export interface Season {
  numero: number;
  episodios: EpisodeInfo[];
}

export interface EpisodeInfo {
  id: string;
  titulo: string;
  descricao: string;
  arquivo: string; // Path or ID to load the full episode
  theme?: 'alexandria' | 'hilltop' | 'negan';
}

export interface Series {
  id: string;
  titulo: string;
  descricao: string;
  temporadas: Season[];
}

export interface Catalog {
  series: Series[];
}

export interface HistoryEntry {
  nodeId: string;
  choiceId?: string;
  isCritical?: boolean;
  timestamp: number;
}

export interface GameProgress {
  episodeId: string;
  currentNodeId: string;
  flags: Record<string, boolean>;
  vars: Record<string, number>;
  characterStatuses: Record<string, CharacterStatus>; // New: track character state
  history: string[]; // Trail of node IDs for simple tracking
  criticalDecisions: HistoryEntry[]; // Detailed log of critical choices
  lastUpdated: number;
  percentageExplored: number;
}

export interface UnlockedEnding {
  episodeId: string;
  endingId: string;
  unlockedAt: number;
}

export interface GameState {
  currentEpisode: Episode | null;
  currentNode: StoryNode | null;
  flags: Record<string, boolean>;
  vars: Record<string, number>;
  characterStatuses: Record<string, CharacterStatus>; // New: track character state
  feedback: string | null;
  history: string[];
  criticalDecisions: HistoryEntry[];
}

export enum StoryEvent {
  SCENE_ENTER = 'SCENE_ENTER',
  CHOICE_SELECTED = 'CHOICE_SELECTED',
  FLAG_CHANGED = 'FLAG_CHANGED',
  ENDING_UNLOCKED = 'ENDING_UNLOCKED',
  SHOW_FEEDBACK = 'SHOW_FEEDBACK',
  CHAPTER_START = 'CHAPTER_START',
  CHARACTER_DIED = 'CHARACTER_DIED',
  CHARACTER_REVIVED = 'CHARACTER_REVIVED'
}
