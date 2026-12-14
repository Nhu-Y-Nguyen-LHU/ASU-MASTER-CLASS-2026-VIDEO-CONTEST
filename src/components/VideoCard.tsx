import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, Col, Row, Tag, Tooltip, Typography } from 'antd';
import {
  CrownOutlined,
  DeleteOutlined,
  ExpandOutlined,
  PlayCircleFilled,
  TrophyOutlined,
} from '@ant-design/icons';
import type { ContestVideo, VideoRank } from '../data/contestData';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../utils/youtube';

const { Title, Paragraph, Text } = Typography;

interface VideoCardProps {
  video: ContestVideo;
  featured?: boolean;
  isPlaying?: boolean;
  onPlay?: (id: string) => void;
  onExpand?: (video: ContestVideo) => void;
  onDelete?: (id: string) => void;
  isCustom?: boolean;
}

const RANK_STYLE: Record<
  Exclude<VideoRank, 'participant'>,
  { bg: string; text: string; accent: string; icon: React.ReactNode }
> = {
  top1: {
    bg: '#e1b441',
    text: '#1a1a1a',
    accent: '#e1b441',
    icon: <CrownOutlined />,
  },
  top2: {
    bg: '#28509e',
    text: '#ffffff',
    accent: '#28509e',
    icon: <TrophyOutlined />,
  },
  top3: {
    bg: '#981f46',
    text: '#ffffff',
    accent: '#981f46',
    icon: <TrophyOutlined />,
  },
};

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  featured = false,
  isPlaying = false,
  onPlay,
  onExpand,
  onDelete,
  isCustom = false,
}) => {
  const { t } = useTranslation();
  const videoId = extractYouTubeId(video.youtubeUrl);
  const isTop3 = video.rank !== 'participant';
  const topStyle = isTop3 ? RANK_STYLE[video.rank as Exclude<VideoRank, 'participant'>] : null;
  const authorMeta = [video.studentId, video.className].filter(Boolean).join(' • ');

  const mediaElement = (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '56.25%',
        backgroundColor: '#0f172a',
        borderRadius: featured ? 8 : 0,
        overflow: 'hidden',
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
                  padding: '6px 15px',
                  borderRadius: 999,
                  backgroundColor: '#28509e',
                  color: '#ffffff',
                  border: '2px solid #e1b441',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                <PlayCircleFilled style={{ fontSize: 16, color: '#e1b441' }} />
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
            padding: 16,
            textAlign: 'center',
            fontSize: 13,
          }}
        >
          {t('invalidYoutube')}
        </div>
      )}
    </div>
  );

  const infoElement = (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
      {topStyle && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 2,
          }}
        >
          <Tag
            icon={topStyle.icon}
            style={{
              margin: 0,
              backgroundColor: topStyle.bg,
              color: topStyle.text,
              border: 'none',
              fontWeight: 800,
              fontSize: 11.5,
              padding: '2px 10px',
              borderRadius: 4,
            }}
          >
            {t(`ranks.${video.rank}`)}
          </Tag>
          {video.score && (
            <Text strong style={{ color: '#28509e', fontSize: 12.5 }}>
              {video.score}
            </Text>
          )}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <Title
          level={featured ? 4 : 5}
          style={{
            margin: 0,
            color: '#0f172a',
            fontWeight: 700,
            lineHeight: 1.38,
            flex: 1,
          }}
        >
          {video.title}
        </Title>

        <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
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

      <Text style={{ color: '#28509e', fontWeight: 600, fontSize: 13 }}>
        {video.author}
        {authorMeta && (
          <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>
            {' '}
            • {authorMeta}
          </Text>
        )}
      </Text>

      <Paragraph
        ellipsis={{ rows: featured ? 3 : 2, expandable: true, symbol: t('seeMore') }}
        style={{
          margin: '2px 0 0',
          color: '#475569',
          fontSize: featured ? 14 : 13,
          lineHeight: 1.55,
          flex: 1,
        }}
      >
        {video.summary}
      </Paragraph>

      {featured && video.awardNote && (
        <Text strong style={{ color: '#981f46', fontSize: 12.5, marginTop: 4 }}>
          {video.awardNote}
        </Text>
      )}
    </div>
  );

  return (
    <Card
      hoverable
      styles={{
        body: { padding: 0, display: 'flex', flexDirection: 'column', flex: 1 },
      }}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        border:
          video.rank === 'top1'
            ? '2px solid #e1b441'
            : isTop3
              ? '1px solid #cbd5e1'
              : '1px solid #e2e8f0',
        borderTop:
          video.rank === 'top2' || video.rank === 'top3'
            ? `4px solid ${topStyle?.accent}`
            : undefined,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {featured ? (
        <Row gutter={[24, 16]} align="middle" style={{ padding: 18 }}>
          <Col xs={24} lg={13}>
            {mediaElement}
          </Col>
          <Col xs={24} lg={11}>
            {infoElement}
          </Col>
        </Row>
      ) : (
        <>
          {mediaElement}
          <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1 }}>
            {infoElement}
          </div>
        </>
      )}
    </Card>
  );
};
