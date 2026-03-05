import React from 'react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { Episode, StoryNode } from '../types';

interface StoryMapProps {
  episode: Episode;
  history: string[];
  onClose: () => void;
}

export const StoryMap: React.FC<StoryMapProps> = ({ episode, history, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl p-8 overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tighter uppercase italic text-red-600">Mapa da História</h2>
            <p className="text-zinc-500">Visualize seu caminho e ramificações.</p>
          </div>
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors font-bold"
          >
            FECHAR
          </button>
        </header>

        <div className="grid gap-6">
          {episode.nodes.map((node, idx) => {
            const isVisited = history.includes(node.id);
            return (
              <div 
                key={node.id}
                className={`p-6 rounded-2xl border transition-all ${
                  isVisited ? 'bg-zinc-900 border-red-900/50' : 'bg-zinc-950 border-zinc-900 opacity-40'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${isVisited ? 'bg-red-600/20 text-red-500' : 'bg-zinc-800 text-zinc-600'}`}>
                    {isVisited ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Cena {idx + 1}</span>
                      {node.chapterTitle && (
                        <span className="text-[10px] bg-red-600/20 text-red-500 px-2 py-0.5 rounded font-bold uppercase">
                          {node.chapterTitle}
                        </span>
                      )}
                      {node.criticalNode && (
                        <span className="text-[10px] bg-amber-600/20 text-amber-500 px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Crítico
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-300 line-clamp-2 text-sm italic">"{node.texto}"</p>
                    
                    {isVisited && node.choices && (
                      <div className="pt-4 flex flex-wrap gap-2">
                        {node.choices.map((c, cIdx) => (
                          <span 
                            key={cIdx} 
                            className={`text-[10px] px-3 py-1 rounded-full border flex items-center gap-1 ${
                              c.critical 
                                ? 'bg-amber-600/10 text-amber-500 border-amber-600/30' 
                                : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                            }`}
                          >
                            {c.critical && <AlertTriangle className="w-2.5 h-2.5" />}
                            {c.rotulo}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
