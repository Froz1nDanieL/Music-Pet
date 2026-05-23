import type { PetAnimationId } from "@shared/pet";

interface PetSurfaceProps {
  animationId: PetAnimationId;
  title: string;
  connected: boolean;
  onDoubleClick: () => void;
  onWheelVolume: (delta: number) => void;
}

export function PetSurface(props: PetSurfaceProps) {
  return (
    <div className="pet-stage">
      <div className="pet-glow" />
      <div className="pet-label no-drag">{props.connected ? props.title : "等待播放器"}</div>
      <div
        className="pet-hitbox"
        onDoubleClick={props.onDoubleClick}
        onWheel={(event) => {
          event.preventDefault();
          props.onWheelVolume(event.deltaY > 0 ? -1 : 1);
        }}
      >
        <div className={`pet-sprite pet-${props.animationId}`} aria-label="music pixel pet" />
      </div>
    </div>
  );
}
