import { Episode, StoryNode, Choice, StoryEvent } from '../types';
import { StateStore } from './StateStore';
import { EventBus } from './EventBus';

export class StoryRuntime {
  private currentEpisode: Episode | null = null;
  private currentNode: StoryNode | null = null;
  private state: StateStore;

  constructor(state: StateStore) {
    this.state = state;
  }

  loadEpisode(episode: Episode) {
    this.currentEpisode = episode;
  }

  start(nodeId?: string) {
    if (!this.currentEpisode) throw new Error('No episode loaded');
    const startId = nodeId || this.currentEpisode.startNodeId;
    this.goToNode(startId);
  }

  choose(choice: Choice) {
    if (choice.feedback) {
      EventBus.emit(StoryEvent.SHOW_FEEDBACK, choice.feedback);
    }

    if (choice.relationshipFeedback) {
      EventBus.emit(StoryEvent.SHOW_FEEDBACK, `[RELACIONAMENTO] ${choice.relationshipFeedback}`);
    }

    // Record critical decision if applicable
    if (choice.critical && this.currentNode) {
      this.state.addCriticalDecision({
        nodeId: this.currentNode.id,
        choiceId: choice.rotulo, // Using label as ID if no explicit ID exists
        isCritical: true,
        timestamp: Date.now()
      });
    }

    // Apply effects
    if (choice.setFlags) {
      Object.entries(choice.setFlags).forEach(([k, v]) => this.state.setFlag(k, v));
    }
    if (choice.addVars) {
      Object.entries(choice.addVars).forEach(([k, v]) => this.state.addVar(k, v));
    }
    if (choice.killCharacter) {
      choice.killCharacter.forEach(id => this.state.setCharacterStatus(id, 'dead'));
    }
    if (choice.reviveCharacter) {
      choice.reviveCharacter.forEach(id => this.state.setCharacterStatus(id, 'alive'));
    }

    EventBus.emit(StoryEvent.CHOICE_SELECTED, choice);
    this.goToNode(choice.nextNodeId);
  }

  private goToNode(nodeId: string) {
    if (!this.currentEpisode) return;
    const node = this.currentEpisode.nodes.find(n => n.id === nodeId);
    if (!node) {
      console.error(`Choice target node not found: ${nodeId}`);
      return;
    }

    this.currentNode = node;
    this.state.addToHistory(nodeId);

    if (node.chapterTitle) {
      EventBus.emit(StoryEvent.CHAPTER_START, node.chapterTitle);
    }

    EventBus.emit(StoryEvent.SCENE_ENTER, node);
  }

  getCurrentNode(): StoryNode | null {
    return this.currentNode;
  }

  getAvailableChoices(): Choice[] {
    if (!this.currentNode || !this.currentNode.choices) return [];
    
    return this.currentNode.choices.filter(choice => {
      // Check character status conditions
      if (choice.characterAlive) {
        const allAlive = choice.characterAlive.every(id => this.state.getCharacterStatus(id) === 'alive');
        if (!allAlive) return false;
      }
      if (choice.characterDead) {
        const allDead = choice.characterDead.every(id => this.state.getCharacterStatus(id) === 'dead');
        if (!allDead) return false;
      }

      if (!choice.condition) return true;
      // Simple condition evaluator: "varName > value" or "flagName"
      try {
        return this.evaluateCondition(choice.condition);
      } catch (e) {
        console.error('Condition evaluation error', e);
        return true;
      }
    });
  }

  private evaluateCondition(condition: string): boolean {
    // Supports: "var > 5 && flagName", "var < 10", "flagName", "!flagName"
    const subConditions = condition.split('&&').map(s => s.trim());
    
    return subConditions.every(sub => {
      const parts = sub.split(' ');
      
      if (parts.length === 1) {
        const isNegative = parts[0].startsWith('!');
        const flagName = isNegative ? parts[0].substring(1) : parts[0];
        const val = this.state.getFlag(flagName);
        return isNegative ? !val : val;
      }

      if (parts.length === 3) {
        const varName = parts[0];
        const operator = parts[1];
        const value = parseInt(parts[2]);
        const currentVal = this.state.getVar(varName);

        switch (operator) {
          case '>': return currentVal > value;
          case '<': return currentVal < value;
          case '>=': return currentVal >= value;
          case '<=': return currentVal <= value;
          case '==': return currentVal === value;
        }
      }

      return true;
    });
  }

  getPercentageExplored(): number {
    if (!this.currentEpisode) return 0;
    const totalNodes = this.currentEpisode.nodes.length;
    const visitedNodes = this.state.getHistory().length;
    return Math.round((visitedNodes / totalNodes) * 100);
  }
}
