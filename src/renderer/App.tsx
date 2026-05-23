import { useEffect, useState } from "react";
import { ControlBar } from "./components/ControlBar";
import { NowPlayingCard } from "./components/NowPlayingCard";
import { PetSurface } from "./components/PetSurface";
import { SettingsPanel } from "./components/SettingsPanel";
import { derivePetAnimation } from "./pet/derivePetAnimation";
import { useAppStore } from "./store/useAppStore";

export default function App() {
  const [isHovered, setIsHovered] = useState(false);
  const { settings, media, isReady, isSettingsOpen, initialize, setMedia, setSettings, saveSettings, closeSettings, openSettings } =
    useAppStore();

  useEffect(() => {
    let disposeMedia = () => undefined;
    let disposeMenu = () => undefined;
    let disposeSettings = () => undefined;

    const bootstrap = async () => {
      const [loadedSettings, snapshot] = await Promise.all([
        window.musicPet.settings.get(),
        window.musicPet.media.getSnapshot()
      ]);

      initialize(loadedSettings, snapshot);
      disposeMedia = window.musicPet.media.onSnapshot(setMedia);
      disposeMenu = window.musicPet.ui.onMenuAction(() => openSettings());
      disposeSettings = window.musicPet.settings.onChange(setSettings);
    };

    void bootstrap();

    return () => {
      disposeMedia();
      disposeMenu();
      disposeSettings();
    };
  }, [initialize, openSettings, setMedia, setSettings]);

  const animation = derivePetAnimation(media, settings.musicRules);
  const controlBarVisible = settings.controlBarMode === "always" || isHovered;
  const currentTitle = media.track?.title || "Music Pixel Pet";

  return (
    <main
      className={`app-shell ${isReady ? "is-ready" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NowPlayingCard media={media} />

      <PetSurface
        animationId={animation}
        title={currentTitle}
        connected={media.connected}
        onDoubleClick={() => window.musicPet.media.playPause()}
        onWheelVolume={(delta) => window.musicPet.media.adjustVolume(delta)}
      />

      <ControlBar
        visible={controlBarVisible}
        canGoPrevious={media.canGoPrevious}
        canPlayPause={media.canPlayPause}
        canGoNext={media.canGoNext}
        onPrevious={() => window.musicPet.media.previous()}
        onPlayPause={() => window.musicPet.media.playPause()}
        onNext={() => window.musicPet.media.next()}
        onOpenSettings={openSettings}
      />

      {isSettingsOpen ? <SettingsPanel settings={settings} onClose={closeSettings} onSave={saveSettings} /> : null}
    </main>
  );
}
