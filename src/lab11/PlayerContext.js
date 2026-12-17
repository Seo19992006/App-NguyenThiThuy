import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { SONGS } from './data/songs';

const Ctx = createContext(null);
export const usePlayer = () => useContext(Ctx);

// Giữ trạng thái phát nhạc dùng chung cho HomeScreen (mini player) và PlayerScreen (SDK 58 expo-audio)
export function PlayerProvider({ children }) {
  const player = useAudioPlayer(null, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);

  const indexRef = useRef(0);
  const shuffleRef = useRef(false);
  const repeatRef = useRef(false);
  const loadedOnceRef = useRef(false);
  const finishHandledRef = useRef(false);

  const [index, setIndex] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch(() => {});
  }, []);

  const pickNext = useCallback(() => {
    const n = SONGS.length;
    if (shuffleRef.current && n > 1) {
      let r;
      do {
        r = Math.floor(Math.random() * n);
      } while (r === indexRef.current);
      return r;
    }
    return (indexRef.current + 1) % n;
  }, []);

  const play = useCallback(
    (i) => {
      try {
        indexRef.current = i;
        setIndex(i);
        loadedOnceRef.current = true;
        finishHandledRef.current = false;
        player.replace(SONGS[i].url);
        player.play();
      } catch (e) {
        console.log('Audio error:', e.message);
      }
    },
    [player]
  );

  const next = useCallback(() => play(pickNext()), [play, pickNext]);
  const prev = useCallback(() => play((indexRef.current - 1 + SONGS.length) % SONGS.length), [play]);

  const togglePlay = useCallback(() => {
    if (!loadedOnceRef.current) return play(indexRef.current);
    if (status.playing) player.pause();
    else player.play();
  }, [play, player, status.playing]);

  const seek = useCallback(
    (seconds) => {
      if (!loadedOnceRef.current) return;
      player.seekTo(seconds).catch(() => {});
    },
    [player]
  );

  const toggleShuffle = () => {
    shuffleRef.current = !shuffleRef.current;
    setShuffle(shuffleRef.current);
  };

  const toggleRepeat = () => {
    repeatRef.current = !repeatRef.current;
    setRepeat(repeatRef.current);
  };

  useEffect(() => {
    if (!status.didJustFinish) {
      finishHandledRef.current = false;
      return;
    }
    if (finishHandledRef.current || !loadedOnceRef.current) return;
    finishHandledRef.current = true;
    if (repeatRef.current) {
      player
        .seekTo(0)
        .then(() => player.play())
        .catch(() => {});
    } else {
      play(pickNext());
    }
  }, [status.didJustFinish, player, play, pickNext]);

  return (
    <Ctx.Provider
      value={{
        song: SONGS[index],
        index,
        isPlaying: !!status.playing,
        isBuffering: !!status.isBuffering,
        position: status.currentTime || 0,
        duration: status.duration || 0,
        shuffle,
        repeat,
        play,
        next,
        prev,
        togglePlay,
        seek,
        toggleShuffle,
        toggleRepeat,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const fmt = (seconds) => {
  const s = Math.floor(seconds || 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
