/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Library, 
  Play, 
  Wrench, 
  Trophy, 
  Skull, 
  ChevronRight, 
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Map as MapIcon,
  Users,
  Upload,
  History,
  ChevronLeft,
  Eye,
  ZapOff,
  Volume2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CATALOG } from './catalog';
import { ALL_EPISODES } from './stories';
import { 
  Episode, 
  StoryNode, 
  GameProgress, 
  UnlockedEnding, 
  StoryEvent, 
  Series, 
  Choice 
} from './types';
import { dbService } from './services/db';
import { StoryRuntime } from './engine/StoryRuntime';
import { StateStore } from './engine/StateStore';
import { EventBus } from './engine/EventBus';
import { StoryMap } from './components/StoryMap';
import { CharacterStatusScreen } from './components/CharacterStatusScreen';
import { CoverArt } from './components/CoverArt';
import { HeroBanner } from './components/HeroBanner';
import { BackgroundEffects } from './components/BackgroundEffects';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = 'biblioteca' | 'jogar' | 'ferramentas' | 'colecao';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('biblioteca');
  const [selectedSeries, setSelectedSeries] = useState<Series | null>(null);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [chapterTitle, setChapterTitle] = useState<string | null>(null);
  const [chapterNumber, setChapterNumber] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [unlockedEndings, setUnlockedEndings] = useState<UnlockedEnding[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [showCharacters, setShowCharacters] = useState(false);
  const [recentProgress, setRecentProgress] = useState<GameProgress[]>([]);
  const [settings, setSettings] = useState({
    highlightCritical: true,
    reduceAnimations: false,
    tensionSound: false
  });

  const playTensionSound = useCallback(() => {
    if (!settings.tensionSound) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(60, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn('Audio context not supported or blocked');
    }
  }, [settings.tensionSound]);

  // Engine Refs
  const stateStoreRef = useRef<StateStore>(new StateStore());
  const runtimeRef = useRef<StoryRuntime>(new StoryRuntime(stateStoreRef.current));

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      const endings = await dbService.getUnlockedEndings();
      const progress = await dbService.getAllProgress();
      setUnlockedEndings(endings);
      setRecentProgress(progress.sort((a, b) => b.lastUpdated - a.lastUpdated));
      
      setIsLoading(false);
    };
    loadData();

    // Event Listeners
    const offScene = EventBus.on(StoryEvent.SCENE_ENTER, (node: StoryNode) => {
      setCurrentNode(node);
      saveCurrentState();
      
      const isCriticalNode = node.criticalNode || node.choices?.some(c => c.critical);
      if (isCriticalNode && settings.highlightCritical) {
        playTensionSound();
      }
    });

    const offFeedback = EventBus.on(StoryEvent.SHOW_FEEDBACK, (msg: string) => {
      setFeedback(msg);
      setTimeout(() => setFeedback(null), 3000);
    });

    const offChapter = EventBus.on(StoryEvent.CHAPTER_START, (title: string) => {
      setChapterTitle(title);
      setChapterNumber(runtimeRef.current.getCurrentNode()?.chapterNumber || null);
      setTimeout(() => {
        setChapterTitle(null);
        setChapterNumber(null);
      }, 4000);
    });

    return () => {
      offScene();
      offFeedback();
      offChapter();
    };
  }, []);

  // Timer Logic
  useEffect(() => {
    if (currentNode?.timer && timeLeft !== null) {
      if (timeLeft <= 0) {
        setTimeLeft(null);
        if (currentNode.defaultNextNodeId) {
          const defaultChoice: Choice = {
            rotulo: 'Tempo esgotado...',
            nextNodeId: currentNode.defaultNextNodeId
          };
          handleChoice(defaultChoice);
        }
        return;
      }

      const timer = setTimeout(() => {
        setTimeLeft(prev => (prev !== null ? prev - 0.1 : null));
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [timeLeft, currentNode]);

  useEffect(() => {
    if (currentNode?.timer) {
      setTimeLeft(currentNode.timer);
    } else {
      setTimeLeft(null);
    }
  }, [currentNode]);

  const saveCurrentState = async () => {
    if (!currentEpisode || !currentNode) return;
    
    const progress: GameProgress = {
      episodeId: currentEpisode.id,
      currentNodeId: currentNode.id,
      flags: stateStoreRef.current.getAllFlags(),
      vars: stateStoreRef.current.getAllVars(),
      characterStatuses: stateStoreRef.current.getAllCharacterStatuses(),
      history: stateStoreRef.current.getHistory(),
      criticalDecisions: stateStoreRef.current.getCriticalDecisions(),
      lastUpdated: Date.now(),
      percentageExplored: runtimeRef.current.getPercentageExplored()
    };
    
    await dbService.saveProgress(progress);
    setRecentProgress(prev => {
      const filtered = prev.filter(p => p.episodeId !== progress.episodeId);
      return [progress, ...filtered].sort((a, b) => b.lastUpdated - a.lastUpdated);
    });
  };

  const handleStartEpisode = async (episodeId: string) => {
    setIsLoading(true);
    
    // Try to find in static stories first, then in DB packs
    let episode = ALL_EPISODES.find(e => e.id === episodeId);
    if (!episode) {
      episode = await dbService.getPack(episodeId);
    }

    if (!episode) {
      alert('Episódio não encontrado.');
      setIsLoading(false);
      return;
    }

    const progress = await dbService.getProgress(episodeId);
    
    // Reset Engine
    stateStoreRef.current.reset();
    
    // Initialize character statuses from episode if no progress
    const initialStatuses: Record<string, any> = {};
    if (episode.characters) {
      episode.characters.forEach(c => {
        initialStatuses[c.id] = c.status;
      });
    }

    if (progress) {
      stateStoreRef.current = new StateStore({
        flags: progress.flags,
        vars: progress.vars,
        characterStatuses: progress.characterStatuses || initialStatuses,
        history: progress.history,
        criticalDecisions: progress.criticalDecisions
      });
      runtimeRef.current = new StoryRuntime(stateStoreRef.current);
    } else {
      stateStoreRef.current = new StateStore({
        characterStatuses: initialStatuses
      });
      runtimeRef.current = new StoryRuntime(stateStoreRef.current);
    }

    runtimeRef.current.loadEpisode(episode);
    setCurrentEpisode(episode);
    
    if (progress) {
      runtimeRef.current.start(progress.currentNodeId);
    } else {
      runtimeRef.current.start();
    }

    setActiveTab('jogar');
    setIsLoading(false);
  };

  const handleChoice = (choice: Choice) => {
    const isCritical = choice.critical || currentNode?.criticalNode;
    
    runtimeRef.current.choose(choice);
    
    if (isCritical) {
      const messages = [
        "Você tomou uma decisão que vai ecoar depois.",
        "Isso vai mudar a forma como o grupo te vê.",
        "O destino foi selado por sua escolha.",
        "As consequências virão a seu tempo."
      ];
      const msg = messages[Math.floor(Math.random() * messages.length)];
      setFeedback(msg);
      setTimeout(() => setFeedback(null), 2000);
    }

    // Check for ending
    const nextNode = currentEpisode?.nodes.find(n => n.id === choice.nextNodeId);
    if (nextNode?.isEnding && nextNode.endingId && currentEpisode) {
      handleEnding(nextNode);
    }
  };

  const handleEnding = async (node: StoryNode) => {
    if (!currentEpisode) return;
    const ending: UnlockedEnding = {
      episodeId: currentEpisode.id,
      endingId: node.endingId!,
      unlockedAt: Date.now()
    };
    await dbService.unlockEnding(ending);
    setUnlockedEndings(prev => [...prev, ending]);
    await dbService.clearProgress(currentEpisode.id);
  };

  const handleImportPack = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = async (event: any) => {
        try {
          const pack = JSON.parse(event.target.result);
          // Simple validation
          if (pack.id && pack.nodes && pack.startNodeId) {
            await dbService.savePack(pack);
            alert(`Pack "${pack.titulo || pack.id}" importado com sucesso!`);
            window.location.reload();
          } else {
            alert('Formato de pack inválido.');
          }
        } catch (err) {
          alert('Erro ao ler arquivo JSON.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-white flex flex-col items-center gap-4">
          <Skull className="w-12 h-12 animate-pulse text-red-600" />
          <p className="font-mono text-sm tracking-widest uppercase">Sincronizando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-red-600/30">
      {/* Background Atmosphere */}
      <BackgroundEffects isCritical={currentNode?.criticalNode || currentNode?.choices?.some(c => c.critical)} />

      {/* Cinematic Chapter Overlay */}
      <AnimatePresence>
        {chapterTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-8 text-center"
          >
            {chapterNumber && (
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-red-600 font-mono text-sm tracking-[0.5em] uppercase mb-4"
              >
                Capítulo {chapterNumber}
              </motion.span>
            )}
            <motion.h2
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-4xl md:text-6xl font-bold tracking-tighter uppercase italic text-white"
            >
              {chapterTitle}
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Story Map Overlay */}
      <AnimatePresence>
        {showMap && currentEpisode && (
          <StoryMap 
            episode={currentEpisode} 
            history={stateStoreRef.current.getHistory()} 
            onClose={() => setShowMap(false)} 
          />
        )}
      </AnimatePresence>

      {/* Character Status Overlay */}
      <AnimatePresence>
        {showCharacters && currentEpisode && (
          <CharacterStatusScreen 
            characters={currentEpisode.characters || []}
            statuses={stateStoreRef.current.getAllCharacterStatuses()}
            onClose={() => setShowCharacters(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 pb-24 pt-8 px-4 max-w-4xl mx-auto min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'biblioteca' && (
            <motion.div
              key="biblioteca"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <header className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter uppercase italic text-red-600">Catálogo</h1>
                <p className="text-zinc-500">Explore séries originais e conteúdos importados.</p>
              </header>

              {/* Continue Playing Section */}
              {recentProgress.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <History className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">Continue Jogando</h3>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {recentProgress.slice(0, 3).map(p => {
                      const ep = ALL_EPISODES.find(e => e.id === p.episodeId);
                      return (
                        <button
                          key={p.episodeId}
                          onClick={() => handleStartEpisode(p.episodeId)}
                          className="flex-shrink-0 w-64 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 text-left hover:border-red-900/50 transition-all group"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold text-red-500 uppercase tracking-tighter">
                              {p.percentageExplored}% EXPLORADO
                            </span>
                            <Play className="w-3 h-3 fill-red-500 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <h4 className="font-bold truncate">{ep?.titulo || p.episodeId}</h4>
                          <p className="text-xs text-zinc-500 mt-1">Última vez: {new Date(p.lastUpdated).toLocaleDateString()}</p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Series List */}
              <div className="grid gap-12">
                {CATALOG.series.map((series) => (
                  <div key={series.id} className="space-y-6">
                    <div className="relative aspect-[21/9] rounded-[40px] overflow-hidden group border border-zinc-800/50 shadow-2xl">
                      <HeroBanner />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                      <div className="absolute bottom-8 left-8 right-8">
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-[-0.05em] mb-2 text-white drop-shadow-[0_2px_10px_rgba(255,0,0,0.5)]">
                          {series.titulo}
                        </h2>
                        <p className="text-zinc-300 max-w-xl line-clamp-2 text-sm md:text-base font-medium opacity-90">
                          {series.descricao}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      {series.temporadas.map(season => (
                        <div key={season.numero} className="space-y-4">
                          <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600 px-4">
                            Temporada {season.numero}
                          </h3>
                          <div className="grid gap-3">
                            {season.episodios.map(ep => (
                              <button
                                key={ep.id}
                                onClick={() => handleStartEpisode(ep.id)}
                                className="group relative flex items-center gap-0 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl overflow-hidden hover:bg-zinc-900 hover:border-red-900/30 hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-300 text-left shadow-lg"
                              >
                                {/* Left Image Section */}
                                <div className="p-3">
                                  <div className="w-[96px] h-[96px] md:w-[110px] md:h-[110px] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 relative">
                                    <CoverArt 
                                      title={ep.titulo} 
                                      storyId={ep.id} 
                                      theme={ep.theme || 'alexandria'} 
                                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                                    />
                                  </div>
                                </div>
                                
                                {/* Content Section */}
                                <div className="flex-1 p-5 md:p-6 z-10">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Episódio</span>
                                    <div className="h-px flex-1 bg-zinc-800/50" />
                                  </div>
                                  <h4 className="text-xl font-bold group-hover:text-red-500 transition-colors leading-tight mb-2">
                                    {ep.titulo}
                                  </h4>
                                  <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
                                    {ep.descricao}
                                  </p>
                                </div>
                                
                                <div className="pr-6">
                                  <div className="w-10 h-10 rounded-full bg-zinc-800/50 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                                    <Play className="w-4 h-4 fill-current text-zinc-400 group-hover:text-white" />
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'jogar' && (
            <motion.div
              key="jogar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center py-12"
            >
              {!currentEpisode ? (
                <div className="text-center space-y-6">
                  <Skull className="w-16 h-16 mx-auto text-zinc-800" />
                  <p className="text-zinc-500">Nenhum episódio em andamento.</p>
                  <button 
                    onClick={() => setActiveTab('biblioteca')}
                    className="px-8 py-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors"
                  >
                    Explorar Catálogo
                  </button>
                </div>
              ) : (
                <div className="w-full max-w-2xl space-y-8 relative">
                  {/* Game Header */}
                  <div className="flex items-center justify-between px-4">
                    <button 
                      onClick={() => setActiveTab('biblioteca')}
                      className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-widest">Sair</span>
                    </button>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">Exploração</p>
                        <p className="text-xs font-mono text-red-500">{runtimeRef.current.getPercentageExplored()}%</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setShowCharacters(true)}
                          className="p-2 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-red-900/50 transition-colors"
                          title="Status dos Personagens"
                        >
                          <Users className="w-5 h-5 text-zinc-400" />
                        </button>
                        <button 
                          onClick={() => setShowMap(true)}
                          className="p-2 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-red-900/50 transition-colors"
                          title="Mapa da História"
                        >
                          <MapIcon className="w-5 h-5 text-zinc-400" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Feedback Toast */}
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute -top-16 left-0 right-0 flex justify-center z-50"
                      >
                        <div className={cn(
                          "px-6 py-2 rounded-full text-sm font-bold shadow-2xl flex items-center gap-2 border-b-4",
                          feedback.startsWith('[RELACIONAMENTO]') 
                            ? "bg-zinc-900 text-white border-red-600" 
                            : "bg-white text-black border-red-600"
                        )}>
                          {feedback.startsWith('[RELACIONAMENTO]') 
                            ? <AlertCircle className="w-4 h-4 text-red-600" />
                            : <CheckCircle2 className="w-4 h-4 text-red-600" />
                          }
                          {feedback.replace('[RELACIONAMENTO] ', '')}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Narrative Card Stack */}
                  <div className="relative">
                    {/* Critical Decision Banner */}
                    <AnimatePresence>
                      {(currentNode?.criticalNode || currentNode?.choices?.some(c => c.critical)) && settings.highlightCritical && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ 
                            opacity: 1, 
                            y: 0,
                            x: (currentNode?.isCritical && !settings.reduceAnimations) ? [0, -2, 2, -2, 2, 0] : 0
                          }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ 
                            duration: 0.2,
                            x: { duration: 0.15, repeat: 0 }
                          }}
                          className="mb-4 bg-red-600/10 border border-red-600/30 rounded-2xl p-4 flex flex-col items-center text-center gap-1"
                        >
                          <span className="text-red-500 font-bold text-xs tracking-[0.3em] uppercase flex items-center gap-2">
                            <AlertCircle className="w-3 h-3" />
                            Decisão Importante
                            <AlertCircle className="w-3 h-3" />
                          </span>
                          <p className="text-zinc-400 text-[10px] uppercase tracking-widest">Seu grupo observará o que você fizer.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Timer Bar */}
                    {timeLeft !== null && currentNode?.timer && (
                      <div className="absolute -top-2 left-8 right-8 h-1 bg-zinc-800 rounded-full overflow-hidden z-20">
                        <motion.div 
                          initial={{ width: '100%' }}
                          animate={{ width: `${(timeLeft / currentNode.timer) * 100}%` }}
                          transition={{ duration: 0.1, ease: 'linear' }}
                          className="h-full bg-red-600"
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 translate-y-4 translate-x-2 bg-zinc-900/30 border border-zinc-800/50 rounded-[32px] -z-10" />
                    
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentNode?.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ 
                          opacity: 1, 
                          y: 0,
                          transition: { duration: 0.25, ease: "easeOut" }
                        }}
                        exit={{ 
                          opacity: 0, 
                          y: -10,
                          transition: { duration: 0.15, ease: "easeIn" }
                        }}
                        className={cn(
                          "bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-[32px] shadow-2xl space-y-8 relative overflow-hidden",
                          currentNode?.isCritical && !settings.reduceAnimations && "animate-shake",
                          (currentNode?.criticalNode || currentNode?.choices?.some(c => c.critical)) && "shadow-[0_0_50px_rgba(220,38,38,0.1)]"
                        )}
                      >
                        {/* Subtle inner glow for critical nodes */}
                        {currentNode?.isCritical && (
                          <div className="absolute inset-0 pointer-events-none bg-red-900/5 shadow-[inset_0_0_40px_rgba(220,38,38,0.1)]" />
                        )}

                        {currentNode?.chapterTitle && (
                          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-red-500 border-b border-red-900/30 pb-1">
                            {currentNode.chapterTitle}
                          </span>
                        )}
                        
                        <p className="text-xl md:text-2xl leading-relaxed font-medium text-zinc-200">
                          {currentNode?.texto}
                        </p>

                        {currentNode?.isEnding && (
                          <div className="pt-8 border-t border-zinc-800 space-y-4">
                            <div className="flex items-center gap-3 text-red-500">
                              <Trophy className="w-6 h-6" />
                              <span className="font-bold uppercase tracking-widest text-sm">Fim do Episódio</span>
                            </div>
                            <h3 className="text-3xl font-bold">{currentNode.endingTitle}</h3>
                            <button
                              onClick={() => setActiveTab('biblioteca')}
                              className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition-colors"
                            >
                              VOLTAR AO CATÁLOGO
                            </button>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Choices */}
                  {!currentNode?.isEnding && (
                    <div className="grid gap-3">
                      {runtimeRef.current.getAvailableChoices().map((choice, idx) => (
                        <motion.button
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + idx * 0.05 }}
                          whileHover={{ x: 8, backgroundColor: 'rgba(39, 39, 42, 0.8)', borderColor: 'rgba(220, 38, 38, 0.3)' }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleChoice(choice)}
                          className="group w-full bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl text-left flex items-center justify-between transition-all"
                        >
                          <span className="text-lg font-medium group-hover:text-red-500 transition-colors">
                            {choice.rotulo}
                          </span>
                          <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-red-500 transition-transform group-hover:translate-x-1" />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'colecao' && (
            <motion.div
              key="colecao"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter uppercase italic text-red-600">Coleção</h1>
                <p className="text-zinc-500">Seus finais desbloqueados e conquistas.</p>
              </header>

              <div className="grid gap-8">
                {ALL_EPISODES.map(episode => {
                  const episodeEndings = episode.nodes.filter(n => n.isEnding);
                  return (
                    <div key={episode.id} className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-600 border-b border-zinc-800 pb-2">
                        {episode.titulo}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {episodeEndings.map(ending => {
                          const isUnlocked = unlockedEndings.some(e => e.endingId === ending.endingId);
                          return (
                            <div 
                              key={ending.endingId}
                              className={cn(
                                "p-6 rounded-3xl border transition-all",
                                isUnlocked 
                                  ? "bg-zinc-900/80 border-zinc-700" 
                                  : "bg-zinc-950 border-zinc-900 opacity-40 grayscale"
                              )}
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div className={cn(
                                  "p-2 rounded-xl",
                                  isUnlocked ? "bg-red-600/20 text-red-500" : "bg-zinc-800 text-zinc-600"
                                )}>
                                  {isUnlocked ? <Trophy className="w-5 h-5" /> : <Skull className="w-5 h-5" />}
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-tighter text-zinc-500">
                                  {ending.endingType}
                                </span>
                              </div>
                              <h4 className="font-bold text-lg mb-1">
                                {isUnlocked ? ending.endingTitle : "???"}
                              </h4>
                              <p className="text-xs text-zinc-500">
                                {isUnlocked ? "Desbloqueado" : "Final Bloqueado"}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'ferramentas' && (
            <motion.div
              key="ferramentas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter uppercase italic text-red-600">Ferramentas</h1>
                <p className="text-zinc-500">Gerencie seu progresso e configurações.</p>
              </header>

              <div className="grid gap-6">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
                  <h3 className="font-bold text-xl flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-red-600" />
                    Preferências de Jogo
                  </h3>
                  <div className="space-y-4">
                    <SettingToggle 
                      icon={<Eye className="w-4 h-4" />}
                      label="Destacar decisões importantes"
                      description="Exibe avisos visuais em momentos críticos da história."
                      active={settings.highlightCritical}
                      onClick={() => setSettings(s => ({ ...s, highlightCritical: !s.highlightCritical }))}
                    />
                    <SettingToggle 
                      icon={<ZapOff className="w-4 h-4" />}
                      label="Reduzir animações"
                      description="Desativa tremores e efeitos de movimento intensos."
                      active={settings.reduceAnimations}
                      onClick={() => setSettings(s => ({ ...s, reduceAnimations: !s.reduceAnimations }))}
                    />
                    <SettingToggle 
                      icon={<Volume2 className="w-4 h-4" />}
                      label="Som de tensão"
                      description="Toca um efeito sonoro sutil em decisões críticas."
                      active={settings.tensionSound}
                      onClick={() => setSettings(s => ({ ...s, tensionSound: !s.tensionSound }))}
                    />
                  </div>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
                  <h3 className="font-bold text-xl flex items-center gap-2">
                    <Upload className="w-5 h-5 text-red-600" />
                    Importar Conteúdo
                  </h3>
                  <p className="text-zinc-400 text-sm">Adicione novos episódios ou packs de histórias no formato JSON.</p>
                  <button
                    onClick={handleImportPack}
                    className="w-full bg-zinc-100 text-black py-4 rounded-2xl font-bold hover:bg-red-600 hover:text-white transition-all"
                  >
                    SELECIONAR ARQUIVO .JSON
                  </button>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
                  <div className="flex items-center gap-4 text-amber-500">
                    <AlertCircle className="w-6 h-6" />
                    <p className="text-sm font-medium">Ações irreversíveis abaixo.</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Reiniciar Progresso</h3>
                    <div className="grid gap-3">
                      {ALL_EPISODES.map(ep => (
                        <button
                          key={ep.id}
                          onClick={async () => {
                            await dbService.clearProgress(ep.id);
                            window.location.reload();
                          }}
                          className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-2xl hover:bg-red-900/20 hover:border-red-900/50 transition-all"
                        >
                          <span className="font-medium">{ep.titulo}</span>
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-800 z-50">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <NavButton 
            active={activeTab === 'biblioteca'} 
            onClick={() => setActiveTab('biblioteca')}
            icon={<Library className="w-6 h-6" />}
            label="Catálogo"
          />
          <NavButton 
            active={activeTab === 'jogar'} 
            onClick={() => setActiveTab('jogar')}
            icon={<Play className="w-6 h-6" />}
            label="Jogar"
          />
          <NavButton 
            active={activeTab === 'colecao'} 
            onClick={() => setActiveTab('colecao')}
            icon={<Trophy className="w-6 h-6" />}
            label="Coleção"
          />
          <NavButton 
            active={activeTab === 'ferramentas'} 
            onClick={() => setActiveTab('ferramentas')}
            icon={<Wrench className="w-6 h-6" />}
            label="Ajustes"
          />
        </div>
      </nav>
    </div>
  );
}

function SettingToggle({ icon, label, description, active, onClick }: { 
  icon: React.ReactNode, 
  label: string, 
  description: string, 
  active: boolean, 
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-all text-left"
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "p-2 rounded-lg mt-1",
          active ? "bg-red-600/20 text-red-500" : "bg-zinc-800 text-zinc-500"
        )}>
          {icon}
        </div>
        <div>
          <h4 className="font-bold text-sm">{label}</h4>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-0.5">{description}</p>
        </div>
      </div>
      <div className={cn(
        "w-10 h-5 rounded-full relative transition-colors",
        active ? "bg-red-600" : "bg-zinc-800"
      )}>
        <motion.div 
          animate={{ x: active ? 22 : 2 }}
          className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
        />
      </div>
    </button>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all relative",
        active ? "text-red-500" : "text-zinc-500 hover:text-zinc-300"
      )}
    >
      {active && (
        <motion.div 
          layoutId="nav-active"
          className="absolute -top-4 w-8 h-1 bg-red-500 rounded-full"
        />
      )}
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}
