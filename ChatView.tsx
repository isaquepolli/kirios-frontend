import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Image as ImageIcon, User, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  role: string;
  content: string;
  characterName?: string;
  imageUrl?: string;
  createdAt: string;
}

export default function ChatView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<any>(null);
  const [conversation, setConversation] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initChat();
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initChat = async () => {
    // Buscar personagem
    const charRes = await fetch(`/api/characters/${id}`);
    const charData = await charRes.json();
    setCharacter(charData);

    // Criar ou buscar conversa
    const convRes = await fetch('/api/conversations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ characterId: id, title: `Conversa com ${charData.name}` })
    });
    const convData = await convRes.json();
    setConversation(convData);

    // Carregar mensagens se já existirem
    const fullRes = await fetch(`/api/conversations/${convData.id}`);
    const fullData = await fullRes.json();
    setMessages(fullData.messages || []);

    // Mensagem inicial se for nova
    if ((!fullData.messages || fullData.messages.length === 0) && charData.introMessage) {
      setMessages([{
        id: 'intro',
        role: 'assistant',
        content: charData.introMessage,
        characterName: charData.name,
        createdAt: new Date().toISOString()
      }]);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !conversation || loading) return;
    const userMsg = input;
    setInput('');
    setLoading(true);

    // Adicionar mensagem localmente
    const tempUser: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMsg,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempUser]);

    try {
      const res = await fetch(`/api/conversations/${conversation.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev.filter(m => m.id !== tempUser.id), data.userMessage, data.assistantMessage]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const generateSceneImage = async () => {
    if (!messages.length) return;
    setGeneratingImage(true);
    const lastAssistant = [...messages].reverse().find(m => m.role === 'assistant');
    const prompt = lastAssistant 
      ? `Cena da história: ${lastAssistant.content.slice(0, 300)}. Personagem: ${character?.name}. Estilo: ilustração detalhada, cinematográfica`
      : `Retrato de ${character?.name}: ${character?.appearance || ''}`;

    try {
      const res = await fetch('/api/images/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (data.url) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: '*[Imagem da cena gerada]*',
          imageUrl: data.url,
          characterName: character?.name,
          createdAt: new Date().toISOString()
        }]);
      }
    } catch (e) {
      alert('Erro ao gerar imagem. Verifique se a chave da API está configurada.');
    } finally {
      setGeneratingImage(false);
    }
  };

  if (!character) return <div className="text-center py-20">Carregando...</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto">
      {/* Header do chat */}
      <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-slate-800 rounded-lg">
          <ArrowLeft size={20} />
        </button>
        <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden">
          {character.avatarUrl ? (
            <img src={character.avatarUrl} className="w-full h-full object-cover" />
          ) : (
            <User className="text-slate-500" />
          )}
        </div>
        <div>
          <h2 className="font-semibold text-lg">{character.name}</h2>
          <div className="flex gap-3 text-xs text-slate-400">
            <span title="Sedução">S: {character.seducao ?? 10}/20</span>
            <span title="Afeto">A: {character.afeto ?? 10}/20</span>
            <span title="Relevância">R: {character.relevancia ?? 10}/20</span>
          </div>
        </div>
        <button
          onClick={generateSceneImage}
          disabled={generatingImage}
          className="ml-auto flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm"
        >
          {generatingImage ? <Loader2 className="animate-spin" size={16} /> : <ImageIcon size={16} />}
          Gerar Imagem
        </button>
      </div>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto py-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-slate-800'}`}>
              {msg.role === 'assistant' && msg.characterName && (
                <p className="text-xs text-indigo-300 font-medium mb-1">{msg.characterName}</p>
              )}
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
              {msg.imageUrl && (
                <div className="mt-3">
                  <img 
                    src={msg.imageUrl} 
                    alt="Imagem da cena" 
                    className="rounded-xl max-w-full max-h-96 object-contain cursor-pointer hover:opacity-90 transition"
                    onClick={() => window.open(msg.imageUrl, '_blank')}
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Clique para ampliar</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 rounded-2xl px-4 py-3">
              <Loader2 className="animate-spin text-slate-400" size={20} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="pt-4 border-t border-slate-800">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder={`Mensagem para ${character.name}...`}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 rounded-xl transition"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
