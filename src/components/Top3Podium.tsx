import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Tooltip } from 'antd';
import {
  Award,
  Crown,
  GraduationCap,
  Maximize2,
  Medal,
  Play,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { ContestVideo, VideoRank } from '../data/contestData';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../utils/youtube';

interface Top3PodiumProps {
  videos: ContestVideo[];
  playingVideoId: string | null;
  onPlay: (id: string) => void;
  onExpand: (video: ContestVideo) => void;
}

type TopRank = Exclude<VideoRank, 'participant'>;

const PODIUM_THEME: Record<
  TopRank,
  {
    label: string;
    numeral: string;
    frameColor: string;
    glowClass: string;
    badgeBg: string;
    badgeText: string;
    pedestalTop: string;
    pedestalBody: string;
    plaqueBg: string;
    plaqueText: string;
    isCenter: boolean;
    icon: React.ReactNode;
  }
> = {
  top1: {
    label: 'TOP 1',
    numeral: '1',
    frameColor: '#e1b441',
    glowClass: 'podium-glow-top1',
    badgeBg: '#e1b441',
    badgeText: '#0f172a',
    pedestalTop: '#ffffff',
    pedestalBody: '#e1b441',
    plaqueBg: '#28509e',
    plaqueText: '#e1b441',
    isCenter: true,
    icon: <Crown size={18} strokeWidth={2.5} />,
  },
  top2: {
    label: 'TOP 2',
    numeral: '2',
    frameColor: '#28509e',
    glowClass: 'podium-glow-top2',
    badgeBg: '#28509e',
    badgeText: '#ffffff',
    pedestalTop: '#ffffff',
    pedestalBody: '#28509e',
    plaqueBg: '#ffffff',
    plaqueText: '#28509e',
    isCenter: false,
    icon: <Medal size={17} strokeWidth={2.5} />,
  },
  top3: {
    label: 'TOP 3',
    numeral: '3',
    frameColor: '#981f46',
    glowClass: 'podium-glow-top3',
    badgeBg: '#981f46',
    badgeText: '#ffffff',
    pedestalTop: '#e1b441',
    pedestalBody: '#981f46',
    plaqueBg: '#e1b441',
    plaqueText: '#981f46',
    isCenter: false,
    icon: <Award size={17} strokeWidth={2.5} />,
  },
};

const PodiumCrest: React.FC<{ rank: TopRank }> = ({ rank }) => {
  const cfg = PODIUM_THEME[rank];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        backgroundColor: cfg.badgeBg,
        color: cfg.badgeText,
        border: '2.5px solid #0f172a',
        boxShadow: '0 3px 0 #0f172a',
        borderRadius: 999,
        padding: cfg.isCenter ? '4px 16px' : '3px 13px',
        marginBottom: -12,
        position: 'relative',
        zIndex: 4,
        fontFamily: "'Baloo 2', sans-serif",
        fontWeight: 800,
        fontSize: cfg.isCenter ? 15 : 13.5,
        letterSpacing: 0.8,
      }}
    >
      {cfg.icon}
      <span>{cfg.label}</span>
      {cfg.isCenter && <Sparkles size={15} strokeWidth={2.5} />}
    </div>
  );
};

const PodiumPedestal: React.FC<{ rank: TopRank }> = ({ rank }) => {
  const cfg = PODIUM_THEME[rank];
  return (
    <div style={{ width: '90%', margin: '-2px auto 0', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          height: 6,
          backgroundColor: cfg.pedestalTop,
          borderRadius: '50% 50% 0 0',
          border: '2px solid #0f172a',
          borderBottom: 'none',
        }}
      />
      <div
        style={{
          height: cfg.isCenter ? 18 : 13,
          backgroundColor: cfg.pedestalBody,
          borderLeft: '2px solid #0f172a',
          borderRight: '2px solid #0f172a',
          borderBottom: '2.5px solid #0f172a',
          borderRadius: '0 0 14px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
        }}
      >
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#ffffff' }} />
        <span
          style={{
            backgroundColor: cfg.plaqueBg,
            color: cfg.plaqueText,
            border: '1.5px solid #0f172a',
            borderRadius: 999,
            padding: '0 9px',
            fontFamily: "'Baloo 2', sans-serif",
            fontWeight: 900,
            fontSize: 10.5,
            lineHeight: '14px',
          }}
        >
          #{cfg.numeral}
        </span>
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#ffffff' }} />
      </div>
    </div>
  );
};

