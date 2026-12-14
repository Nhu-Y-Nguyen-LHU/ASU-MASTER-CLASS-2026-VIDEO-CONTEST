import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import enUS from 'antd/locale/en_US';
import viVN from 'antd/locale/vi_VN';
import {
  Badge,
  Button,
  Col,
  ConfigProvider,
  Empty,
  Input,
  Layout,
  Row,
  Select,
  Space,
  Tabs,
  Typography,
  message,
} from 'antd';
import {
  CrownOutlined,
  GlobalOutlined,
  LinkOutlined,
  PlusOutlined,
  SearchOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import {
  CONTEST_INFO,
  CONTEST_THEMES,
  INITIAL_VIDEOS,
  type ContestVideo,
  type ThemeId,
  type VideoRank,
} from './data/contestData';
import { VideoCard } from './components/VideoCard';
import { AddVideoModal } from './components/AddVideoModal';
import { VideoTheaterModal } from './components/VideoTheaterModal';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

const STORAGE_KEY = 'asu_vid_contest_custom_videos_v1';

const RANK_ORDER: Record<VideoRank, number> = {
  top1: 1,
  top2: 2,
  top3: 3,
  participant: 4,
};

export function App() {
  const { t, i18n } = useTranslation();
  const [activeTheme, setActiveTheme] = useState<ThemeId>(CONTEST_THEMES[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [theaterVideo, setTheaterVideo] = useState<ContestVideo | null>(null);
  const [customVideos, setCustomVideos] = useState<ContestVideo[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ContestVideo[]) : [];
    } catch {
      return [];
    }
  });

  const [messageApi, contextHolder] = message.useMessage();
  const currentLang = i18n.language === 'en' ? 'en' : 'vi';

  useEffect(() => {
    document.title = t('pageTitle');
    document.documentElement.lang = currentLang;
  }, [currentLang, t]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customVideos));
    } catch {
      // Ignore storage quota errors
    }
  }, [customVideos]);

  const allVideos = useMemo(
    () => [...INITIAL_VIDEOS, ...customVideos],
    [customVideos]
  );

  const customIds = useMemo(
    () => new Set(customVideos.map((v) => v.id)),
    [customVideos]
  );

  const handleAddVideo = (newVideo: ContestVideo) => {
    setCustomVideos((prev) => [newVideo, ...prev]);
    setActiveTheme(newVideo.themeId);
    setPlayingVideoId(null);
    setAddModalOpen(false);
    messageApi.success(t('addedSuccess'));
  };

  const handleOpenTheater = (video: ContestVideo) => {
    setPlayingVideoId(null);
    setTheaterVideo(video);
  };

  const handleDeleteCustomVideo = (id: string) => {
    if (playingVideoId === id) setPlayingVideoId(null);
    setCustomVideos((prev) => prev.filter((v) => v.id !== id));
    messageApi.info(t('deletedInfo'));
  };

  const tabItems = CONTEST_THEMES.map((theme) => {
    const themeVideos = allVideos.filter((v) => v.themeId === theme.id);
    const top3Videos = themeVideos
      .filter((v) => v.rank !== 'participant')
      .sort((a, b) => RANK_ORDER[a.rank] - RANK_ORDER[b.rank]);

    const normalizedQuery = searchTerm.trim().toLowerCase();
    const otherVideos = themeVideos
      .filter((v) => v.rank === 'participant')
      .filter((v) => {
        if (!normalizedQuery) return true;
        return (
          v.title.toLowerCase().includes(normalizedQuery) ||
          v.author.toLowerCase().includes(normalizedQuery) ||
          v.summary.toLowerCase().includes(normalizedQuery) ||
          (v.studentId?.toLowerCase().includes(normalizedQuery) ?? false)
        );
      });

    const themeTitle = t(`themes.${theme.id}.title`);

    return {
      key: theme.id,
      label: (
        <Space size={6}>
          <span>{themeTitle}</span>
          <Badge
            count={themeVideos.length}
            style={{
              backgroundColor: activeTheme === theme.id ? '#e1b441' : '#28509e',
              color: activeTheme === theme.id ? '#1a1a1a' : '#ffffff',
              fontWeight: 700,
              boxShadow: 'none',
            }}
          />
        </Space>
      ),
      children: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {/* KHỐI 1: VINH DANH TOP 3 */}
          <section aria-label={`${t('top3Title')} - ${themeTitle}`}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingBottom: 10,
                marginBottom: 18,
                borderBottom: '2px solid #e1b441',
              }}
            >
              <Space size={8} align="center">
                <TrophyOutlined style={{ fontSize: 20, color: '#e1b441' }} />
                <Title level={4} style={{ margin: 0, color: '#28509e', fontWeight: 800 }}>
                  {t('top3Title')}
                </Title>
              </Space>
              <Text type="secondary" style={{ fontSize: 13 }}>
                {theme.period}
              </Text>
            </div>

            {top3Videos.length > 0 ? (
              <Row gutter={[20, 20]} align="stretch">
                {top3Videos
                  .filter((v) => v.rank === 'top1')
                  .map((video) => (
                    <Col key={video.id} xs={24} lg={13}>
                      <VideoCard
                        video={video}
                        featured
                        isPlaying={playingVideoId === video.id}
                        onPlay={setPlayingVideoId}
                        isCustom={customIds.has(video.id)}
                        onExpand={handleOpenTheater}
                        onDelete={handleDeleteCustomVideo}
                      />
                    </Col>
                  ))}

                <Col xs={24} lg={11}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18, height: '100%', justifyContent: 'space-between' }}>
                    {top3Videos
                      .filter((v) => v.rank !== 'top1')
                      .map((video) => (
                        <VideoCard
                          key={video.id}
                          video={video}
                          isPlaying={playingVideoId === video.id}
                          onPlay={setPlayingVideoId}
                          isCustom={customIds.has(video.id)}
                          onExpand={handleOpenTheater}
                          onDelete={handleDeleteCustomVideo}
                        />
                      ))}
                  </div>
                </Col>
              </Row>
            ) : (
              <Empty description={t('emptyTop3')} />
            )}
          </section>

          {/* KHỐI 2: CÁC VIDEO THAM DỰ */}
          <section aria-label={`${t('otherVideosTitle')} - ${themeTitle}`}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingBottom: 10,
                marginBottom: 18,
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <Title level={4} style={{ margin: 0, color: '#1e293b', fontWeight: 700 }}>
                {t('otherVideosTitle')} ({otherVideos.length})
              </Title>

              <Input
                allowClear
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                prefix={<SearchOutlined style={{ color: '#64748b' }} />}
                placeholder={t('searchPlaceholder')}
                style={{ width: 250, maxWidth: '100%' }}
              />
            </div>

            {otherVideos.length > 0 ? (
              <Row gutter={[20, 20]}>
                {otherVideos.map((video, idx) => (
                  <Col key={video.id} xs={24} md={12}>
                    <VideoCard
                      video={video}
                      indexLabel={`#${String(idx + 1).padStart(2, '0')}`}
                      isPlaying={playingVideoId === video.id}
                      onPlay={setPlayingVideoId}
                      isCustom={customIds.has(video.id)}
                      onExpand={handleOpenTheater}
                      onDelete={handleDeleteCustomVideo}
                    />
                  </Col>
                ))}
              </Row>
            ) : (
              <Empty description={t('emptyOther')} />
            )}
          </section>
        </div>
      ),
    };
  });

  return (
    <ConfigProvider
      locale={currentLang === 'en' ? enUS : viVN}
      theme={{
        token: {
          colorPrimary: '#28509e',
          colorError: '#981f46',
          colorWarning: '#e1b441',
          colorBgBase: '#ffffff',
          fontFamily: "'Be Vietnam Pro', sans-serif",
          borderRadius: 8,
        },
      }}
    >
      {contextHolder}
      <Layout style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        {/* HEADER TỐI GIẢN */}
        <Header
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            height: 'auto',
            lineHeight: 'normal',
            padding: '10px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 1160,
              margin: '0 auto',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <a
              href={CONTEST_INFO.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <img
                src={`${import.meta.env.BASE_URL}pba-lhu-logo.png`}
                alt={t('headerOrg')}
                style={{
                  height: 38,
                  width: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />
            </a>

            <Space wrap size={8}>
              <Select
                aria-label={t('langLabel')}
                value={currentLang}
                onChange={(lng) => void i18n.changeLanguage(lng)}
                suffixIcon={<GlobalOutlined style={{ color: '#28509e' }} />}
                style={{ width: 122 }}
                options={[
                  { value: 'vi', label: 'Tiếng Việt' },
                  { value: 'en', label: 'English' },
                ]}
              />
              <Button
                icon={<LinkOutlined />}
                href={CONTEST_INFO.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#28509e', borderColor: '#cbd5e1', fontWeight: 600 }}
              >
                {t('rulesBtn')}
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setAddModalOpen(true)}
                style={{
                  backgroundColor: '#e1b441',
                  borderColor: '#e1b441',
                  color: '#1a1a1a',
                  fontWeight: 700,
                }}
              >
                {t('embedBtn')}
              </Button>
            </Space>
          </div>
        </Header>

        {/* BANNER VINH DANH VỚI BIỂU TƯỢNG PODIUM */}
        <section
          aria-label="Banner vinh danh cuộc thi"
          style={{
            backgroundColor: '#28509e',
            borderBottom: '5px solid #e1b441',
            padding: '28px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 1160,
              margin: '0 auto',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <Text
                style={{
                  color: '#e1b441',
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  display: 'block',
                  marginBottom: 6,
                }}
              >
                {t('eyebrow')}
              </Text>
              <Title
                level={1}
                style={{
                  color: '#ffffff',
                  margin: '0 0 6px',
                  fontSize: 'clamp(24px, 3vw, 34px)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                {t('bannerTitle')}
              </Title>
              <Text style={{ color: '#ffffff', opacity: 0.9, fontSize: 14.5 }}>
                {t('bannerSub')}
              </Text>
            </div>

            {/* Biểu tượng bục vinh danh 2 - 1 - 3 */}
            <div
              aria-hidden="true"
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 8,
                height: 82,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 52,
                  backgroundColor: '#ffffff',
                  color: '#28509e',
                  border: '2px solid #0f172a',
                  boxShadow: '3px 3px 0 #0f172a',
                  borderRadius: '6px 6px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 17,
                }}
              >
                2
              </div>
              <div
                style={{
                  width: 56,
                  height: 76,
                  backgroundColor: '#e1b441',
                  color: '#0f172a',
                  border: '2px solid #0f172a',
                  boxShadow: '4px 4px 0 #0f172a',
                  borderRadius: '6px 6px 0 0',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 20,
                }}
              >
                <CrownOutlined style={{ fontSize: 15, marginBottom: 2 }} />
                1
              </div>
              <div
                style={{
                  width: 48,
                  height: 40,
                  backgroundColor: '#981f46',
                  color: '#ffffff',
                  border: '2px solid #0f172a',
                  boxShadow: '3px 3px 0 #0f172a',
                  borderRadius: '6px 6px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 17,
                }}
              >
                3
              </div>
            </div>
          </div>
        </section>

        {/* NỘI DUNG CHÍNH: 4 TAB CHỦ ĐỀ */}
        <Content style={{ padding: '24px 24px 48px' }}>
          <div style={{ maxWidth: 1160, margin: '0 auto' }}>
            <Tabs
              className="contest-tabs"
              activeKey={activeTheme}
              destroyOnHidden
              onChange={(key) => {
                setPlayingVideoId(null);
                setActiveTheme(key as ThemeId);
                setSearchTerm('');
              }}
              items={tabItems}
              size="large"
            />
          </div>
        </Content>

        {/* FOOTER */}
        <Footer
          style={{
            backgroundColor: '#28509e',
            color: '#ffffff',
            borderTop: '4px solid #e1b441',
            textAlign: 'center',
            padding: '16px 24px',
          }}
        >
          <Text style={{ color: '#ffffff', fontWeight: 600, fontSize: 13 }}>
            {t('footerSubtitle')}
          </Text>
        </Footer>

        <AddVideoModal
          open={addModalOpen}
          defaultThemeId={activeTheme}
          onCancel={() => setAddModalOpen(false)}
          onAdd={handleAddVideo}
        />

        <VideoTheaterModal
          video={theaterVideo}
          onClose={() => setTheaterVideo(null)}
        />
      </Layout>
    </ConfigProvider>
  );
}

export default App;
