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
  indexLabel?: string;
  isPlaying?: boolean;
  onPlay?: (id: string) => void;
  onExpand?: (video: ContestVideo) => void;
  onDelete?: (id: string) => void;
  isCustom?: boolean;
}

const RANK_STYLE: Record<
  Exclude<VideoRank, 'participant'>,
  { bg: string; text: string; num: string; icon: React.ReactNode }
> = {
  top1: {
    bg: '#e1b441',
    text: '#0f172a',
    num: '01',
    icon: <CrownOutlined />,
  },
  top2: {
    bg: '#28509e',
    text: '#ffffff',
    num: '02',
    icon: <TrophyOutlined />,
  },
  top3: {
    bg: '#981f46',
    text: '#ffffff',
    num: '03',
    icon: <TrophyOutlined />,
  },
};

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  featured = false,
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
        border: featured ? '2px solid #e1b441' : 'none',
        borderBottom: featured ? '2px solid #e1b441' : '2px solid #0f172a',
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
                backgroundColor: 'rgba(15, 23, 42, 0.24)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '7px 16px',
                  borderRadius: 999,
                  backgroundColor: featured ? '#e1b441' : '#28509e',
                  color: featured ? '#0f172a' : '#ffffff',
                  border: featured ? '2px solid #0f172a' : '2px solid #e1b441',
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                <PlayCircleFilled
                  style={{ fontSize: 17, color: featured ? '#0f172a' : '#e1b441' }}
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

  // TOP 1: DARK BLUE CINEMA STAGE
  if (featured && topStyle) {
    return (
      <Card
        className="stage-top1"
        styles={{ body: { padding: 20, position: 'relative', overflow: 'hidden' } }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 18,
            bottom: -18,
            fontSize: 120,
            fontWeight: 900,
            lineHeight: 1,
            color: '#1f4082',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          01
        </div>

        <Row gutter={[24, 18]} align="middle" style={{ position: 'relative', zIndex: 1 }}>
          <Col xs={24} lg={13}>
            {mediaElement}
          </Col>
          <Col xs={24} lg={11}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <Tag
                  icon={topStyle.icon}
                  style={{
                    margin: 0,
                    backgroundColor: '#e1b441',
                    color: '#0f172a',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: 12,
                    padding: '3px 12px',
                    borderRadius: 4,
                  }}
                >
                  {t('ranks.top1')}
                </Tag>
                {video.score && (
                  <Text strong style={{ color: '#e1b441', fontSize: 14 }}>
                    {video.score}
                  </Text>
                )}
              </div>

              <Title
                level={3}
                style={{
                  margin: 0,
                  color: '#ffffff',
                  fontWeight: 800,
                  lineHeight: 1.3,
                }}
              >
                {video.title}
              </Title>

              <Text style={{ color: '#e1b441', fontWeight: 700, fontSize: 14 }}>
                {video.author}
                {authorMeta && (
                  <Text style={{ color: '#ffffff', opacity: 0.85, fontWeight: 400, fontSize: 12.5 }}>
                    {' '}
                    • {authorMeta}
                  </Text>
                )}
              </Text>

              <Paragraph
                ellipsis={{ rows: 3, expandable: true, symbol: t('seeMore') }}
                style={{
                  margin: 0,
                  color: '#ffffff',
                  opacity: 0.92,
                  fontSize: 14,
                  lineHeight: 1.6,
                }}
              >
                {video.summary}
              </Paragraph>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  paddingTop: 6,
                }}
              >
                <Button
                  size="small"
                  icon={<ExpandOutlined />}
                  onClick={() => onExpand?.(video)}
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#28509e',
                    border: 'none',
                    fontWeight: 700,
                  }}
                >
                  {t('expand')}
                </Button>
                {video.awardNote && (
                  <Text style={{ color: '#e1b441', fontSize: 12, fontWeight: 600 }}>
                    {video.awardNote}
                  </Text>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Card>
    );
  }

  // TOP 2 & TOP 3: PODIUM CARDS
  if (isTop3 && topStyle) {
    const podiumClass = video.rank === 'top2' ? 'podium-card podium-card-2' : 'podium-card podium-card-3';
    return (
      <Card
        className={podiumClass}
        styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column', flex: 1 } }}
        style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
      >
        <div
          style={{
            backgroundColor: topStyle.bg,
            color: topStyle.text,
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0f172a',
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {topStyle.icon}
            {t(`ranks.${video.rank}`)}
          </span>
          {video.score && (
            <span style={{ fontWeight: 800, fontSize: 13 }}>{video.score}</span>
          )}
        </div>

        {mediaElement}

        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <Title level={5} style={{ margin: 0, color: '#0f172a', fontWeight: 700, lineHeight: 1.38, flex: 1 }}>
              {video.title}
            </Title>
            <Tooltip title={t('expand')}>
              <Button
                type="text"
                size="small"
                icon={<ExpandOutlined />}
                onClick={() => onExpand?.(video)}
                style={{ color: '#28509e', flexShrink: 0 }}
              />
            </Tooltip>
          </div>

          <Text style={{ color: '#28509e', fontWeight: 700, fontSize: 13 }}>
            {video.author}
            {authorMeta && (
              <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>
                {' '}• {authorMeta}
              </Text>
            )}
          </Text>

          <Paragraph
            ellipsis={{ rows: 2, expandable: true, symbol: t('seeMore') }}
            style={{ margin: 0, color: '#475569', fontSize: 13, lineHeight: 1.55, flex: 1 }}
          >
            {video.summary}
          </Paragraph>
        </div>
      </Card>
    );
  }

  // PARTICIPATING VIDEOS: EDITORIAL FILM-FRAME CARDS
  return (
    <Card
      className="film-card"
      styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column', flex: 1 } }}
      style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      <div
        style={{
          padding: '6px 12px',
          backgroundColor: '#ffffff',
          borderBottom: '2px solid #0f172a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        <span style={{ color: '#28509e', fontFamily: 'monospace' }}>
          {indexLabel || 'REEL'}
        </span>
        <span style={{ color: '#64748b' }}>
          {video.className || video.studentId || 'LHU'}
        </span>
      </div>

      {mediaElement}

      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', flex: 1, gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
          <Title level={5} style={{ margin: 0, color: '#0f172a', fontWeight: 700, lineHeight: 1.38, flex: 1 }}>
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

        <Text style={{ color: '#28509e', fontWeight: 600, fontSize: 13 }}>
          {video.author}
        </Text>

        <Paragraph
          ellipsis={{ rows: 2, expandable: true, symbol: t('seeMore') }}
          style={{ margin: 0, color: '#475569', fontSize: 13, lineHeight: 1.55, flex: 1 }}
        >
          {video.summary}
        </Paragraph>
      </div>
    </Card>
  );
};
