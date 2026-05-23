import type { MediaSnapshot } from "@shared/media";

function formatDuration(milliseconds: number): string {
  if (!milliseconds) {
    return "--:--";
  }

  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

interface NowPlayingCardProps {
  media: MediaSnapshot;
}

export function NowPlayingCard({ media }: NowPlayingCardProps) {
  if (!media.track) {
    return (
      <section className="status-card no-drag">
        <div className="status-tag">未连接</div>
        <strong className="status-title">当前没有可用的网易云音乐或 QQ 音乐会话</strong>
        <span className="status-subtitle">{media.errorMessage ?? "启动支持的播放器后，桌宠会自动接管状态显示。"}</span>
      </section>
    );
  }

  return (
    <section className="status-card no-drag">
      <div className="status-topline">
        <span className="status-tag">{media.activePlayer ?? "播放器"}</span>
        <span className="status-progress">
          {formatDuration(media.track.positionMs)} / {formatDuration(media.track.durationMs)}
        </span>
      </div>
      <strong className="status-title">{media.track.title || "未知歌曲"}</strong>
      <span className="status-subtitle">
        {media.track.artist || "未知歌手"}
        {media.track.album ? ` · ${media.track.album}` : ""}
      </span>
    </section>
  );
}

