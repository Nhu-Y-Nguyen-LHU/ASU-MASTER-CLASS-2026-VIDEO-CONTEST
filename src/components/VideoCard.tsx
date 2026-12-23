import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, Tooltip, Typography } from 'antd';
import { GraduationCap, Maximize2, Play, Trash2 } from 'lucide-react';
import type { ContestVideo } from '../data/contestData';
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
  const classLabel = video.className || 'LHU';

  const mediaElement = (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '54%',
        backgroundColor: '#0f172a',
        overflow: 'hidden',
        borderBottom: '1px solid #dbeafe',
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
                backgroundColor: 'rgba(15, 23, 42, 0.18)',
              }}
            >
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '2.5px solid #28509e',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 14px rgba(255,255,255,0.85)',
                }}
              >
                <Play size={20} fill="#28509e" color="#28509e" style={{ marginLeft: 2 }} />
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
                icon={<Maximize2 size={15} color="#28509e" />}
                onClick={() => onExpand?.(video)}
                style={{ display: 'inline-flex', alignItems: 'center' }}
              />
            </Tooltip>
            {isCustom && onDelete && (
              <Tooltip title={t('delete')}>
                <Button
                  type="text"
                  size="small"
                  danger
                  icon={<Trash2 size={15} />}
                  onClick={() => onDelete(video.id)}
                  style={{ display: 'inline-flex', alignItems: 'center' }}
                />
              </Tooltip>
            )}
          </div>
        </div>

        <Text
          style={{
            color: '#28509e',
            fontWeight: 700,
            fontSize: 12.5,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <GraduationCap size={14} />
          <span>
            {indexLabel ? `${indexLabel} • ` : ''}
            {classLabel}
          </span>
        </Text>
      </div>
    </Card>
  );
};
