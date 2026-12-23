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
    numeral: string;
    frameColor: string;
    glowClass: string;
    ribbonColor: string;
    cupColor: string;
    cupHighlight: string;
    wreathColor: string;
    pedestalTop: string;
    pedestalBody: string;
    plaqueBg: string;
    plaqueText: string;
    isCenter: boolean;
  }
> = {
  top1: {
    label: 'TOP 1',
    numeral: '1',
    frameColor: '#e1b441',
    glowClass: 'podium-glow-top1',
    ribbonColor: '#e1b441',
    cupColor: '#e1b441',
    cupHighlight: '#ffffff',
    wreathColor: '#e1b441',
    pedestalTop: '#ffffff',
    pedestalBody: '#e1b441',
    plaqueBg: '#28509e',
    plaqueText: '#e1b441',
    isCenter: true,
  },
  top2: {
    label: 'TOP 2',
    numeral: '2',
    frameColor: '#28509e',
    glowClass: 'podium-glow-top2',
    ribbonColor: '#28509e',
    cupColor: '#ffffff',
    cupHighlight: '#e1b441',
    wreathColor: '#ffffff',
    pedestalTop: '#ffffff',
    pedestalBody: '#28509e',
    plaqueBg: '#ffffff',
    plaqueText: '#28509e',
    isCenter: false,
  },
  top3: {
    label: 'TOP 3',
    numeral: '3',
    frameColor: '#981f46',
    glowClass: 'podium-glow-top3',
    ribbonColor: '#981f46',
    cupColor: '#e1b441',
    cupHighlight: '#ffffff',
    wreathColor: '#e1b441',
    pedestalTop: '#e1b441',
    pedestalBody: '#981f46',
    plaqueBg: '#e1b441',
    plaqueText: '#981f46',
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
        width={cfg.isCenter ? 228 : 194}
        height={cfg.isCenter ? 84 : 72}
        viewBox="0 0 228 84"
        fill="none"
      >
        {/* Vòng nguyệt quế vinh danh hai bên */}
        <path
          d="M54,70 C34,62 24,44 28,24 C36,30 44,40 48,54"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="38" rx="6.5" ry="3.5" transform="rotate(-35 32 38)" fill={cfg.wreathColor} />
        <ellipse cx="38" cy="52" rx="6.5" ry="3.5" transform="rotate(-20 38 52)" fill={cfg.wreathColor} />
        <ellipse cx="30" cy="26" rx="5.5" ry="3" transform="rotate(-50 30 26)" fill={cfg.wreathColor} />

        <path
          d="M174,70 C194,62 204,44 200,24 C192,30 184,40 180,54"
          stroke={cfg.wreathColor}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="196" cy="38" rx="6.5" ry="3.5" transform="rotate(35 196 38)" fill={cfg.wreathColor} />
        <ellipse cx="190" cy="52" rx="6.5" ry="3.5" transform="rotate(20 190 52)" fill={cfg.wreathColor} />
        <ellipse cx="198" cy="26" rx="5.5" ry="3" transform="rotate(50 198 26)" fill={cfg.wreathColor} />

        {/* Tia sáng lấp lánh cho Top 1 */}
        {cfg.isCenter && (
          <g fill="#ffffff">
            <polygon points="72,18 74,23 79,25 74,27 72,32 70,27 65,25 70,23" />
            <polygon points="156,16 158,21 163,23 158,25 156,30 154,25 149,23 154,21" />
          </g>
        )}

        {/* Vương miện nhỏ trên đỉnh Cúp Top 1 */}
        {cfg.isCenter && (
          <polygon
            points="100,11 98,2 106,7 114,1 122,7 130,2 128,11"
            fill="#e1b441"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* Cúp vô địch biểu tượng lớn */}
        <g stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M93,17 C81,17 81,34 95,34" fill="none" stroke={cfg.cupColor} strokeWidth="4" />
          <path d="M135,17 C147,17 147,34 133,34" fill="none" stroke={cfg.cupColor} strokeWidth="4" />
          <path
            d="M94,13 L134,13 L129,36 C126,44 102,44 99,36 Z"
            fill={cfg.cupColor}
          />
          {/* Ánh sáng bóng trên thân cúp */}
          <path
            d="M100,17 L105,17 L103,33 L99,33 Z"
            fill={cfg.cupHighlight}
            stroke="none"
            opacity="0.7"
          />
          {/* Số thứ hạng khắc trên cúp */}
          <text
            x="114"
            y="32"
            textAnchor="middle"
            fill="#0f172a"
            stroke="none"
            style={{
              fontFamily: "'Baloo 2', sans-serif",
              fontWeight: 900,
              fontSize: 15,
            }}
          >
            {cfg.numeral}
          </text>
          <rect x="110" y="42" width="8" height="9" fill={cfg.cupColor} />
          <rect x="100" y="49" width="28" height="6" rx="2.5" fill={cfg.cupColor} />
        </g>

        {/* Dải ruy-băng cong */}
        <path
          d="M46,56 Q114,38 182,56 L173,78 Q114,62 55,78 Z"
          fill={cfg.ribbonColor}
          stroke="#0f172a"
          strokeWidth="2.5"
        />
        <text
          x="114"
          y="67"
          textAnchor="middle"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.8"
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
    <div style={{ width: '92%', margin: '-3px auto 0', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          height: 9,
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
          borderRadius: '0 0 16px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff' }} />
        <span
          style={{
            backgroundColor: cfg.plaqueBg,
            color: cfg.plaqueText,
            border: '1.5px solid #0f172a',
            borderRadius: 999,
            padding: '0 10px',
            fontFamily: "'Baloo 2', sans-serif",
            fontWeight: 900,
            fontSize: 11,
            lineHeight: '16px',
          }}
        >
          #{cfg.numeral}
        </span>
        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff' }} />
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
    <div style={{ position: 'relative', paddingTop: 10 }}>
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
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
                transform: cfg.isCenter ? 'translateY(-10px) scale(1.03)' : undefined,
              }}
            >
              <PodiumCrest rank={rank} />

              {/* Khung Video màu thương hiệu rộng & nổi bật */}
              <div
                className={cfg.glowClass}
                style={{
                  width: '100%',
                  backgroundColor: cfg.frameColor,
                  border: '3px solid #0f172a',
                  borderRadius: 16,
                  padding: cfg.isCenter ? 8 : 7,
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
                  <div style={{ position: 'relative', width: '100%', paddingTop: '53%' }}>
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
                                fontSize: cfg.isCenter ? 46 : 40,
                                color: '#28509e',
                                backgroundColor: '#ffffff',
                                borderRadius: '50%',
                                border: '3px solid #ffffff',
                                boxShadow: '0 0 16px rgba(255,255,255,0.85)',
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
                    <TrophyFilled style={{ fontSize: 19, color: '#e1b441', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: cfg.isCenter ? 14 : 13.5,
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
