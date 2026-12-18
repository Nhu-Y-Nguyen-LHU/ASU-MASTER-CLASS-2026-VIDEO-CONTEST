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
    frameOuter: string;
    ribbonColor: string;
    ribbonDark: string;
    starColor: string;
    wreathColor: string;
    pedestalTop: string;
    pedestalBody: string;
    pedestalBase: string;
    isCenter: boolean;
  }
> = {
  top1: {
    label: 'TOP 1',
    frameColor: '#e1b441',
    frameOuter: '#b8860b',
    ribbonColor: '#e1b441',
    ribbonDark: '#c4931d',
    starColor: '#e1b441',
    wreathColor: '#e1b441',
    pedestalTop: '#f5d26b',
    pedestalBody: '#e1b441',
    pedestalBase: '#b8860b',
    isCenter: true,
  },
  top2: {
    label: 'TOP 2',
    frameColor: '#94a3b8',
    frameOuter: '#475569',
    ribbonColor: '#28509e',
    ribbonDark: '#1b3873',
    starColor: '#cbd5e1',
    wreathColor: '#94a3b8',
    pedestalTop: '#cbd5e1',
    pedestalBody: '#64748b',
    pedestalBase: '#334155',
    isCenter: false,
  },
  top3: {
    label: 'TOP 3',
    frameColor: '#d97706',
    frameOuter: '#981f46',
    ribbonColor: '#981f46',
    ribbonDark: '#6b1230',
    starColor: '#f59e0b',
    wreathColor: '#d97706',
    pedestalTop: '#fbbf24',
    pedestalBody: '#b45309',
    pedestalBase: '#78350f',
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
        marginBottom: -14,
        position: 'relative',
        zIndex: 3,
      }}
    >
      <svg
        width={cfg.isCenter ? 210 : 176}
        height={cfg.isCenter ? 68 : 58}
        viewBox="0 0 210 68"
        fill="none"
      >
        {/* Vòng nguyệt quế trái */}
        <path
          d="M52,58 C34,52 24,36 28,18 C36,24 44,34 48,46"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="30" rx="6" ry="3.5" transform="rotate(-35 32 30)" fill={cfg.wreathColor} />
        <ellipse cx="38" cy="42" rx="6" ry="3.5" transform="rotate(-20 38 42)" fill={cfg.wreathColor} />
        <ellipse cx="29" cy="20" rx="5.5" ry="3" transform="rotate(-50 29 20)" fill={cfg.wreathColor} />

        {/* Vòng nguyệt quế phải */}
        <path
          d="M158,58 C176,52 186,36 182,18 C174,24 166,34 162,46"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="178" cy="30" rx="6" ry="3.5" transform="rotate(35 178 30)" fill={cfg.wreathColor} />
        <ellipse cx="172" cy="42" rx="6" ry="3.5" transform="rotate(20 172 42)" fill={cfg.wreathColor} />
        <ellipse cx="181" cy="20" rx="5.5" ry="3" transform="rotate(50 181 20)" fill={cfg.wreathColor} />

        {/* Ngôi sao đỉnh */}
        <polygon
          points="105,2 111,15 125,17 115,26 117,40 105,33 93,40 95,26 85,17 99,15"
          fill={cfg.starColor}
          stroke="#0f172a"
          strokeWidth="2"
        />

        {/* Dải ruy-băng cong */}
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
    <div style={{ width: '92%', margin: '-4px auto 0', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          height: 10,
          backgroundColor: cfg.pedestalTop,
          borderRadius: '50% 50% 0 0',
          border: '2px solid #0f172a',
          borderBottom: 'none',
        }}
      />
      <div
        style={{
          height: cfg.isCenter ? 26 : 18,
          backgroundColor: cfg.pedestalBody,
          borderLeft: '2px solid #0f172a',
          borderRight: '2px solid #0f172a',
          borderBottom: '3px solid #0f172a',
          borderRadius: '0 0 18px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff', opacity: 0.85 }} />
        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff', opacity: 0.85 }} />
        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff', opacity: 0.85 }} />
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

  // Sắp xếp theo bục 2 - 1 - 3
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
        borderRadius: 18,
        border: '3px solid #28509e',
        padding: '18px 18px 22px',
        boxShadow: '0 10px 28px rgba(40, 80, 158, 0.16)',
      }}
    >
      {/* Tia sáng tỏa ra từ trung tâm sân khấu */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <polygon points="600,190 120,0 280,0" fill="#ffffff" opacity="0.16" />
        <polygon points="600,190 420,0 560,0" fill="#ffffff" opacity="0.18" />
        <polygon points="600,190 660,0 800,0" fill="#ffffff" opacity="0.18" />
        <polygon points="600,190 940,0 1100,0" fill="#ffffff" opacity="0.16" />
        <path d="M0,370 Q320,415 620,400 T1200,375 L1200,420 L0,420 Z" fill="#e1b441" />
        <path d="M0,388 Q360,420 660,408 T1200,390 L1200,420 L0,420 Z" fill="#981f46" />
        <path d="M0,402 Q400,420 720,414 T1200,402 L1200,420 L0,420 Z" fill="#28509e" />
      </svg>

      {/* Tiêu đề TOP 3 + Vương miện + Ruy-băng HALL OF FAME */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', position: 'relative' }}>
          <span
            className="cartoon-title-3d"
            style={{
              fontSize: 'clamp(34px, 4.4vw, 52px)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: 1,
            }}
          >
            TOP{' '}
            <span className="cartoon-amp-3d" style={{ position: 'relative' }}>
              3
              {/* Vương miện vàng trên số 3 */}
              <svg
                width="34"
                height="26"
                viewBox="0 0 34 26"
                style={{
                  position: 'absolute',
                  top: -18,
                  right: -12,
                  transform: 'rotate(16deg)',
                }}
              >
                <polygon
                  points="3,22 2,7 10,14 17,3 24,14 32,7 31,22"
                  fill="#e1b441"
                  stroke="#0f172a"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </div>

        <div style={{ marginTop: 4 }}>
          <span
            style={{
              display: 'inline-block',
              backgroundColor: '#e1b441',
              color: '#1e428a',
              border: '2px solid #0f172a',
              boxShadow: '0 3px 0 #0f172a',
              borderRadius: 999,
              padding: '2px 22px',
              fontFamily: "'Baloo 2', sans-serif",
              fontWeight: 800,
              fontSize: 15,
              letterSpacing: 1.2,
            }}
          >
            ★ HALL OF FAME ★
          </span>
        </div>
      </div>

      {/* Bục 3 cột: Top 2 - Top 1 - Top 3 */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 16,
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
                transform: cfg.isCenter ? 'translateY(-6px)' : undefined,
              }}
            >
              <PodiumCrest rank={rank} />

              {/* Khung Video bo tròn */}
              <div
                style={{
                  width: '100%',
                  backgroundColor: cfg.frameColor,
                  border: '3px solid #0f172a',
                  borderRadius: 16,
                  padding: cfg.isCenter ? 7 : 6,
                  boxShadow: `0 6px 0 ${cfg.frameOuter}`,
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: '2px solid #0f172a',
                    backgroundColor: '#0f172a',
                  }}
                >
                  {/* Màn hình 16:9 */}
                  <div style={{ position: 'relative', width: '100%', paddingTop: '54%' }}>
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
                              backgroundColor: 'rgba(15, 23, 42, 0.2)',
                            }}
                          >
                            <PlayCircleFilled
                              style={{
                                fontSize: cfg.isCenter ? 48 : 42,
                                color: '#28509e',
                                backgroundColor: '#ffffff',
                                borderRadius: '50%',
                                border: '3px solid #ffffff',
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
                      padding: '8px 10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <TrophyFilled style={{ fontSize: 20, color: '#e1b441', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: cfg.isCenter ? 14 : 13,
                          lineHeight: 1.25,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={video.title}
                      >
                        {video.title}
                      </div>
                      <div style={{ color: '#e1b441', fontWeight: 700, fontSize: 11.5 }}>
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
