import { useState } from "react";
import Welcome from "./components/Welcome";
import Story from "./components/Story";
import Moments from "./components/Moments";
import Surprise from "./components/Surprise";
import Final from "./components/Final";
import AmbientLayer from "./components/AmbientLayer";
import "./styles/global.css";

function App() {
  const [screen, setScreen] = useState(0);
  const [maxReached, setMaxReached] = useState(0);

  const goToScreen = (nextScreen) => {
    setScreen(nextScreen);
    setMaxReached((prev) => Math.max(prev, nextScreen));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <AmbientLayer
        screen={screen}
        maxReached={maxReached}
        onSelectScreen={goToScreen}
      />

      {screen === 0 && <Welcome onContinue={() => goToScreen(1)} />}

      {screen === 1 && <Story onContinue={() => goToScreen(2)} />}

      {screen === 2 && <Moments onContinue={() => goToScreen(3)} />}

      {screen === 3 && <Surprise onContinue={() => goToScreen(4)} />}

      {screen === 4 && <Final onReplay={() => goToScreen(0)} />}
    </div>
  );
}

export default App;
