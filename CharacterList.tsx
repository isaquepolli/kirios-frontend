import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, MessageSquare, Edit3, Trash2, User } from 'lucide-react';
import { api } from './config';

interface Character {
  id: string;
  name: string;
  age?: number;
  appearance?: string;
  personality?: string;
  avatarUrl?: string;
  _count?: { conversations: number; memories: number };
}

export default function CharacterList() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      const res = await fetch(api('/api/characters'));
      const data = await res.json();
      setCharacters(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deleteCharacter = async (id: string) => {
    if (!confirm('Excluir este personagem permanentemente?')) return;
    await fetch(`/api/characters/${id}`, { method: 'DELETE' });
    fetchCharacters();
  };

  if (loading) return <div className="text-center py-20 text-slate-400">Carregando personagens...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">Seus Personagens</h2>
          <p className="text-slate-400 mt-1">Crie e converse com personagens únicos</p>
        </div>
        <Link
          to="/create"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-xl font-medium transition"
        >
          <Plus size={20} /> Criar Novo
        </Link>
      </div>

      {characters.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-700 rounded-2xl">
          <User className="w-16 h-16 mx-auto text-slate-600 mb-4" />
          <p className="text-xl text-slate-400">Nenhum personagem ainda</p>
          <p className="text-slate-500 mt-2">Comece criando o seu primeiro personagem</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {characters.map((char) => (
            <div key={char.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition group">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {char.avatarUrl ? (
                    <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-8 h-8 text-slate-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg truncate">{char.name}</h3>
                  <p className="text-sm text-slate-400">{char.age ? `${char.age} anos` : 'Idade não definida'}</p>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{char.personality || 'Sem descrição'}</p>
                  <div className="flex gap-2 mt-2 text-[10px] text-slate-400">
                    <span>S:{char.seducao ?? 10}</span>
                    <span>A:{char.afeto ?? 10}</span>
                    <span>R:{char.relevancia ?? 10}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-5">
                <button
                  onClick={() => navigate(`/chat/${char.id}`)}
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg text-sm font-medium transition"
                >
                  <MessageSquare size={16} /> Conversar
                </button>
                <button
                  onClick={() => navigate(`/edit/${char.id}`)}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => deleteCharacter(char.id)}
                  className="p-2.5 bg-slate-800 hover:bg-red-900/50 rounded-lg transition text-red-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
