import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import ExperienceDialog from './components/ExperienceDialog';
import { PROFILE } from './config/portfolio';
import { useScrollJourney } from './hooks/useScrollJourney';
import { assetUrl } from './utils/assets';
import { downloadProfile } from './utils/download';

export default function App() {
  const motion = useScrollJourney();
  const portrait = assetUrl(PROFILE.portraitPath);
  const [experience, setExperience] = useState(null);
  const [workIndex, setWorkIndex] = useState(0);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  function go(i) {
    setMenu(false);
    motion.goTo(i);
  }

  function download() {
    downloadProfile();
    setCopied(true);
  }

  return (
    <div ref={motion.root} className={'site ' + (!motion.play ? 'still' : '')}>
      <Header {...motion} menu={menu} setMenu={setMenu} go={go} />
      <main>
        <Hero {...motion} go={go} launch={setExperience} />
        <Journey
          {...motion}
          go={go}
          launch={setExperience}
          workIndex={workIndex}
          setWorkIndex={setWorkIndex}
          download={download}
          copied={copied}
        />
        <footer className="end">
          <span>
            Made by {PROFILE.firstName} · {PROFILE.year}
          </span>
          <button onClick={() => go(-1)}>Restart the journey ↺</button>
        </footer>
      </main>
      <ExperienceDialog
        mode={experience}
        close={() => setExperience(null)}
        launch={setExperience}
        go={go}
        download={download}
        portrait={portrait}
        initialWork={workIndex}
      />
    </div>
  );
}
