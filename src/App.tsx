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
              <Row gutter={[20, 20]}>
                {top3Videos.map((video) => {
                  const isTop1 = video.rank === 'top1';
                  return (
                    <Col key={video.id} xs={24} md={isTop1 ? 24 : 12}>
                      <VideoCard
                        video={video}
                        featured={isTop1}
                        isPlaying={playingVideoId === video.id}
                        onPlay={setPlayingVideoId}
                        isCustom={customIds.has(video.id)}
                        onExpand={handleOpenTheater}
                        onDelete={handleDeleteCustomVideo}
                      />
                    </Col>
                  );
                })}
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
                  <Col key={video.id} xs={24} sm={12} lg={8}>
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
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}logo-truong.png`}
                alt="Trường Đại học Lạc Hồng"
                style={{ height: 42, width: 'auto', display: 'block', objectFit: 'contain' }}
              />
              <span style={{ width: 1, height: 28, backgroundColor: '#cbd5e1' }} />
              <img
                src={`${import.meta.env.BASE_URL}logo-khoa.png`}
                alt="Khoa Công nghệ Thông tin"
                style={{ height: 42, width: 'auto', display: 'block', objectFit: 'contain' }}
              />
              <span style={{ width: 1, height: 28, backgroundColor: '#cbd5e1' }} />
              <img
                src={`${import.meta.env.BASE_URL}logo-clb.png`}
                alt="CLB Tiếng Anh Khoa CNTT"
                style={{ height: 42, width: 'auto', display: 'block', objectFit: 'contain' }}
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

        {/* BANNER VINH DANH LAYOUT 3 CỘT: SPEAK UP | HALL OF FAME | CUỘN PHIM */}
        <section
          aria-label="Banner vinh danh cuộc thi"
          style={{
            backgroundColor: '#28509e',
            borderBottom: '5px solid #e1b441',
            padding: '24px 24px',
          }}
        >
          <div style={{ maxWidth: 1160, margin: '0 auto' }}>
            <Row gutter={[24, 20]} align="middle">
              {/* CỘT TRÁI: ẢNH SPEAK UP */}
              <Col xs={24} md={6} style={{ display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #0f172a',
                    boxShadow: '5px 5px 0 #e1b441',
                    borderRadius: 12,
                    padding: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}speak-up.png`}
                    alt="Speak Up"
                    style={{
                      maxHeight: 128,
                      width: 'auto',
                      maxWidth: '100%',
                      display: 'block',
                      objectFit: 'contain',
                    }}
                  />
                </div>
              </Col>

              {/* CỘT GIỮA: HALL OF FAME */}
              <Col xs={24} md={12} style={{ textAlign: 'center' }}>
                <Text
                  style={{
                    color: '#e1b441',
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  {t('eyebrow')}
                </Text>
                <div
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#e1b441',
                    color: '#0f172a',
                    fontWeight: 900,
                    fontSize: 12,
                    letterSpacing: 2,
                    padding: '3px 12px',
                    borderRadius: 4,
                    marginBottom: 8,
                  }}
                >
                  HALL OF FAME
                </div>
                <Title
                  level={1}
                  style={{
                    color: '#ffffff',
                    margin: '0 0 6px',
                    fontSize: 'clamp(22px, 2.8vw, 32px)',
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {t('bannerTitle')}
                </Title>
                <Text style={{ color: '#ffffff', opacity: 0.92, fontSize: 14 }}>
                  {t('bannerSub')}
                </Text>
              </Col>

              {/* CỘT PHẢI: HIỆU ỨNG CUỘN PHIM VIDEO */}
              <Col xs={24} md={6} style={{ display: 'flex', justifyContent: 'center' }}>
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: '#0f172a',
                    border: '2px solid #e1b441',
                    boxShadow: '5px 5px 0 #981f46',
                    borderRadius: 12,
                    padding: '12px 14px',
                    width: '100%',
                    maxWidth: 230,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 10,
                    overflow: 'hidden',
                  }}
                >
                  {/* Cuộn phim xoay */}
                  <svg
                    className="film-reel-spin"
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    fill="none"
                  >
                    <circle cx="32" cy="32" r="29" fill="#28509e" stroke="#e1b441" strokeWidth="3" />
                    <circle cx="32" cy="32" r="8" fill="#e1b441" />
                    <circle cx="32" cy="13" r="5" fill="#ffffff" />
                    <circle cx="32" cy="51" r="5" fill="#ffffff" />
                    <circle cx="15.5" cy="22.5" r="5" fill="#ffffff" />
                    <circle cx="48.5" cy="41.5" r="5" fill="#ffffff" />
                    <circle cx="15.5" cy="41.5" r="5" fill="#ffffff" />
                    <circle cx="48.5" cy="22.5" r="5" fill="#ffffff" />
                  </svg>

                  {/* Dải cuộn phim chạy */}
                  <div
                    style={{
                      width: '100%',
                      overflow: 'hidden',
                      borderTop: '2px dashed #e1b441',
                      borderBottom: '2px dashed #e1b441',
                      padding: '5px 0',
                      backgroundColor: '#1e293b',
                    }}
                  >
                    <div className="film-strip-track" style={{ gap: 6 }}>
                      {['01', '02', '03', 'ASU', 'LHU', '01', '02', '03', 'ASU', 'LHU'].map(
                        (item, i) => (
                          <span
                            key={`${item}-${i}`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              minWidth: 34,
                              height: 22,
                              backgroundColor: i % 2 === 0 ? '#e1b441' : '#981f46',
                              color: i % 2 === 0 ? '#0f172a' : '#ffffff',
                              fontWeight: 800,
                              fontSize: 10,
                              borderRadius: 3,
                            }}
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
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
