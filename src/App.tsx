import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { GameSelect } from './pages/GameSelect';
import { GamePlay } from './pages/GamePlay';
import { Result } from './pages/Result';
import { LocalLobby } from './modes/local/LocalLobby';
import { Header } from './components/layout/Header';
import { useEffect } from 'react';
import { requestWakeLock } from './utils/feedback';

function App() {
  useEffect(() => {
    requestWakeLock();
  }, []);

  return (
    <div className="h-full bg-navy flex flex-col">
      <Header />
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/local" element={<LocalLobby />} />
          <Route path="/local/select" element={<GameSelect />} />
          <Route path="/local/play/:gameId" element={<GamePlay />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
