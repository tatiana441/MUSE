import React, { useState } from 'react';
import { Plus, CheckCircle2, Clock, FileEdit, MoreVertical, PlayCircle, Search, Film, Sparkles, Trash2, Copy, Eye } from 'lucide-react';
import { ScriptItem, ScriptStatus } from '../types';

interface ScriptsListViewProps {
  scripts: ScriptItem[];
  onSelectScript: (script: ScriptItem) => void;
  onOpenGenerator: () => void;
  onDeleteScript: (id: string) => void;
  onDuplicateScript: (script: ScriptItem) => void;
}

export const ScriptsListView: React.FC<ScriptsListViewProps> = ({
  scripts,
  onSelectScript,
  onOpenGenerator,
  onDeleteScript,
  onDuplicateScript,
}) => {
  const [activeTab, setActiveTab] = useState<'todos' | 'borradores' | 'aprobados' | 'revision'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const filteredScripts = scripts.filter((s) => {
    // Filter by tab
    if (activeTab === 'borradores' && s.status !== 'borrador') return false;
    if (activeTab === 'aprobados' && s.status !== 'aprobado') return false;
    if (activeTab === 'revision' && s.status !== 'revision') return false;

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.niche.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-28">
      {/* Header Section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1">
            Tus guiones
          </h1>
          <p className="text-sm text-[#e2bdc7]">
            Gestiona, optimiza y ensaya tus contenidos generados.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e2bdc7]/60" />
          <input
            type="text"
            placeholder="Buscar guiones o nichos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#15151D] border border-white/10 rounded-full text-xs sm:text-sm text-white placeholder:text-[#e2bdc7]/40 focus:outline-none focus:border-[#ff479b] transition-all"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 mb-6 border-b border-white/10 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('todos')}
          className={`pb-2.5 px-1 font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'todos'
              ? 'border-b-2 border-[#ff479b] text-[#ff479b]'
              : 'text-[#e2bdc7]/70 hover:text-[#ffb0ca]'
          }`}
        >
          Todos ({scripts.length})
        </button>
        <button
          onClick={() => setActiveTab('borradores')}
          className={`pb-2.5 px-1 font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'borradores'
              ? 'border-b-2 border-[#ff479b] text-[#ff479b]'
              : 'text-[#e2bdc7]/70 hover:text-[#ffb0ca]'
          }`}
        >
          Borradores ({scripts.filter(s => s.status === 'borrador').length})
        </button>
        <button
          onClick={() => setActiveTab('aprobados')}
          className={`pb-2.5 px-1 font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'aprobados'
              ? 'border-b-2 border-[#ff479b] text-[#ff479b]'
              : 'text-[#e2bdc7]/70 hover:text-[#ffb0ca]'
          }`}
        >
          Aprobados ({scripts.filter(s => s.status === 'aprobado').length})
        </button>
        <button
          onClick={() => setActiveTab('revision')}
          className={`pb-2.5 px-1 font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'revision'
              ? 'border-b-2 border-[#ff479b] text-[#ff479b]'
              : 'text-[#e2bdc7]/70 hover:text-[#ffb0ca]'
          }`}
        >
          En revisión ({scripts.filter(s => s.status === 'revision').length})
        </button>
      </div>

      {/* Scripts Grid */}
      {filteredScripts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredScripts.map((script) => (
            <div
              key={script.id}
              onClick={() => onSelectScript(script)}
              className="bg-[#15151D] rounded-[20px] p-4 soft-shadow flex flex-col md:flex-row gap-4 hover:ring-2 hover:ring-[#ff479b] border border-white/5 transition-all cursor-pointer group relative"
            >
              {/* Media Thumbnail Container */}
              <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-xl overflow-hidden relative bg-[#1F1F29] flex items-center justify-center shrink-0">
                {script.coverImage ? (
                  <img
                    src={script.coverImage}
                    alt={script.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#ffb0ca]/50">
                    <Film size={36} />
                  </div>
                )}
                
                {/* Play Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle size={32} className="text-white drop-shadow-md" />
                </div>

                {script.durationEst && (
                  <span className="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                    {script.durationEst}
                  </span>
                )}
              </div>

              {/* Information Container */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-sm sm:text-base text-white line-clamp-2 group-hover:text-[#ffb0ca] transition-colors">
                      {script.title}
                    </h3>
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuOpenId(menuOpenId === script.id ? null : script.id);
                        }}
                        className="text-[#e2bdc7]/60 hover:text-white p-1 rounded-full transition-colors"
                      >
                        <MoreVertical size={18} />
                      </button>

                      {/* Dropdown Menu */}
                      {menuOpenId === script.id && (
                        <div 
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-6 w-36 bg-[#1F1F29] border border-white/10 rounded-xl shadow-2xl py-1 z-30 text-xs"
                        >
                          <button
                            onClick={() => {
                              onSelectScript(script);
                              setMenuOpenId(null);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-[#ff479b]/15 flex items-center gap-2 text-[#e4e1e7]"
                          >
                            <Eye size={14} />
                            <span>Abrir guion</span>
                          </button>
                          <button
                            onClick={() => {
                              onDuplicateScript(script);
                              setMenuOpenId(null);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-[#ff479b]/15 flex items-center gap-2 text-[#e4e1e7]"
                          >
                            <Copy size={14} />
                            <span>Duplicar</span>
                          </button>
                          <button
                            onClick={() => {
                              onDeleteScript(script.id);
                              setMenuOpenId(null);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-[#ff4b4b]/15 flex items-center gap-2 text-[#ff4b4b]"
                          >
                            <Trash2 size={14} />
                            <span>Eliminar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-[#e2bdc7]/80 line-clamp-2 mb-3">
                    {script.summary}
                  </p>
                </div>

                {/* Footer status and time */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  {script.status === 'aprobado' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#00a754]/20 text-[#00e475] border border-[#00e475]/30">
                      <CheckCircle2 size={12} className="mr-1" />
                      Aprobado
                    </span>
                  )}
                  {script.status === 'revision' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#353439] text-[#e2bdc7] border border-white/10">
                      <Clock size={12} className="mr-1" />
                      En revisión
                    </span>
                  )}
                  {script.status === 'borrador' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#353439] text-[#e2bdc7] border border-white/10">
                      <FileEdit size={12} className="mr-1" />
                      Borrador
                    </span>
                  )}

                  <span className="text-[#e2bdc7]/60 text-[11px]">
                    {script.updatedAt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-[#15151D] rounded-3xl border border-white/10 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#ff479b]/15 flex items-center justify-center text-[#ff479b]">
            <Sparkles size={32} />
          </div>
          <h3 className="text-lg font-bold text-white">No se encontraron guiones</h3>
          <p className="text-xs text-[#e2bdc7] max-w-sm">
            {searchQuery
              ? `No hay guiones que coincidan con "${searchQuery}".`
              : 'Aún no tienes guiones en esta sección. Genera uno nuevo con el asistente de IA.'}
          </p>
          <button
            onClick={onOpenGenerator}
            className="px-6 py-2.5 bg-[#ff479b] text-white rounded-full text-sm font-semibold flex items-center gap-2 shadow-[0_4px_14px_rgba(255,71,155,0.4)]"
          >
            <Plus size={16} />
            <span>Crear mi primer guion</span>
          </button>
        </div>
      )}

      {/* Floating Sticky Action Button: + Nuevo Guion (as in screenshot) */}
      <div className="fixed bottom-20 right-4 sm:right-8 z-30">
        <button
          onClick={onOpenGenerator}
          className="bg-[#ff479b] hover:bg-[#ff479b]/90 text-white px-5 py-3 rounded-full flex items-center gap-2 font-semibold text-sm sm:text-base soft-shadow hover:scale-105 active:scale-95 transition-all shadow-[0_8px_25px_rgba(255,71,155,0.45)]"
        >
          <Plus size={20} />
          <span>Nuevo guion</span>
        </button>
      </div>
    </main>
  );
};
