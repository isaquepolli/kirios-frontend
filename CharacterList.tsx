import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, User, Search } from 'lucide-react';
import { api } from './config';

interface Character {
  id: string;
  name: string;
  age?: number;
  personality?: string;
  avatarUrl?: string;
  seducao?: number;
  afeto?: number;
  relevancia?: number;
}

export default function CharacterList() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      const res = await fetch(api('/api/characters'));
      const data = await res.json();
      setCharacters(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = characters.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="sticky top-0 z-50 bg-black px-4 pt-3 pb-2">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar personagens..."
              className="w-full bg-zinc-900 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none"
            />
          </div>
        </div>
        <div className="flex gap-4 mt-3 text-sm overflow-x-auto pb-1">
          <span className="text-white font-semibold border-b-2 border-white pb-1">Explorar</span>
          <span className="text-zinc-500">Premium</span>
          <span className="text-zinc-500">Hoje</span>
          <span className="text-zinc-500">Em alta</span>
        </div>
      </div>

      <div className="px-3">
        {loading ? (
          <div className="text-center py-20 text-zinc-500">Carregando...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <User className="w-16 h-16 mx-auto text-zinc-700 mb-3" />
            <p className="text-zinc-400">Nenhum personagem</p>
            <Link to="/create" className="text-yellow-400 text-sm mt-2 inline-block">Criar agora</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((char) => (
              <div
                key={char.id}
                onClick={() => navigate(`/chat/${char.id}`)}
                className="bg-zinc-950 rounded-xl overflow-hidden"
              >
                <div className="aspect-[3/4] bg-zinc-900">
                  {char.avatarUrl ? (
                    <img src={char.avatarUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-10 h-10 text-zinc-600" />
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <h3 className="font-semibold text-[15px] truncate">{char.name}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">
                    {char.personality || 'Toque para conversar'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-zinc-900 flex items-center justify-around py-2">
        <Link to="/create" className="w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center -mt-6">
          <Plus size={28} className="text-black" />
        </Link>
      </div>
    </div>
  );
}