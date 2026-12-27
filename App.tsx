import { useState, useEffect } from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { Users, Plus, MessageSquare, BookOpen, Settings, Sparkles } from 'lucide-react';
import CharacterList from './CharacterList';
import CharacterForm from './CharacterForm';
import ChatView from './ChatView';
import StoriesView from './StoriesView';
import SettingsView from './SettingsView';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Kírios</h1>
              <p className="text-xs text-slate-400">Personagens de IA</p>
            </div>
          </div>
          <nav className="flex gap-1">
            <NavLink to="/" className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
              <Users size={18} /> Personagens
            </NavLink>
            <NavLink to="/stories" className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
              <BookOpen size={18} /> Histórias
            </NavLink>
            <NavLink to="/settings" className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
              <Settings size={18} /> Config
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<CharacterList />} />
          <Route path="/create" element={<CharacterForm />} />
          <Route path="/edit/:id" element={<CharacterForm />} />
          <Route path="/chat/:id" element={<ChatView />} />
          <Route path="/stories" element={<StoriesView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
