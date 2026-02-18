import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../stores/useGameStore';

export function Home() {
  const navigate = useNavigate();
  const setMode = useGameStore((s) => s.setMode);

  const handleLocal = () => {
    setMode('local');
    navigate('/local');
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 gap-8">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-2"
      >
        <h1 className="text-5xl font-extrabold">
          <span className="text-cyan">AL</span>
          <span className="text-purple">GAME</span>
        </h1>
        <p className="text-white/60 text-lg">술자리 미니게임</p>
      </motion.div>

      <div className="w-full max-w-sm space-y-4">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button size="lg" fullWidth onClick={handleLocal}>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl">📱</span>
              <div className="text-left">
                <div className="text-lg font-bold">한 폰으로 놀기</div>
                <div className="text-sm text-white/60">폰 하나로 돌려가며 플레이</div>
              </div>
            </div>
          </Button>
        </motion.div>

        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button size="lg" fullWidth variant="secondary" disabled>
            <div className="flex items-center justify-center gap-3 opacity-50">
              <span className="text-3xl">📡</span>
              <div className="text-left">
                <div className="text-lg font-bold">각자 폰으로 놀기</div>
                <div className="text-sm text-white/60">개발중...</div>
              </div>
            </div>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
