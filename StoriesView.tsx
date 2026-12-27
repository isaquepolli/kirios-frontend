import { useEffect, useState } from 'react';
import { Plus, BookOpen, Trash2 } from 'lucide-react';

export default function StoriesView() {
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stories')
      .then(r => r.json())
      .then(data => setStories(data))
      .finally(() => setLoading(false));
  }, []);

  const deleteStory = async (id: string) => {
    if (!confirm('Excluir esta história?')) return;
    await fetch(`/api/stories/${id}`, { method: 'DELETE' });
    setStories(stories.filter(s => s.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">Histórias</h2>
          <p className="text-slate-400 mt-1">Crie universos e histórias com múltiplos personagens</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl font-medium">
          <Plus size={20} /> Nova História
        </button>
      </div>

      {loading ? (
        <p className="text-slate-400">Carregando...</p>
      ) : stories.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-700 rounded-2xl">
          <BookOpen className="w-16 h-16 mx-auto text-slate-600 mb-4" />
          <p className="text-xl text-slate-400">Nenhuma história criada</p>
          <p className="text-slate-500 mt-2">Crie histórias com múltiplos personagens</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {stories.map(story => (
            <div key={story.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{story.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{story.description || 'Sem descrição'}</p>
                <p className="text-xs text-slate-500 mt-2">
                  {story.characters?.length || 0} personagem(ns)
                </p>
              </div>
              <button onClick={() => deleteStory(story.id)} className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
