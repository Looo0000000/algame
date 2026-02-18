import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { GameComponentProps } from '../../types/game';
import type { LiarVoteState, LiarVoteAction } from './logic';
import { CATEGORIES, type Category } from './words';
import { Button } from '../../components/ui/Button';
import { VIBRATION } from '../../utils/feedback';

export default function LiarVote({
  state,
  dispatch,
  players,
  onGameEnd,
}: GameComponentProps<LiarVoteState, LiarVoteAction>) {
  const [showWord, setShowWord] = useState(false);
  const [discussionTime, setDiscussionTime] = useState(state.settings?.discussionTime || 60);
  const [currentVoterIndex, setCurrentVoterIndex] = useState(0);
  const [showVoteTransition, setShowVoteTransition] = useState(false);
  const [selectedTime, setSelectedTime] = useState(60);
  const [selectedCategory, setSelectedCategory] = useState<Category | '전체'>('전체');

  // Sync discussion time when entering discussion phase
  useEffect(() => {
    if (state.phase === 'discussion') {
      setDiscussionTime(state.discussionTimeLeft);
    }
  }, [state.phase, state.discussionTimeLeft]);

  // Discussion timer
  useEffect(() => {
    if (state.phase === 'discussion' && discussionTime > 0) {
      const timer = setTimeout(() => setDiscussionTime(d => d - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (state.phase === 'discussion' && discussionTime <= 0) {
      dispatch({ type: 'END_DISCUSSION' });
    }
  }, [state.phase, discussionTime, dispatch]);

  // Handle result
  useEffect(() => {
    if (state.phase === 'result') {
      const liar = players[state.liarIndex];
      const voteCounts: Record<string, number> = {};
      Object.values(state.votes).forEach(id => {
        voteCounts[id] = (voteCounts[id] || 0) + 1;
      });
      let maxVotes = 0;
      let mostVotedId = '';
      for (const [id, count] of Object.entries(voteCounts)) {
        if (count > maxVotes) { maxVotes = count; mostVotedId = id; }
      }
      const liarCaught = mostVotedId === liar.id;

      setTimeout(() => {
        onGameEnd({
          losers: liarCaught ? [liar] : players.filter(p => p.id !== liar.id),
          winners: liarCaught ? players.filter(p => p.id !== liar.id) : [liar],
          message: liarCaught ? '라이어 적발! 🕵️' : '라이어 승리! 🎭',
          punishment: liarCaught ? '2잔 마셔! 🍺🍺' : '전원 1잔씩! 🍺',
        });
      }, 500);
    }
  }, [state.phase, state.votes, state.liarIndex, players, onGameEnd]);

  const handleCheckRole = () => {
    setShowWord(false);
    VIBRATION.tap();
    dispatch({ type: 'CHECKED_ROLE' });
  };

  const handleVote = (suspectId: string) => {
    const voter = players[currentVoterIndex];
    VIBRATION.tap();
    dispatch({ type: 'VOTE', voterId: voter.id, suspectId });

    if (currentVoterIndex + 1 < players.length) {
      setShowVoteTransition(true);
      setCurrentVoterIndex(i => i + 1);
    }
  };

  // Settings phase
  if (state.phase === 'settings') {
    return (
      <div className="h-full flex flex-col p-6 gap-5 overflow-y-auto">
        <p className="text-2xl font-bold text-center">게임 설정</p>

        {/* Discussion time - stepper */}
        <div className="w-full max-w-sm mx-auto space-y-2">
          <p className="text-lg font-semibold text-white/80">토론 시간</p>
          <div className="flex items-center justify-center gap-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedTime(t => Math.max(10, t - 10))}
              className="w-14 h-14 rounded-full bg-surface text-2xl font-bold flex items-center justify-center active:bg-white/20"
            >
              -
            </motion.button>
            <div className="w-24 text-center">
              <span className="text-4xl font-extrabold text-cyan">{selectedTime}</span>
              <span className="text-lg text-white/60 ml-1">초</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedTime(t => Math.min(300, t + 10))}
              className="w-14 h-14 rounded-full bg-surface text-2xl font-bold flex items-center justify-center active:bg-white/20"
            >
              +
            </motion.button>
          </div>
          <div className="flex justify-center gap-2">
            {[30, 60, 120, 180].map((t) => (
              <motion.button
                key={t}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTime(t)}
                className={`px-3 py-1 rounded-lg text-sm font-bold transition-colors ${
                  selectedTime === t ? 'bg-purple text-white' : 'bg-surface text-white/40'
                }`}
              >
                {t >= 60 ? `${t / 60}분` : `${t}초`}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Category selection */}
        <div className="w-full max-w-sm mx-auto space-y-2 flex-1 min-h-0">
          <p className="text-lg font-semibold text-white/80">주제 선택</p>
          <div className="grid grid-cols-4 gap-2 overflow-y-auto max-h-[40vh]">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory('전체')}
              className={`py-2.5 rounded-xl font-bold text-sm transition-colors ${
                selectedCategory === '전체'
                  ? 'bg-cyan text-navy'
                  : 'bg-surface text-white/60'
              }`}
            >
              전체
            </motion.button>
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2.5 rounded-xl font-bold text-sm transition-colors ${
                  selectedCategory === cat
                    ? 'bg-cyan text-navy'
                    : 'bg-surface text-white/60'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <Button
            size="lg"
            fullWidth
            onClick={() => {
              VIBRATION.tap();
              dispatch({
                type: 'CONFIRM_SETTINGS',
                settings: { discussionTime: selectedTime, category: selectedCategory },
              });
            }}
          >
            게임 시작!
          </Button>
        </div>
      </div>
    );
  }

  // Role check phase
  if (state.phase === 'role-check' && state.currentCheckIndex < players.length) {
    const player = players[state.currentCheckIndex];
    const isLiar = state.currentCheckIndex === state.liarIndex;

    return (
      <div className="h-full flex flex-col items-center justify-center p-8 gap-6">
        <p className="text-2xl font-bold">{player.emoji} {player.name}</p>

        {!showWord ? (
          <Button size="lg" onClick={() => setShowWord(true)}>
            내 단어 확인하기 👀
          </Button>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-4"
          >
            <div className="bg-surface rounded-2xl p-6">
              <p className="text-sm text-white/60 mb-2">카테고리: {state.wordPair.category}</p>
              {isLiar ? (
                <div>
                  <p className="text-3xl font-extrabold text-pink">🎭 라이어!</p>
                  <p className="text-sm text-white/60 mt-2">주제를 모르지만 아는 척 하세요</p>
                </div>
              ) : (
                <p className="text-3xl font-extrabold text-cyan">{state.wordPair.word}</p>
              )}
            </div>
            <Button size="lg" fullWidth onClick={handleCheckRole}>
              확인 완료 ✓
            </Button>
          </motion.div>
        )}

        <p className="text-sm text-white/40">
          {state.currentCheckIndex + 1} / {players.length} 확인 중
        </p>
      </div>
    );
  }

  // Discussion phase
  if (state.phase === 'discussion') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 gap-6">
        <p className="text-lg text-white/60">카테고리: {state.wordPair.category}</p>
        <motion.div
          animate={{ scale: discussionTime <= 5 ? [1, 1.1, 1] : 1 }}
          transition={{ repeat: discussionTime <= 5 ? Infinity : 0, duration: 0.5 }}
          className={`text-7xl font-extrabold ${discussionTime <= 5 ? 'text-pink' : 'text-cyan'}`}
        >
          {discussionTime}
        </motion.div>
        <p className="text-2xl font-bold">토론 중!</p>
        <p className="text-white/60 text-center">
          돌아가며 주제어에 대해 한 마디씩 설명하세요.<br/>
          라이어를 찾아내세요!
        </p>
        <Button variant="danger" onClick={() => dispatch({ type: 'END_DISCUSSION' })}>
          토론 종료 → 투표
        </Button>
      </div>
    );
  }

  // Voting phase
  if (state.phase === 'voting') {
    if (showVoteTransition) {
      return (
        <div className="h-full flex flex-col items-center justify-center p-8 gap-6 bg-navy">
          <p className="text-xl text-white/60">폰을 넘기세요!</p>
          <p className="text-3xl font-bold">
            {players[currentVoterIndex]?.emoji} {players[currentVoterIndex]?.name}
          </p>
          <Button size="lg" onClick={() => setShowVoteTransition(false)}>
            투표하기 🗳️
          </Button>
        </div>
      );
    }

    const voter = players[currentVoterIndex];
    return (
      <div className="h-full flex flex-col p-6 gap-4">
        <p className="text-xl font-bold text-center">
          {voter.emoji} {voter.name}의 투표
        </p>
        <p className="text-white/60 text-center">라이어는 누구?</p>
        <div className="flex-1 space-y-3 overflow-y-auto">
          {players
            .filter(p => p.id !== voter.id)
            .map(suspect => (
              <motion.button
                key={suspect.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleVote(suspect.id)}
                className="w-full bg-surface rounded-2xl p-4 flex items-center gap-3 active:bg-purple/30 transition-colors"
              >
                <span className="text-3xl">{suspect.emoji}</span>
                <span className="text-lg font-semibold">{suspect.name}</span>
              </motion.button>
            ))}
        </div>
        <p className="text-sm text-white/40 text-center">
          {currentVoterIndex + 1} / {players.length} 투표 중
        </p>
      </div>
    );
  }

  return null;
}
