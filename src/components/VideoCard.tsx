import type React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, Col, Row, Space, Tag, Typography } from 'antd';
import {
  CrownOutlined,
  DeleteOutlined,
  ExpandOutlined,
  PlayCircleFilled,
  TrophyOutlined,
  UserOutlined,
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

const RANK_META: Record<
  VideoRank,
  {
    label: string;
    tagBg: string;
    tagText: string;
    accentColor: string;
    icon: React.ReactNode;
  }
> = {
  top1: {
    label: 'TOP 1 • QUÁN QUÂN',
    tagBg: '#e1b441',
    tagText: '#1a1a1a',
    accentColor: '#e1b441',
    icon: <CrownOutlined />,
  },
  top2: {
    label: 'TOP 2 • Á QUÂN',
    tagBg: '#28509e',
    tagText: '#ffffff',
    accentColor: '#28509e',
    icon: <TrophyOutlined />,
  },
  top3: {
    label: 'TOP 3 • QUÝ QUÂN',
    tagBg: '#981f46',
    tagText: '#ffffff',
    accentColor: '#981f46',
    icon: <TrophyOutlined />,
  },
  participant: {
    label: 'Bài dự thi',
    tagBg: '#f1f5f9',
    tagText: '#475569',
    accentColor: '#e2e8f0',
    icon: null,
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
  const meta = RANK_META[video.rank];
  const isTop3 = video.rank !== 'participant';
  const rankLabel = t(`ranks.${video.rank}`);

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
            aria-label={`Phát video ${video.title}`}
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
                  padding: '7px 16px',
                  borderRadius: 999,
                  backgroundColor: '#28509e',
                  color: '#ffffff',
                  border: '2px solid #e1b441',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                <PlayCircleFilled style={{ fontSize: 17, color: '#e1b441' }} />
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
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 8 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <Tag
          icon={meta.icon}
          style={{
            margin: 0,
            backgroundColor: meta.tagBg,
            color: meta.tagText,
            border: 'none',
            fontWeight: isTop3 ? 700 : 600,
            fontSize: 11.5,
            padding: '2px 10px',
            borderRadius: 4,
          }}
        >
          {rankLabel}
        </Tag>

        {video.score && (
          <Text strong style={{ color: '#28509e', fontSize: 12.5 }}>
            {video.score}
          </Text>
        )}
      </div>

      <Title
        level={featured ? 4 : 5}
        style={{
          margin: 0,
          color: '#1e293b',
          fontWeight: 700,
          lineHeight: 1.4,
        }}
      >
        {video.title}
      </Title>

      <Space size={6} align="center" wrap>
        <UserOutlined style={{ color: '#28509e', fontSize: 13 }} />
        <Text strong style={{ color: '#28509e', fontSize: 13 }}>
          {video.author}
        </Text>
        {(video.studentId || video.className) && (
          <Text type="secondary" style={{ fontSize: 12 }}>
            • {[video.studentId, video.className].filter(Boolean).join(' - ')}
          </Text>
        )}
      </Space>

      <Paragraph
        ellipsis={{ rows: featured ? 4 : 3, expandable: true, symbol: t('seeMore') }}
        style={{
          margin: 0,
          color: '#475569',
          fontSize: featured ? 14 : 13.5,
          lineHeight: 1.55,
          flex: 1,
        }}
      >
        {video.summary}
      </Paragraph>

      {video.awardNote && (
        <Text strong style={{ color: '#981f46', fontSize: 12.5 }}>
          {video.awardNote}
        </Text>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 6,
        }}
      >
        <Button
          type="link"
          size="small"
          icon={<ExpandOutlined />}
          onClick={() => onExpand?.(video)}
          style={{
            padding: 0,
            color: '#28509e',
            fontWeight: 600,
          }}
        >
          {t('expand')}
        </Button>

        {isCustom && onDelete && (
          <Button
            type="text"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(video.id)}
          >
            {t('delete')}
          </Button>
        )}
      </div>
    </div>
  );

  const cardBorder =
    video.rank === 'top1'
      ? '2px solid #e1b441'
      : isTop3
        ? '1px solid #cbd5e1'
        : '1px solid #e2e8f0';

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
        border: cardBorder,
        borderTop:
          video.rank === 'top2' || video.rank === 'top3'
            ? `4px solid ${meta.accentColor}`
            : undefined,
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      {featured ? (
        <Row gutter={[20, 16]} align="middle" style={{ padding: 18 }}>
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
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1 }}>
            {infoElement}
          </div>
        </>
      )}
    </Card>
  );
};
