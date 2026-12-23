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
  RightCircleFilled,
  SearchOutlined,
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
import { Top3Podium } from './components/Top3Podium';
import { AddVideoModal } from './components/AddVideoModal';
import { VideoTheaterModal } from './components/VideoTheaterModal';

const { Content, Footer } = Layout;
const { Title, Text } = Typography;

const STORAGE_KEY = 'asu_vid_contest_custom_videos_v1';

const PODIUM_ORDER: Record<VideoRank, number> = {
  top2: 1,
  top1: 2,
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
      .sort((a, b) => PODIUM_ORDER[a.rank] - PODIUM_ORDER[b.rank]);

    const themeTitle = t(`themes.${theme.id}.title`);

    return {
      key: theme.id,
      label: (
        <Space size={8} align="center">
          <span>{themeTitle}</span>
          <Badge
            count={themeVideos.length}
            style={{
              backgroundColor: activeTheme === theme.id ? '#e1b441' : '#e2e8f0',
              color: activeTheme === theme.id ? '#1a1a1a' : '#28509e',
              fontWeight: 800,
              boxShadow: 'none',
            }}
          />
          <RightCircleFilled
            style={{
              fontSize: 16,
              color: activeTheme === theme.id ? '#e1b441' : '#28509e',
            }}
          />
        </Space>
      ),
      children: (
        <section aria-label={`${t('top3Title')} - ${themeTitle}`}>
          {top3Videos.length > 0 ? (
            <Top3Podium
              videos={top3Videos}
              playingVideoId={playingVideoId}
              onPlay={setPlayingVideoId}
              onExpand={handleOpenTheater}
            />
          ) : (
            <Empty description={t('emptyTop3')} />
          )}
        </section>
      ),
    };
  });

  const activeThemeObj =
    CONTEST_THEMES.find((th) => th.id === activeTheme) ?? CONTEST_THEMES[0];
  const activeOtherVideos = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    return allVideos
      .filter((v) => v.themeId === activeTheme && v.rank === 'participant')
      .filter((v) => {
        if (!normalizedQuery) return true;
        return (
          v.title.toLowerCase().includes(normalizedQuery) ||
          v.author.toLowerCase().includes(normalizedQuery) ||
          v.summary.toLowerCase().includes(normalizedQuery) ||
          (v.studentId?.toLowerCase().includes(normalizedQuery) ?? false)
        );
      });
  }, [allVideos, activeTheme, searchTerm]);

  return (
    <ConfigProvider
      locale={currentLang === 'en' ? enUS : viVN}
      theme={{
        token: {
          colorPrimary: '#28509e',
          colorError: '#981f46',
          colorWarning: '#e1b441',
          colorBgBase: '#ffffff',
          fontFamily: "'Baloo 2', 'Nunito', sans-serif",
          borderRadius: 10,
        },
      }}
    >
      {contextHolder}
      <Layout style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        {/* UNIFIED SKY-BLUE HERO HEADER (GỌN VỪA 1 MÀN HÌNH) */}
        <section
          aria-label="Header vinh danh cuộc thi"
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#5cb3f6',
            padding: '12px 24px 128px',
          }}
        >
          {/* Mây trắng & dải cuộn phim chéo + dải sóng vàng/đỏ/xanh */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            {/* Mây trắng mềm chuyển động */}
            <g className="cloud-drift">
              <circle cx="130" cy="110" r="95" fill="#ffffff" opacity="0.22" />
              <circle cx="240" cy="80" r="70" fill="#ffffff" opacity="0.18" />
              <circle cx="620" cy="95" r="110" fill="#ffffff" opacity="0.2" />
              <circle cx="1050" cy="85" r="95" fill="#ffffff" opacity="0.22" />
              <circle cx="1340" cy="130" r="105" fill="#ffffff" opacity="0.18" />
            </g>

            {/* Dải cuộn phim chéo chuyển động */}
            <g className="film-diagonal-float">
              <g opacity="0.34" transform="rotate(-24 1150 140)">
                <rect x="780" y="60" width="820" height="58" rx="6" fill="#28509e" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => (
                  <rect
                    key={`f1-${idx}`}
                    x={800 + idx * 66}
                    y="71"
                    width="46"
                    height="36"
                    rx="4"
                    fill="#ffffff"
                    opacity="0.78"
                  />
                ))}
              </g>
              <g opacity="0.24" transform="rotate(-14 1180 230)">
                <rect x="820" y="195" width="760" height="44" rx="4" fill="#28509e" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((idx) => (
                  <rect
                    key={`f2-${idx}`}
                    x={838 + idx * 66}
                    y="204"
                    width="44"
                    height="26"
                    rx="3"
                    fill="#ffffff"
                    opacity="0.72"
                  />
                ))}
              </g>
              <g opacity="0.22" transform="rotate(-18 140 210)">
                <rect x="-80" y="185" width="380" height="46" rx="4" fill="#28509e" />
                {[0, 1, 2, 3, 4].map((idx) => (
                  <rect
                    key={`f3-${idx}`}
                    x={-60 + idx * 72}
                    y="194"
                    width="48"
                    height="28"
                    rx="3"
                    fill="#ffffff"
                    opacity="0.75"
                  />
                ))}
              </g>
            </g>

          </svg>

          {/* 3 dải sóng vàng - đỏ mận - xanh uốn lượn mềm mại bằng Cubic Bezier */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: 152,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <path d="M0,18 C420,118 980,96 1440,12 L1440,160 L0,160 Z" fill="#e1b441" />
            <path d="M0,44 C440,136 990,118 1440,38 L1440,160 L0,160 Z" fill="#981f46" />
            <path d="M0,72 C460,152 1000,138 1440,66 L1440,160 L0,160 Z" fill="#28509e" />
            <path d="M0,104 C480,162 1020,154 1440,98 L1440,160 L0,160 Z" fill="#f8fafc" />
          </svg>

          <div style={{ maxWidth: 1260, margin: '0 auto', position: 'relative', zIndex: 2 }}>
            {/* KHỐI HEADER NỔI BẬT RIÊNG BIỆT */}
            <div
              style={{
                backgroundColor: 'rgba(40, 80, 158, 0.24)',
                border: '2px solid rgba(255, 255, 255, 0.55)',
                borderRadius: 22,
                padding: '12px 20px 16px',
                boxShadow: '0 8px 24px rgba(15, 35, 80, 0.14)',
              }}
            >
              {/* HÀNG TRÊN: 2 VIÊN THUỐC TRẮNG NỔI (3 LOGO TRÁI | NGÔN NGỮ + THỂ LỆ + NHÚNG VIDEO PHẢI) */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 10,
              }}
            >
              {/* Pill 3 Logo */}
              <a
                href={CONTEST_INFO.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  backgroundColor: '#ffffff',
                  padding: '8px 18px',
                  borderRadius: 999,
                  boxShadow: '0 4px 14px rgba(15, 35, 80, 0.14)',
                  flexWrap: 'wrap',
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}logo-truong.png`}
                  alt="Trường Đại học Lạc Hồng"
                  style={{ height: 34, width: 'auto', display: 'block', objectFit: 'contain' }}
                />
                <span style={{ width: 1, height: 24, backgroundColor: '#cbd5e1' }} />
                <img
                  src={`${import.meta.env.BASE_URL}logo-khoa.png`}
                  alt="Khoa Công nghệ Thông tin"
                  style={{ height: 34, width: 'auto', display: 'block', objectFit: 'contain' }}
                />
                <span style={{ width: 1, height: 24, backgroundColor: '#cbd5e1' }} />
                <img
                  src={`${import.meta.env.BASE_URL}logo-clb.png`}
                  alt="CLB Tiếng Anh Khoa CNTT"
                  style={{ height: 34, width: 'auto', display: 'block', objectFit: 'contain' }}
                />
              </a>

              {/* Pill Ngôn ngữ + Thể lệ + Nhúng Video */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  backgroundColor: '#ffffff',
                  padding: '5px 6px 5px 12px',
                  borderRadius: 999,
                  border: '1.5px solid #28509e',
                  boxShadow: '0 4px 14px rgba(15, 35, 80, 0.14)',
                  flexWrap: 'wrap',
                }}
              >
                <Select
                  aria-label={t('langLabel')}
                  variant="borderless"
                  value={currentLang}
                  onChange={(lng) => void i18n.changeLanguage(lng)}
                  suffixIcon={<GlobalOutlined style={{ color: '#28509e', fontSize: 15 }} />}
                  style={{ width: 108, fontWeight: 700 }}
                  options={[
                    { value: 'vi', label: 'Tiếng Việt' },
                    { value: 'en', label: 'English' },
                  ]}
                />
                <span style={{ width: 1, height: 20, backgroundColor: '#cbd5e1' }} />
                <Button
                  type="text"
                  icon={<LinkOutlined />}
                  href={CONTEST_INFO.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#1e293b', fontWeight: 700, padding: '4px 10px' }}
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
                    color: '#0f172a',
                    fontWeight: 800,
                    borderRadius: 999,
                    padding: '4px 16px',
                  }}
                >
                  {t('embedBtn')}
                </Button>
              </div>
            </div>

            {/* HÀNG CHÍNH: SPEAK UP ĐỘNG NỔI BẬT | HALL OF FAME & VIDEO SHOWCASE 3D ĐỘNG */}
            <Row gutter={[16, 12]} align="middle">
              <Col xs={24} md={7} style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}speak-up.png`}
                    alt="Speak Up"
                    className="speakup-tilt"
                    style={{
                      maxHeight: 112,
                      width: 'auto',
                      maxWidth: '100%',
                      display: 'block',
                      objectFit: 'contain',
                      filter:
                        'drop-shadow(0 0 3px #ffffff) drop-shadow(0 0 3px #ffffff) drop-shadow(0 6px 0 #1e428a)',
                    }}
                  />
                  <svg
                    aria-hidden="true"
                    className="burst-pulse"
                    width="30"
                    height="30"
                    viewBox="0 0 36 36"
                    style={{ position: 'absolute', top: -6, right: -10, pointerEvents: 'none' }}
                  >
                    <path d="M6,26 L16,10" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                    <path d="M14,30 L28,18" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                    <path d="M2,18 L8,6" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              </Col>

              <Col xs={24} md={17} style={{ textAlign: 'center' }}>
                <div className="hall-float" style={{ display: 'inline-block', position: 'relative' }}>
                  <svg
                    aria-hidden="true"
                    className="burst-pulse"
                    width="36"
                    height="36"
                    viewBox="0 0 44 44"
                    style={{ position: 'absolute', top: -8, right: -20, pointerEvents: 'none' }}
                  >
                    <path d="M8,30 L22,10" stroke="#e1b441" strokeWidth="5" strokeLinecap="round" />
                    <path d="M16,36 L36,22" stroke="#e1b441" strokeWidth="5" strokeLinecap="round" />
                    <path d="M4,18 L12,4" stroke="#e1b441" strokeWidth="5" strokeLinecap="round" />
                  </svg>

                  <Title
                    level={1}
                    className="cartoon-title-3d"
                    style={{
                      margin: 0,
                      fontSize: 'clamp(28px, 4.2vw, 50px)',
                      fontWeight: 800,
                      lineHeight: 1.02,
                      letterSpacing: 0.6,
                    }}
                  >
                    HALL OF FAME{' '}
                    <span className="cartoon-amp-3d">&amp;</span>
                    <br />
                    VIDEO SHOWCASE
                  </Title>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 460 28"
                    style={{
                      width: '84%',
                      maxWidth: 400,
                      height: 16,
                      display: 'block',
                      margin: '4px auto 0',
                    }}
                  >
                    <path
                      d="M14,20 Q230,2 446,20"
                      fill="none"
                      stroke="#e1b441"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </Col>
            </Row>
            </div>
            {/* TABS & TOP 3 PODIUM ĐƯỢC NHÍCH XUỐNG THOÁNG RỘNG */}
            <div style={{ marginTop: 22 }}>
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
          </div>
        </section>

        {/* KHỐI VIDEO THAM DỰ PHÍA DƯỚI */}
        <Content style={{ padding: '24px 24px 48px', position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: 1260, margin: '0 auto' }}>
            <section aria-label={`${t('otherVideosTitle')} - ${t(`themes.${activeThemeObj.id}.title`)}`}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  paddingBottom: 12,
                  marginBottom: 20,
                  borderBottom: '2px solid #dbeafe',
                }}
              >
                <Title level={4} style={{ margin: 0, color: '#28509e', fontWeight: 800 }}>
                  {t('otherVideosTitle')} ({activeOtherVideos.length})
                </Title>

                <Input
                  allowClear
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  prefix={<SearchOutlined style={{ color: '#28509e' }} />}
                  placeholder={t('searchPlaceholder')}
                  style={{ width: 260, maxWidth: '100%', borderRadius: 999 }}
                />
              </div>

              {activeOtherVideos.length > 0 ? (
                <Row gutter={[20, 20]}>
                  {activeOtherVideos.map((video, idx) => (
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
