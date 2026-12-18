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

const { Content, Footer } = Layout;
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
          fontFamily: "'Baloo 2', 'Nunito', sans-serif",
          borderRadius: 10,
        },
      }}
    >
      {contextHolder}
      <Layout style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
        {/* UNIFIED SKY-BLUE HERO HEADER (NHƯ ẢNH MẪU) */}
        <section
          aria-label="Header vinh danh cuộc thi"
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#5cb3f6',
            padding: '18px 24px 68px',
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

            {/* Dải sóng vàng - đỏ mận - xanh ở đáy banner */}
            <path d="M0,260 Q360,335 760,320 T1440,285 L1440,360 L0,360 Z" fill="#e1b441" />
            <path d="M0,282 Q380,348 790,330 T1440,305 L1440,360 L0,360 Z" fill="#981f46" />
            <path d="M0,305 Q400,358 820,340 T1440,322 L1440,360 L0,360 Z" fill="#28509e" />
            <path d="M0,336 Q420,360 860,350 T1440,342 L1440,360 L0,360 Z" fill="#f8fafc" />
          </svg>

          <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
            {/* HÀNG TRÊN: 2 VIÊN THUỐC TRẮNG NỔI (3 LOGO TRÁI | NGÔN NGỮ + THỂ LỆ + NHÚNG VIDEO PHẢI) */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 24,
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
            <Row gutter={[20, 20]} align="middle">
              <Col xs={24} md={7} style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}speak-up.png`}
                    alt="Speak Up"
                    className="speakup-tilt"
                    style={{
                      maxHeight: 175,
                      width: 'auto',
                      maxWidth: '100%',
                      display: 'block',
                      objectFit: 'contain',
                      filter:
                        'drop-shadow(0 0 3px #ffffff) drop-shadow(0 0 3px #ffffff) drop-shadow(0 8px 0 #1e428a)',
                    }}
                  />
                  {/* Tia sáng vàng nhấp nháy bên cạnh Speak Up */}
                  <svg
                    aria-hidden="true"
                    className="burst-pulse"
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    style={{ position: 'absolute', top: -8, right: -12, pointerEvents: 'none' }}
                  >
                    <path d="M6,26 L16,10" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                    <path d="M14,30 L28,18" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                    <path d="M2,18 L8,6" stroke="#e1b441" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              </Col>

              <Col xs={24} md={17} style={{ textAlign: 'center' }}>
                <div className="hall-float" style={{ display: 'inline-block', position: 'relative' }}>
                  {/* Tia sáng vàng nhấp nháy cạnh chữ HALL OF FAME */}
                  <svg
                    aria-hidden="true"
                    className="burst-pulse"
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    style={{ position: 'absolute', top: -10, right: -26, pointerEvents: 'none' }}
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
                      fontSize: 'clamp(40px, 5.8vw, 74px)',
                      fontWeight: 800,
                      lineHeight: 1.02,
                      letterSpacing: 0.8,
                    }}
                  >
                    HALL OF FAME{' '}
                    <span className="cartoon-amp-3d">&amp;</span>
                    <br />
                    VIDEO SHOWCASE
                  </Title>

                  {/* Đường cong vàng dưới tiêu đề */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 460 28"
                    style={{
                      width: '88%',
                      maxWidth: 500,
                      height: 24,
                      display: 'block',
                      margin: '8px auto 0',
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
        </section>

        {/* NỘI DUNG CHÍNH: 4 TAB CHỦ ĐỀ */}
        <Content style={{ padding: '0 24px 48px', marginTop: -22, position: 'relative', zIndex: 3 }}>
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