export const Top3Podium: React.FC<Top3PodiumProps> = ({
  videos,
  playingVideoId,
  onPlay,
  onExpand,
}) => {
  const { t } = useTranslation();

  const orderMap: Record<TopRank, number> = { top2: 1, top1: 2, top3: 3 };
  const sorted = [...videos].sort(
    (a, b) => orderMap[a.rank as TopRank] - orderMap[b.rank as TopRank]
  );

  return (
    <div style={{ position: 'relative', paddingTop: 6 }}>
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 18,
          alignItems: 'end',
        }}
      >
        {sorted.map((video) => {
          const rank = video.rank as TopRank;
          const cfg = PODIUM_THEME[rank];
          const videoId = extractYouTubeId(video.youtubeUrl);
          const isPlaying = playingVideoId === video.id;
          const classLabel = video.className || 'LHU';

          return (
            <div
              key={video.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: cfg.isCenter ? 'translateY(-6px) scale(1.02)' : undefined,
              }}
            >
              <PodiumCrest rank={rank} />

              {/* Khung Video màu thương hiệu */}
              <div
                className={cfg.glowClass}
                style={{
                  width: '100%',
                  backgroundColor: cfg.frameColor,
                  border: '2.5px solid #0f172a',
                  borderRadius: 15,
                  padding: cfg.isCenter ? 7 : 6,
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    borderRadius: 9,
                    overflow: 'hidden',
                    border: '2px solid #0f172a',
                    backgroundColor: '#0f172a',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', paddingTop: '48%' }}>
                    {videoId ? (
                      isPlaying ? (
                        <iframe
                          title={video.title}
                          src={getYouTubeEmbedUrl(videoId, true)}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            border: 0,
                          }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => onPlay(video.id)}
                          aria-label={`${t('play')} ${video.title}`}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            padding: 0,
                            border: 0,
                            cursor: 'pointer',
                            backgroundColor: '#0f172a',
                          }}
                        >
                          <img
                            src={getYouTubeThumbnailUrl(videoId)}
                            alt={video.title}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: 'rgba(15, 23, 42, 0.18)',
                            }}
                          >
                            <span
                              style={{
                                width: cfg.isCenter ? 48 : 42,
                                height: cfg.isCenter ? 48 : 42,
                                borderRadius: '50%',
                                backgroundColor: '#ffffff',
                                border: '2.5px solid #28509e',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 0 14px rgba(255,255,255,0.85)',
                              }}
                            >
                              <Play
                                size={cfg.isCenter ? 22 : 19}
                                fill="#28509e"
                                color="#28509e"
                                style={{ marginLeft: 2 }}
                              />
                            </span>
                          </span>
                        </button>
                      )
                    ) : (
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ffffff',
                          fontSize: 12,
                        }}
                      >
                        {t('invalidYoutube')}
                      </div>
                    )}
                  </div>

                  {/* Thanh tiêu đề xanh đậm + Cúp vàng + Tên video & Lớp */}
                  <div
                    style={{
                      backgroundColor: '#163670',
                      padding: '6px 9px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Trophy size={18} color="#e1b441" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: cfg.isCenter ? 13.5 : 13,
                          lineHeight: 1.22,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={video.title}
                      >
                        {video.title}
                      </div>
                      <div
                        style={{
                          color: '#e1b441',
                          fontWeight: 700,
                          fontSize: 11,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <GraduationCap size={12} />
                        <span>{classLabel}</span>
                      </div>
                    </div>
                    <Tooltip title={t('expand')}>
                      <Button
                        type="text"
                        size="small"
                        icon={<Maximize2 size={15} color="#ffffff" />}
                        onClick={() => onExpand(video)}
                        style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center' }}
                      />
                    </Tooltip>
                  </div>
                </div>
              </div>

              <PodiumPedestal rank={rank} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
