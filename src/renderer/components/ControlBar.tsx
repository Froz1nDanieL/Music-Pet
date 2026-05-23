interface ControlBarProps {
  visible: boolean;
  canGoPrevious: boolean;
  canPlayPause: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  onOpenSettings: () => void;
}

export function ControlBar(props: ControlBarProps) {
  return (
    <div className={`control-bar no-drag ${props.visible ? "is-visible" : ""}`}>
      <button className="control-button no-drag" onClick={props.onPrevious}>
        上一首
      </button>
      <button className="control-button primary no-drag" onClick={props.onPlayPause}>
        播放/暂停
      </button>
      <button className="control-button no-drag" onClick={props.onNext}>
        下一首
      </button>
      <button className="control-button no-drag" onClick={props.onOpenSettings}>
        设置
      </button>
    </div>
  );
}
