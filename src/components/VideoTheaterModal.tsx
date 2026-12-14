import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Space, Tag, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import type { ContestVideo } from '../data/contestData';
import { extractYouTubeId, getYouTubeEmbedUrl } from '../utils/youtube';

const { Title, Paragraph, Text } = Typography;

interface VideoTheaterModalProps {
  video: ContestVideo | null;
  onClose: () => void;
}

export const VideoTheaterModal: React.FC<VideoTheaterModalProps> = ({ video, onClose }) => {
  const { t } = useTranslation();
  const videoId = video ? extractYouTubeId(video.youtubeUrl) : null;

  return (
    <Modal
      open={Boolean(video)}
      onCancel={onClose}
      footer={null}
      width={900}
      destroyOnHidden
      title={
        <span style={{ color: '#28509e', fontWeight: 700 }}>
          {video?.title || t('play')}
        </span>
      }
    >
      {video && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              paddingTop: '56.25%',
              backgroundColor: '#111827',
              borderRadius: 8,
              overflow: 'hidden',
              border: '2px solid #28509e',
            }}
          >
            {videoId ? (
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
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                }}
              >
                {t('cannotPlay')}
              </div>
            )}
          </div>

          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #d9e0ea',
              borderRadius: 8,
              padding: 16,
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <Space wrap>
                <Tag
                  icon={<UserOutlined />}
                  style={{
                    backgroundColor: '#28509e',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 600,
                    margin: 0,
                  }}
                >
                  {t('authorPrefix')}: {video.author}
                </Tag>
                {video.studentId && (
                  <Tag style={{ margin: 0, borderColor: '#28509e', color: '#28509e' }}>
                    {t('studentIdLabel')}: {video.studentId}
                  </Tag>
                )}
                {video.className && (
                  <Tag style={{ margin: 0, borderColor: '#981f46', color: '#981f46' }}>
                    {t('classLabel')}: {video.className}
                  </Tag>
                )}
              </Space>

              <Title level={5} style={{ margin: '4px 0 0', color: '#981f46' }}>
                {t('summaryHeading')}
              </Title>
              <Paragraph style={{ margin: 0, color: '#1e293b', lineHeight: 1.6 }}>
                {video.summary}
              </Paragraph>
              {video.awardNote && (
                <Text strong style={{ color: '#981f46' }}>
                  {video.awardNote}
                </Text>
              )}
            </Space>
          </div>
        </div>
      )}
    </Modal>
  );
};
