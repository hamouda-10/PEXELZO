import React, { useState } from 'react';
import { Language, ProjectItem } from '../types';
import { translations } from '../lib/translations';
import { 
  FolderKanban, 
  Search, 
  Star, 
  Trash2, 
  Download, 
  Sparkles, 
  RefreshCw, 
  ExternalLink,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';

interface ProjectsViewProps {
  lang: Language;
  projects: ProjectItem[];
  onToggleFavorite: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onRestoreProject: (id: string) => void;
  onSelectProjectForWorkspace: (url: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  lang,
  projects,
  onToggleFavorite,
  onDeleteProject,
  onRestoreProject,
  onSelectProjectForWorkspace,
}) => {
  const t = translations[lang];
  const [filter, setFilter] = useState<'all' | 'favorites' | 'trash'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((item) => {
    if (filter === 'trash') return item.isTrash;
    if (item.isTrash) return false;
    if (filter === 'favorites') return item.isFavorite;
    
    if (searchQuery) {
      return (
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.toolUsed.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-indigo-400" />
            <span>{t.projectsTitle}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">{t.projectsSubtitle}</p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 bg-[#0a0a0f] p-1.5 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg font-bold transition-all ${
              filter === 'all' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.allProjects} ({projects.filter(p => !p.isTrash).length})
          </button>

          <button
            onClick={() => setFilter('favorites')}
            className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
              filter === 'favorites' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Star className="w-3 h-3 fill-current" />
            <span>{t.favoritesOnly} ({projects.filter(p => p.isFavorite && !p.isTrash).length})</span>
          </button>

          <button
            onClick={() => setFilter('trash')}
            className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
              filter === 'trash' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Trash2 className="w-3 h-3" />
            <span>{t.trashBin} ({projects.filter(p => p.isTrash).length})</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 ltr:left-3 rtl:right-3 top-3" />
        <input
          type="text"
          placeholder={t.searchProjects}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl py-2 px-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
        />
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center space-y-2 bg-[#0a0a0f] border border-white/10 rounded-xl">
          <FolderKanban className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="text-xs font-mono font-bold text-slate-400">{t.emptyProjects}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl bg-[#0a0a0f] border border-white/10 hover:border-indigo-500/40 overflow-hidden transition-all duration-300 shadow-lg"
            >
              {/* Thumbnail Image */}
              <div className="relative h-40 overflow-hidden bg-[#050508]">
                <img
                  src={item.processedUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-2.5 right-2.5 ltr:right-2.5 rtl:left-2.5 flex items-center gap-1">
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className={`p-1.5 rounded-lg backdrop-blur-md transition-all ${
                      item.isFavorite
                        ? 'bg-amber-500/90 text-slate-950 font-bold'
                        : 'bg-[#050508]/70 text-slate-300 hover:text-amber-400 border border-white/10'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="absolute bottom-2.5 left-2.5 ltr:left-2.5 rtl:right-2.5">
                  <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                    {item.toolUsed}
                  </span>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white truncate max-w-[180px]">{item.title}</h3>
                  <span className="text-[10px] text-slate-400 font-mono">{item.createdAt}</span>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2.5">
                  <span>{item.resolution}</span>
                  <span>{item.fileSize}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => onSelectProjectForWorkspace(item.processedUrl)}
                    className="text-xs font-mono font-bold text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Studio</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {item.isTrash ? (
                      <button
                        onClick={() => onRestoreProject(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold"
                      >
                        {t.restoreItem}
                      </button>
                    ) : (
                      <button
                        onClick={() => onDeleteProject(item.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-white/10 transition-colors"
                        title="Move to Trash"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
