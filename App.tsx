import { Routes, Route } from 'react-router-dom';
import CharacterList from './CharacterList';
import CharacterForm from './CharacterForm';
import ChatView from './ChatView';
import StoriesView from './StoriesView';
import SettingsView from './SettingsView';

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Routes>
        <Route path="/" element={<CharacterList />} />
        <Route path="/create" element={<CharacterForm />} />
        <Route path="/edit/:id" element={<CharacterForm />} />
        <Route path="/chat/:id" element={<ChatView />} />
        <Route path="/stories" element={<StoriesView />} />
        <Route path="/settings" element={<SettingsView />} />
      </Routes>
    </div>
  );
}