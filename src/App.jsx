import { useEffect, useState } from "react";
import Welcome from "./components/Welcome";
import Story from "./components/Story";
import Moments from "./components/Moments";
import Surprise from "./components/Surprise";
import Final from "./components/Final";
import AmbientLayer from "./components/AmbientLayer";
import { soundEngine } from "./utils/soundEngine";
import "./styles/global.css";

function App() {
  const [screen, setScreen] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [musicState, setMusicState] = useState(() => soundEngine.getState());
  const [userMuted, setUserMuted] = useState(false);

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setMusicState);
    return () => {
      unsubscribe();
      soundEngine.stopMusic();
    };
  }, []);

  const goToScreen = (nextScreen) => {
    soundEngine.playPaperFlip();
    setScreen(nextScreen);
    setMaxReached((prev) => Math.max(prev, nextScreen));
  };

  const handleToggleMusic = async () => {
    const playing = await soundEngine.toggleMusic();
    setUserMuted(!playing);
  };

  const handleEnvelopeOpen = () => {
    soundEngine.playPaperFlip();
    if (!userMuted && !soundEngine.isMusicPlaying) {
      soundEngine.startMusic();
    }
  };

  return (
    <div className="app-shell">
      <AmbientLayer
        screen={screen}
        maxReached={maxReached}
        onSelectScreen={goToScreen}
        musicState={musicState}
        onToggleMusic={handleToggleMusic}
      />

      {screen === 0 && (
        <Welcome
          onOpenEnvelope={handleEnvelopeOpen}
          onContinue={() => goToScreen(1)}
        />
      )}

      {screen === 1 && <Story onContinue={() => goToScreen(2)} />}

      {screen === 2 && <Moments onContinue={() => goToScreen(3)} />}

      {screen === 3 && <Surprise onContinue={() => goToScreen(4)} />}

      {screen === 4 && (
        <Final
          onReplay={() => goToScreen(0)}
          onCelebrate={() => soundEngine.playCelebration()}
        />
      )}
    </div>
  );
}

export default App;
