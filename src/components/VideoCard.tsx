import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, Tooltip, Typography } from 'antd';
import {
  CrownFilled,
  DeleteOutlined,
  ExpandOutlined,
  PlayCircleFilled,
  TrophyFilled,
} from '@ant-design/icons';
import type { ContestVideo, VideoRank } from '../data/contestData';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../utils/youtube';

const { Title, Text } = Typography;

interface VideoCardProps {
  video: ContestVideo;
  indexLabel?: string;
  isPlaying?: boolean;
  onPlay?: (id: string) => void;
  onExpand?: (video: ContestVideo) => void;
  onDelete?: (id: string) => void;
  isCustom?: boolean;
}

const PODIUM_CONFIG: Record<
  Exclude<VideoRank, 'participant'>,
  {
    headerBg: string;
    headerText: string;
    cardBg: string;
    titleColor: string;
    classColor: string;
    borderColor: string;
    shadowColor: string;
    cupColor: string;
    icon: React.ReactNode;
  }
> = {
  top1: {
    headerBg: '#e1b441',
    headerText: '#0f172a',
    cardBg: '#28509e',
    titleColor: '#ffffff',
    classColor: '#e1b441',
    borderColor: '#e1b441',
    shadowColor: '#e1b441',
    cupColor: '#0f172a',
    icon: <CrownFilled style={{ fontSize: 18 }} />,
  },
  top2: {
    headerBg: '#28509e',
    headerText: '#ffffff',
    cardBg: '#ffffff',
    titleColor: '#0f172a',
    classColor: '#28509e',
    borderColor: '#0f172a',
    shadowColor: '#28509e',
    cupColor: '#e1b441',
    icon: <TrophyFilled style={{ fontSize: 17 }} />,
  },
  top3: {
    headerBg: '#981f46',
    headerText: '#ffffff',
    cardBg: '#ffffff',
    titleColor: '#0f172a',
    classColor: '#981f46',
    borderColor: '#0f172a',
    shadowColor: '#981f46',
    cupColor: '#e1b441',
    icon: <TrophyFilled style={{ fontSize: 17 }} />,
  },
};

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  indexLabel,
  isPlaying = false,
  onPlay,
  onExpand,
  onDelete,
  isCustom = false,
}) => {
  const { t } = useTranslation();
  const videoId = extractYouTubeId(video.youtubeUrl);
  const isTop3 = video.rank !== 'participant';
  const podium = isTop3
    ? PODIUM_CONFIG[video.rank as Exclude<VideoRank, 'participant'>]
    : null;
  const classLabel = video.className || 'LHU';

  const mediaElement = (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '54%',
        backgroundColor: '#0f172a',
        overflow: 'hidden',
        borderBottom: `2px solid ${podium ? podium.borderColor : '#0f172a'}`,
      }}
    >
      {videoId ? (
        isPlaying ? (
          <iframe
            title={video.title}
            src={getYouTubeEmbedUrl(videoId, true)}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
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
            onClick={() => onPlay?.(video.id)}
            aria-label={`${t('play')} ${video.title}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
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
                backgroundColor: 'rgba(15, 23, 42, 0.22)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 14px',
                  borderRadius: 999,
                  backgroundColor: video.rank === 'top1' ? '#e1b441' : '#28509e',
                  color: video.rank === 'top1' ? '#0f172a' : '#ffffff',
                  border: video.rank === 'top1' ? '2px solid #0f172a' : '2px solid #e1b441',
                  fontWeight: 800,
                  fontSize: 12.5,
                }}
              >
                <PlayCircleFilled
                  style={{
                    fontSize: 15,
                    color: video.rank === 'top1' ? '#0f172a' : '#e1b441',
                  }}
                />
                {t('play')}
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
            padding: 12,
            textAlign: 'center',
            fontSize: 12,
          }}
        >
          {t('invalidYoutube')}
        </div>
      )}
    </div>
  );

  // TOP 1, TOP 2, TOP 3 PODIUM CARDS
  if (podium) {
    const isTop1 = video.rank === 'top1';
    return (
      <Card
        styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column', flex: 1 } }}
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: podium.cardBg,
          border: `2px solid ${podium.borderColor}`,
          boxShadow: `5px 5px 0 ${podium.shadowColor}`,
          borderRadius: 12,
          overflow: 'hidden',
          transform: isTop1 ? 'translateY(-6px)' : undefined,
        }}
      >
        {/* Thanh Cúp vinh danh nổi bật */}
        <div
          style={{
            backgroundColor: podium.headerBg,
            color: podium.headerText,
            padding: '7px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0f172a',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontWeight: 800,
              fontSize: 13.5,
            }}
          >
            <span style={{ color: podium.cupColor, display: 'inline-flex' }}>
              {podium.icon}
            </span>
            {t(`ranks.${video.rank}`)}
          </span>

          <Tooltip title={t('expand')}>
            <Button
              type="text"
              size="small"
              icon={<ExpandOutlined />}
              onClick={() => onExpand?.(video)}
              style={{ color: podium.headerText }}
            />
          </Tooltip>
        </div>

        {mediaElement}

        {/* Chỉ giữ Tên video & Tên lớp */}
        <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Title
            level={5}
            ellipsis={{ rows: 2 }}
            style={{
              margin: 0,
              color: podium.titleColor,
              fontWeight: 800,
              fontSize: 14.5,
              lineHeight: 1.32,
            }}
          >
            {video.title}
          </Title>
          <Text style={{ color: podium.classColor, fontWeight: 700, fontSize: 12.5 }}>
            {classLabel}
          </Text>
        </div>
      </Card>
    );
  }

  // PARTICIPATING VIDEOS: CHỈ TÊN VIDEO & TÊN LỚP
  return (
    <Card
      className="film-card"
      styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column', flex: 1 } }}
      style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      {mediaElement}

      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
          <Title
            level={5}
            ellipsis={{ rows: 2 }}
            style={{ margin: 0, color: '#0f172a', fontWeight: 700, fontSize: 14.5, lineHeight: 1.35, flex: 1 }}
          >
            {video.title}
          </Title>

          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Tooltip title={t('expand')}>
              <Button
                type="text"
                size="small"
                icon={<ExpandOutlined />}
                onClick={() => onExpand?.(video)}
                style={{ color: '#28509e' }}
              />
            </Tooltip>
            {isCustom && onDelete && (
              <Tooltip title={t('delete')}>
                <Button
                  type="text"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => onDelete(video.id)}
                />
              </Tooltip>
            )}
          </div>
        </div>

        <Text style={{ color: '#28509e', fontWeight: 700, fontSize: 12.5 }}>
          {indexLabel ? `${indexLabel} • ` : ''}
          {classLabel}
        </Text>
      </div>
    </Card>
  );
};
