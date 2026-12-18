import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Tooltip } from 'antd';
import { ExpandOutlined, PlayCircleFilled, TrophyFilled } from '@ant-design/icons';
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
    frameColor: string;
    glowClass: string;
    ribbonColor: string;
    starColor: string;
    wreathColor: string;
    pedestalTop: string;
    pedestalBody: string;
    isCenter: boolean;
  }
> = {
  top1: {
    label: 'TOP 1',
    frameColor: '#e1b441',
    glowClass: 'podium-glow-top1',
    ribbonColor: '#e1b441',
    starColor: '#e1b441',
    wreathColor: '#e1b441',
    pedestalTop: '#f5d26b',
    pedestalBody: '#e1b441',
    isCenter: true,
  },
  top2: {
    label: 'TOP 2',
    frameColor: '#94a3b8',
    glowClass: 'podium-glow-top2',
    ribbonColor: '#28509e',
    starColor: '#e2e8f0',
    wreathColor: '#cbd5e1',
    pedestalTop: '#cbd5e1',
    pedestalBody: '#64748b',
    isCenter: false,
  },
  top3: {
    label: 'TOP 3',
    frameColor: '#d97706',
    glowClass: 'podium-glow-top3',
    ribbonColor: '#981f46',
    starColor: '#fbbf24',
    wreathColor: '#f59e0b',
    pedestalTop: '#fbbf24',
    pedestalBody: '#b45309',
    isCenter: false,
  },
};

const PodiumCrest: React.FC<{ rank: TopRank }> = ({ rank }) => {
  const cfg = PODIUM_THEME[rank];
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: -10,
        position: 'relative',
        zIndex: 3,
      }}
    >
      <svg
        width={cfg.isCenter ? 176 : 150}
        height={cfg.isCenter ? 52 : 44}
        viewBox="0 0 210 68"
        fill="none"
      >
        <path
          d="M52,58 C34,52 24,36 28,18 C36,24 44,34 48,46"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="30" rx="6" ry="3.5" transform="rotate(-35 32 30)" fill={cfg.wreathColor} />
        <ellipse cx="38" cy="42" rx="6" ry="3.5" transform="rotate(-20 38 42)" fill={cfg.wreathColor} />
        <ellipse cx="29" cy="20" rx="5.5" ry="3" transform="rotate(-50 29 20)" fill={cfg.wreathColor} />

        <path
          d="M158,58 C176,52 186,36 182,18 C174,24 166,34 162,46"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="178" cy="30" rx="6" ry="3.5" transform="rotate(35 178 30)" fill={cfg.wreathColor} />
        <ellipse cx="172" cy="42" rx="6" ry="3.5" transform="rotate(20 172 42)" fill={cfg.wreathColor} />
        <ellipse cx="181" cy="20" rx="5.5" ry="3" transform="rotate(50 181 20)" fill={cfg.wreathColor} />

        <polygon
          points="105,2 111,15 125,17 115,26 117,40 105,33 93,40 95,26 85,17 99,15"
          fill={cfg.starColor}
          stroke="#0f172a"
          strokeWidth="2"
        />

        <path
          d="M44,44 Q105,26 166,44 L158,64 Q105,48 52,64 Z"
          fill={cfg.ribbonColor}
          stroke="#0f172a"
          strokeWidth="2.5"
        />
        <text
          x="105"
          y="53"
          textAnchor="middle"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.5"
          paintOrder="stroke fill"
          style={{
            fontFamily: "'Baloo 2', sans-serif",
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 1,
          }}
        >
          {cfg.label}
        </text>
      </svg>
    </div>
  );
};

const PodiumPedestal: React.FC<{ rank: TopRank }> = ({ rank }) => {
  const cfg = PODIUM_THEME[rank];
  return (
    <div style={{ width: '90%', margin: '-3px auto 0', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          height: 8,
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
        <span style={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: '#ffffff' }} />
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
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#5cb3f6',
        borderRadius: 16,
        border: '2.5px solid #28509e',
        padding: '12px 16px 14px',
        boxShadow: '0 8px 24px rgba(40, 80, 158, 0.16)',
      }}
    >
      {/* Tia sáng tỏa ra sáng nổi từ sau Top 1 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 340"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <polygon points="600,150 90,0 260,0" fill="#ffffff" opacity="0.24" />
        <polygon points="600,150 400,0 550,0" fill="#ffffff" opacity="0.28" />
        <polygon points="600,150 650,0 800,0" fill="#ffffff" opacity="0.28" />
        <polygon points="600,150 940,0 1110,0" fill="#ffffff" opacity="0.24" />
        <path d="M0,305 Q320,338 620,326 T1200,308 L1200,340 L0,340 Z" fill="#e1b441" />
        <path d="M0,318 Q360,342 660,332 T1200,320 L1200,340 L0,340 Z" fill="#981f46" />
        <path d="M0,328 Q400,342 720,336 T1200,328 L1200,340 L0,340 Z" fill="#28509e" />
      </svg>

      {/* Bục 3 cột: Top 2 - Top 1 - Top 3 */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 14,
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
                transform: cfg.isCenter ? 'translateY(-4px)' : undefined,
              }}
            >
              <PodiumCrest rank={rank} />

              {/* Khung Video sáng nổi */}
              <div
                className={cfg.glowClass}
                style={{
                  width: '100%',
                  backgroundColor: cfg.frameColor,
                  border: '2.5px solid #0f172a',
                  borderRadius: 14,
                  padding: cfg.isCenter ? 6 : 5,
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
                  <div style={{ position: 'relative', width: '100%', paddingTop: '50%' }}>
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
                              backgroundColor: 'rgba(15, 23, 42, 0.16)',
                            }}
                          >
                            <PlayCircleFilled
                              style={{
                                fontSize: cfg.isCenter ? 42 : 36,
                                color: '#28509e',
                                backgroundColor: '#ffffff',
                                borderRadius: '50%',
                                border: '3px solid #ffffff',
                                boxShadow: '0 0 14px rgba(255,255,255,0.8)',
                              }}
                            />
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
                      gap: 7,
                    }}
                  >
                    <TrophyFilled style={{ fontSize: 18, color: '#e1b441', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: 13,
                          lineHeight: 1.22,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={video.title}
                      >
                        {video.title}
                      </div>
                      <div style={{ color: '#e1b441', fontWeight: 700, fontSize: 11 }}>
                        {classLabel}
                      </div>
                    </div>
                    <Tooltip title={t('expand')}>
                      <Button
                        type="text"
                        size="small"
                        icon={<ExpandOutlined />}
                        onClick={() => onExpand(video)}
                        style={{ color: '#ffffff', flexShrink: 0 }}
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
