import React from 'react';
import { motion } from 'motion/react';
import { Skull, Heart, X, User } from 'lucide-react';
import { Character, CharacterStatus } from '../types';

interface CharacterStatusScreenProps {
  characters: Character[];
  statuses: Record<string, CharacterStatus>;
  onClose: () => void;
}

export const CharacterStatusScreen: React.FC<CharacterStatusScreenProps> = ({ characters, statuses, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl p-8 overflow-y-auto"
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tighter uppercase italic text-red-600">Status do Grupo</h2>
            <p className="text-zinc-500">Acompanhe quem ainda está na luta.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </header>

        {characters.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <User className="w-12 h-12 mx-auto text-zinc-800" />
            <p className="text-zinc-500">Nenhum personagem registrado neste episódio.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {characters.map((char) => {
              const status = statuses[char.id] || char.status;
              const isAlive = status === 'alive';

              return (
                <div 
                  key={char.id}
                  className={`p-6 rounded-3xl border transition-all ${
                    isAlive 
                      ? 'bg-zinc-900/50 border-zinc-800' 
                      : 'bg-red-950/10 border-red-900/20 grayscale'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center relative overflow-hidden ${
                      isAlive ? 'bg-zinc-800' : 'bg-red-900/20'
                    }`}>
                      {char.avatar ? (
                        <img 
                          src={char.avatar} 
                          alt={char.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <User className={`w-8 h-8 ${isAlive ? 'text-zinc-600' : 'text-red-900/40'}`} />
                      )}
                      {!isAlive && (
                        <div className="absolute inset-0 bg-red-900/40 flex items-center justify-center">
                          <Skull className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className={`text-xl font-bold ${isAlive ? 'text-white' : 'text-zinc-500 line-through'}`}>
                          {char.name}
                        </h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest ${
                          isAlive ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'
                        }`}>
                          {isAlive ? 'VIVO' : 'MORTO'}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {char.description || 'Nenhuma descrição disponível.'}
                      </p>
                    </div>

                    <div className={isAlive ? 'text-emerald-500' : 'text-red-500'}>
                      {isAlive ? <Heart className="w-6 h-6 fill-current" /> : <Skull className="w-6 h-6" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};
