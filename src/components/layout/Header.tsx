import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <div className="flex items-center px-4 pt-3 pb-1">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate(-1)}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-white/60 active:bg-white/20"
      >
        ←
      </motion.button>
    </div>
  );
}
