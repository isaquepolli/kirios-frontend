import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Sparkles } from 'lucide-react';

export default function CharacterForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '', age: '', gender: '', appearance: '', personality: '',
    qualities: '', defects: '', likes: '', dislikes: '', backstory: '',
    occupation: '', relationship: '', knowledge: '', introMessage: '', instructions: '', avatarUrl: ''
  });
  const [generating, setGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  useEffect(() => {
    if (isEdit) loadCharacter();
  }, [id]);

  const loadCharacter = async () => {
    const res = await fetch(`/api/characters/${id}`);
    const data = await res.json();
    setForm({
      name: data.name || '',
      age: data.age?.toString() || '',
      gender: data.gender || '',
      appearance: data.appearance || '',
      personality: data.personality || '',
      qualities: data.qualities || '',
      defects: data.defects || '',
      likes: data.likes || '',
      dislikes: data.dislikes || '',
      backstory: data.backstory || '',
      occupation: data.occupation || '',
      relationship: data.relationship || '',
      knowledge: data.knowledge || '',
      introMessage: data.introMessage || '',
      instructions: data.instructions || '',
      avatarUrl: data.avatarUrl || ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEdit ? 'PUT' : 'POST';
    const url = isEdit ? `/api/characters/${id}` : '/api/characters';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if (res.ok) navigate('/');
  };

  const generateWithAI = async () => {
    if (!aiPrompt.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch('/api/characters/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: aiPrompt })
      });
      const data = await res.json();
      // Em uma versão completa, a IA preencheria o form aqui
      alert('Geração de personagem via IA será aprimorada na próxima versão. Por enquanto, preencha manualmente ou use a descrição como base.');
    } finally {
      setGenerating(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Nome', type: 'text', required: true },
    { name: 'age', label: 'Idade', type: 'number' },
    { name: 'gender', label: 'Gênero', type: 'select', options: ['', 'Masculino', 'Feminino', 'Não-binário', 'Outro'] },
    { name: 'occupation', label: 'Ocupação', type: 'text' },
    { name: 'appearance', label: 'Aparência Física', type: 'textarea' },
    { name: 'personality', label: 'Personalidade e Temperamento', type: 'textarea' },
    { name: 'qualities', label: 'Qualidades', type: 'textarea' },
    { name: 'defects', label: 'Defeitos', type: 'textarea' },
    { name: 'likes', label: 'Gostos e Preferências', type: 'textarea' },
    { name: 'dislikes', label: 'Desgostos', type: 'textarea' },
    { name: 'backstory', label: 'História e Passado', type: 'textarea' },
    { name: 'relationship', label: 'Relação com o Usuário', type: 'textarea' },
    { name: 'knowledge', label: 'Conhecimentos e Habilidades', type: 'textarea' },
    { name: 'introMessage', label: 'Mensagem Inicial', type: 'textarea' },
    { name: 'instructions', label: 'Instruções Adicionais de Interpretação', type: 'textarea' },
    { name: 'avatarUrl', label: 'URL do Avatar (opcional)', type: 'text' },
    { name: 'seducao', label: 'Sedução inicial (1-20)', type: 'number' },
    { name: 'afeto', label: 'Afeto inicial (1-20)', type: 'number' },
    { name: 'relevancia', label: 'Relevância inicial (1-20)', type: 'number' }
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6">
        <ArrowLeft size={18} /> Voltar
      </button>

      <h2 className="text-3xl font-bold mb-2">{isEdit ? 'Editar Personagem' : 'Criar Novo Personagem'}</h2>
      <p className="text-slate-400 mb-8">Preencha a ficha completa ou peça à IA para gerar a partir de uma descrição.</p>

      {/* Geração por IA */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-indigo-400" size={20} />
          <h3 className="font-semibold">Gerar com IA</h3>
        </div>
        <textarea
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          placeholder="Ex: Uma elfa arqueira de 120 anos, reservada, com cicatrizes de batalha e um passado trágico..."
          className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500 min-h-[80px]"
        />
        <button
          onClick={generateWithAI}
          disabled={generating}
          className="mt-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-4 py-2 rounded-lg text-sm font-medium"
        >
          {generating ? 'Gerando...' : 'Gerar Personagem'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={(form as any)[field.name]}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500 min-h-[90px]"
              />
            ) : field.type === 'select' ? (
              <select
                name={field.name}
                value={(form as any)[field.name]}
                onChange={handleChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500"
              >
                {field.options?.map(opt => <option key={opt} value={opt}>{opt || 'Selecione...'}</option>)}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={(form as any)[field.name]}
                onChange={handleChange}
                required={field.required}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            )}
          </div>
        ))}

        <button type="submit" className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 py-3.5 rounded-xl font-medium text-lg transition">
          <Save size={20} /> {isEdit ? 'Salvar Alterações' : 'Criar Personagem'}
        </button>
      </form>
    </div>
  );
}
