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
  { bg: string; text: string; icon: React.ReactNode }
> = {
  top1: {
    bg: '#e1b441',
    text: '#0f172a',
    icon: <CrownOutlined />,
  },
  top2: {
    bg: '#28509e',
    text: '#ffffff',
    icon: <TrophyOutlined />,
  },
  top3: {
    bg: '#981f46',
    text: '#ffffff',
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

  const renderPlayer = (compact = false) => (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '56.25%',
        backgroundColor: '#0f172a',
        borderRadius: featured || compact ? 8 : 0,
        overflow: 'hidden',
        border: featured ? '2px solid #e1b441' : compact ? '1.5px solid #0f172a' : 'none',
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
                  gap: 6,
                  padding: compact ? '5px 12px' : '8px 18px',
                  borderRadius: 999,
                  backgroundColor: featured ? '#e1b441' : '#28509e',
                  color: featured ? '#0f172a' : '#ffffff',
                  border: featured ? '2px solid #0f172a' : '2px solid #e1b441',
                  fontWeight: 800,
                  fontSize: compact ? 12 : 13.5,
                }}
              >
                <PlayCircleFilled
                  style={{ fontSize: compact ? 15 : 18, color: featured ? '#0f172a' : '#e1b441' }}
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

  // TOP 1: HERO CINEMA STAGE (Left column of Top 3)
  if (featured && topStyle) {
    return (
      <Card
        className="stage-top1"
        style={{ height: '100%' }}
        styles={{ body: { padding: 20, display: 'flex', flexDirection: 'column', gap: 16, height: '100%' } }}
      >
        {renderPlayer(false)}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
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

          <Title level={3} style={{ margin: 0, color: '#ffffff', fontWeight: 800, lineHeight: 1.3 }}>
            {video.title}
          </Title>

          <Text style={{ color: '#e1b441', fontWeight: 700, fontSize: 14 }}>
            {video.author}
            {authorMeta && (
              <Text style={{ color: '#ffffff', opacity: 0.85, fontWeight: 400, fontSize: 12.5 }}>
                {' '}• {authorMeta}
              </Text>
            )}
          </Text>

          <Paragraph
            ellipsis={{ rows: 3, expandable: true, symbol: t('seeMore') }}
            style={{ margin: 0, color: '#ffffff', opacity: 0.92, fontSize: 14, lineHeight: 1.6, flex: 1 }}
          >
            {video.summary}
          </Paragraph>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 4 }}>
            <Button
              size="small"
              icon={<ExpandOutlined />}
              onClick={() => onExpand?.(video)}
              style={{ backgroundColor: '#ffffff', color: '#28509e', border: 'none', fontWeight: 700 }}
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
      </Card>
    );
  }

  // TOP 2 & TOP 3: COMPACT STACKED PODIUM (Right column of Top 3)
  if (isTop3 && topStyle) {
    const podiumClass = video.rank === 'top2' ? 'podium-card podium-card-2' : 'podium-card podium-card-3';
    return (
      <Card
        className={podiumClass}
        styles={{ body: { padding: 0, overflow: 'hidden' } }}
      >
        <div
          style={{
            backgroundColor: topStyle.bg,
            color: topStyle.text,
            padding: '7px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0f172a',
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {topStyle.icon}
            {t(`ranks.${video.rank}`)}
          </span>
          {video.score && <span style={{ fontWeight: 800, fontSize: 12.5 }}>{video.score}</span>}
        </div>

        <div style={{ padding: 14 }}>
          {isPlaying ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {renderPlayer(true)}
              <div>
                <Title level={5} style={{ margin: '0 0 2px', color: '#0f172a', fontWeight: 700 }}>
                  {video.title}
                </Title>
                <Text style={{ color: '#28509e', fontWeight: 700, fontSize: 12.5 }}>
                  {video.author}
                </Text>
              </div>
            </div>
          ) : (
            <Row gutter={[14, 10]} align="middle">
              <Col xs={24} sm={11}>
                {renderPlayer(true)}
              </Col>
              <Col xs={24} sm={13}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 4 }}>
                    <Title level={5} style={{ margin: 0, color: '#0f172a', fontWeight: 700, fontSize: 14.5, lineHeight: 1.35 }}>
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
                  <Text style={{ color: '#28509e', fontWeight: 700, fontSize: 12.5 }}>
                    {video.author}
                  </Text>
                  <Paragraph
                    ellipsis={{ rows: 2 }}
                    style={{ margin: 0, color: '#475569', fontSize: 12.5, lineHeight: 1.5 }}
                  >
                    {video.summary}
                  </Paragraph>
                </div>
              </Col>
            </Row>
          )}
        </div>
      </Card>
    );
  }

  // PARTICIPATING VIDEOS: 2-COLUMN EDITORIAL REEL (Expands to full 16:9 when playing!)
  return (
    <Card
      className="film-card"
      styles={{ body: { padding: 14 } }}
      style={{ height: '100%' }}
    >
      {isPlaying ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {renderPlayer(true)}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <Title level={5} style={{ margin: '0 0 2px', color: '#0f172a', fontWeight: 700 }}>
                {video.title}
              </Title>
              <Text style={{ color: '#28509e', fontWeight: 600, fontSize: 13 }}>
                {video.author}
                {authorMeta && (
                  <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>
                    {' '}• {authorMeta}
                  </Text>
                )}
              </Text>
            </div>
            <Button
              type="text"
              size="small"
              icon={<ExpandOutlined />}
              onClick={() => onExpand?.(video)}
              style={{ color: '#28509e' }}
            />
          </div>
          <Paragraph style={{ margin: 0, color: '#475569', fontSize: 13 }}>
            {video.summary}
          </Paragraph>
        </div>
      ) : (
        <Row gutter={[14, 12]} align="middle">
          <Col xs={24} sm={10}>
            {renderPlayer(true)}
          </Col>
          <Col xs={24} sm={14}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span style={{ color: '#28509e', fontFamily: 'monospace', fontWeight: 800, fontSize: 12 }}>
                  {indexLabel || '#01'} {video.className ? `• ${video.className}` : ''}
                </span>
                <div style={{ display: 'flex', alignItems: 'center' }}>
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

              <Title level={5} style={{ margin: 0, color: '#0f172a', fontWeight: 700, fontSize: 15, lineHeight: 1.35 }}>
                {video.title}
              </Title>

              <Text style={{ color: '#28509e', fontWeight: 600, fontSize: 13 }}>
                {video.author}
              </Text>

              <Paragraph
                ellipsis={{ rows: 2, expandable: true, symbol: t('seeMore') }}
                style={{ margin: 0, color: '#475569', fontSize: 12.5, lineHeight: 1.5 }}
              >
                {video.summary}
              </Paragraph>
            </div>
          </Col>
        </Row>
      )}
    </Card>
  );
};
