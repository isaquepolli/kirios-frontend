export default function SettingsView() {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-2">Configurações</h2>
      <p className="text-slate-400 mb-8">Configurações do Kírios</p>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <h3 className="font-semibold mb-2">API da xAI (Grok)</h3>
          <p className="text-sm text-slate-400 mb-3">
            A chave da API deve ser configurada no arquivo <code className="bg-slate-800 px-2 py-0.5 rounded">.env</code> do backend.
            Ela nunca é exposta no navegador.
          </p>
          <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm font-mono text-slate-300">
            XAI_API_KEY=sua_chave_aqui
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Sobre o Kírios</h3>
          <p className="text-sm text-slate-400">
            Aplicativo de criação e interação com personagens de inteligência artificial.
            Versão 1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
