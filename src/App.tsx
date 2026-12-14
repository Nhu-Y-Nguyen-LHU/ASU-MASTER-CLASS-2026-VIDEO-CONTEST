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
  Tag,
  Typography,
  message,
} from 'antd';
import {
  CalendarOutlined,
  CrownOutlined,
  GlobalOutlined,
  LinkOutlined,
  PlusOutlined,
  SearchOutlined,
  TrophyOutlined,
  VideoCameraOutlined,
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
const { Title, Paragraph, Text } = Typography;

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
    const themeSubtitle = t(`themes.${theme.id}.subtitle`);
    const themeOrderLabel = t(`themes.${theme.id}.orderLabel`);
    const themeDescription = t(`themes.${theme.id}.description`);
    const themePart1 = t(`themes.${theme.id}.focusPart1`);
    const themePart2 = t(`themes.${theme.id}.focusPart2`);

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
          {/* Thông tin chủ đề tối giản */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #28509e',
              borderRadius: 10,
              padding: '20px 24px',
            }}
          >
            <Row gutter={[24, 16]} align="middle">
              <Col xs={24} lg={14}>
                <Space size={8} wrap style={{ marginBottom: 8 }}>
                  <Tag
                    style={{
                      margin: 0,
                      backgroundColor: '#28509e',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 700,
                    }}
                  >
                    {themeOrderLabel}
                  </Tag>
                  <Tag
                    icon={<CalendarOutlined />}
                    style={{
                      margin: 0,
                      backgroundColor: '#f1f5f9',
                      color: '#1e293b',
                      border: 'none',
                      fontWeight: 600,
                    }}
                  >
                    {theme.period}
                  </Tag>
                </Space>
                <Title level={3} style={{ margin: '0 0 2px', color: '#28509e' }}>
                  {themeTitle}
                </Title>
                <Text style={{ display: 'block', color: '#981f46', fontWeight: 600, marginBottom: 8 }}>
                  {themeSubtitle}
                </Text>
                <Paragraph style={{ margin: 0, color: '#475569' }}>
                  {themeDescription}
                </Paragraph>
              </Col>
              <Col xs={24} lg={10}>
                <div style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.65 }}>
                  <Text strong style={{ color: '#28509e', display: 'block', marginBottom: 4 }}>
                    {t('contentReq')}
                  </Text>
                  <div>• <strong>{t('part1')}:</strong> {themePart1}</div>
                  <div>• <strong>{t('part2')}:</strong> {themePart2}</div>
                </div>
              </Col>
            </Row>
          </div>

          {/* KHỐI 1: VINH DANH TOP 3 */}
          <section aria-label={`${t('top3Title')} - ${themeTitle}`}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingBottom: 12,
                marginBottom: 18,
                borderBottom: '2px solid #e1b441',
              }}
            >
              <Space size={10} align="center">
                <TrophyOutlined style={{ fontSize: 22, color: '#e1b441' }} />
                <Title level={4} style={{ margin: 0, color: '#28509e' }}>
                  {t('top3Title')}
                </Title>
              </Space>
              <Tag
                style={{
                  margin: 0,
                  backgroundColor: '#e1b441',
                  color: '#1a1a1a',
                  border: 'none',
                  fontWeight: 700,
                  padding: '4px 12px',
                  fontSize: 12.5,
                }}
              >
                {t('top1PrizeTag')}
              </Tag>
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

          {/* KHỐI 2: CÁC VIDEO THAM DỰ KHÁC */}
          <section aria-label={`${t('otherVideosTitle', { count: otherVideos.length })} - ${themeTitle}`}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingBottom: 12,
                marginBottom: 18,
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <Space size={10} align="center">
                <VideoCameraOutlined style={{ fontSize: 19, color: '#28509e' }} />
                <Title level={4} style={{ margin: 0, color: '#1e293b' }}>
                  {t('otherVideosTitle', { count: otherVideos.length })}
                </Title>
              </Space>

              <Input
                allowClear
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                prefix={<SearchOutlined style={{ color: '#64748b' }} />}
                placeholder={t('searchPlaceholder')}
                style={{ width: 280, maxWidth: '100%' }}
              />
            </div>

            {otherVideos.length > 0 ? (
              <Row gutter={[20, 20]}>
                {otherVideos.map((video) => (
                  <Col key={video.id} xs={24} sm={12} lg={8}>
                    <VideoCard
                      video={video}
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
        {/* THANH ĐƠN VỊ TỔ CHỨC */}
        <Header
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            height: 'auto',
            lineHeight: 'normal',
            padding: '12px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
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
                  height: 42,
                  width: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />
            </a>

            <Space wrap>
              <Select
                aria-label={t('langLabel')}
                value={currentLang}
                onChange={(lng) => void i18n.changeLanguage(lng)}
                suffixIcon={<GlobalOutlined style={{ color: '#28509e' }} />}
                style={{ width: 132 }}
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
                style={{
                  color: '#28509e',
                  borderColor: '#cbd5e1',
                  fontWeight: 600,
                }}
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

        {/* BANNER VINH DANH ĐẦU TRANG */}
        <section
          aria-label="Banner vinh danh cuộc thi"
          style={{
            backgroundColor: '#28509e',
            borderBottom: '5px solid #e1b441',
            padding: '32px 24px',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <Space size={8} wrap style={{ marginBottom: 10 }}>
              <Tag
                icon={<CrownOutlined />}
                style={{
                  margin: 0,
                  backgroundColor: '#e1b441',
                  color: '#1a1a1a',
                  border: 'none',
                  fontWeight: 800,
                }}
              >
                {t('goldBadge')}
              </Tag>
              <Tag
                style={{
                  margin: 0,
                  backgroundColor: '#981f46',
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 700,
                }}
              >
                {t('poweredBy')}
              </Tag>
            </Space>

            <Title
              level={1}
              style={{
                color: '#ffffff',
                margin: '0 0 8px',
                fontSize: 'clamp(24px, 3.2vw, 36px)',
                fontWeight: 800,
                lineHeight: 1.25,
              }}
            >
              {t('bannerTitle')}
            </Title>

            <Paragraph
              style={{
                color: '#ffffff',
                fontSize: 15,
                margin: '0 0 14px',
                maxWidth: 760,
                opacity: 0.92,
              }}
            >
              {t('bannerDesc')}
            </Paragraph>

            <Space size={16} wrap style={{ color: '#e1b441', fontSize: 13.5, fontWeight: 600 }}>
              <span>{t('statsThemes')}</span>
              <span>•</span>
              <span>{t('statsVideos', { count: allVideos.length })}</span>
              <span>•</span>
              <span>{t('statsTop1')}</span>
            </Space>
          </div>
        </section>

        {/* NỘI DUNG CHÍNH: TABS THEO 4 CHỦ ĐỀ */}
        <Content style={{ padding: '28px 24px 48px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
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
            padding: '18px 24px',
          }}
        >
          <Text style={{ color: '#ffffff', fontWeight: 600, display: 'block' }}>
            {t('footerSubtitle')}
          </Text>
        </Footer>

        {/* MODAL NHÚNG LINK YOUTUBE */}
        <AddVideoModal
          open={addModalOpen}
          defaultThemeId={activeTheme}
          onCancel={() => setAddModalOpen(false)}
          onAdd={handleAddVideo}
        />

        {/* MODAL XEM VIDEO MÀN HÌNH LỚN */}
        <VideoTheaterModal
          video={theaterVideo}
          onClose={() => setTheaterVideo(null)}
        />
      </Layout>
    </ConfigProvider>
  );
}

export default App;
