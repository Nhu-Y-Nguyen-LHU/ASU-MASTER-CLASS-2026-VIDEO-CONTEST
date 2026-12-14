import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const LANGUAGE_STORAGE_KEY = 'asu_vid_contest_lang';

const savedLanguage = (() => {
  try {
    const lang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return lang === 'en' || lang === 'vi' ? lang : 'vi';
  } catch {
    return 'vi';
  }
})();

export const resources = {
  vi: {
    translation: {
      pageTitle: 'Vinh Danh ASU Video Master Class 2026 | LHU × ASU',
      headerOrg: 'LHU × ASU Master Class',
      rulesBtn: 'Thể lệ',
      embedBtn: 'Nhúng Video',
      langLabel: 'Ngôn ngữ',
      eyebrow: 'LHU × ASU MASTER CLASS 2026',
      bannerTitle: 'VINH DANH TÁC PHẨM XUẤT SẮC',
      bannerSub: 'Khoa Công nghệ Thông tin — Trường Đại học Lạc Hồng',
      footerSubtitle: 'Khoa CNTT — Đại học Lạc Hồng × Arizona State University',
      top3Title: 'Vinh danh Top 3',
      otherVideosTitle: 'Các video tham dự',
      searchPlaceholder: 'Tìm tên, MSSV, tiêu đề...',
      emptyTop3: 'Chưa có video Top 3',
      emptyOther: 'Chưa có video tham dự phù hợp',
      play: 'Phát',
      expand: 'Phóng to',
      delete: 'Xóa',
      seeMore: 'Xem thêm',
      invalidYoutube: 'Link YouTube chưa hợp lệ',
      cannotPlay: 'Không thể phát link YouTube này.',
      authorPrefix: 'Thực hiện',
      studentIdLabel: 'MSSV',
      classLabel: 'Lớp',
      summaryHeading: 'Mô tả video',
      addedSuccess: 'Đã nhúng video vào danh sách!',
      deletedInfo: 'Đã xóa video.',
      ranks: {
        top1: '01 • QUÁN QUÂN',
        top2: '02 • Á QUÂN',
        top3: '03 • QUÝ QUÂN',
        participant: '',
      },
      modal: {
        title: 'Nhúng Video YouTube',
        okText: 'Lưu',
        cancelText: 'Hủy',
        themeLabel: 'Chủ đề',
        themeRequired: 'Chọn chủ đề',
        rankLabel: 'Hạng mục',
        rankRequired: 'Chọn hạng mục',
        rankTop1: 'Top 1 (Quán quân)',
        rankTop2: 'Top 2 (Á quân)',
        rankTop3: 'Top 3 (Quý quân)',
        rankParticipant: 'Video tham dự khác',
        youtubeLabel: 'Link YouTube',
        youtubeRequired: 'Nhập link YouTube',
        youtubeInvalid: 'Link YouTube không hợp lệ',
        titleLabel: 'Tiêu đề video',
        titleRequired: 'Nhập tiêu đề video',
        titlePlaceholder: 'Nhập tiêu đề tác phẩm...',
        authorLabel: 'Người thực hiện',
        authorRequired: 'Nhập tên người thực hiện',
        authorPlaceholder: 'Họ tên sinh viên / Nhóm tác giả',
        studentIdLabel: 'MSSV',
        studentIdPlaceholder: '123000101',
        classLabel: 'Lớp',
        classPlaceholder: '23CT111',
        summaryLabel: 'Tóm tắt / Mô tả',
        summaryRequired: 'Nhập mô tả ngắn cho video',
        summaryPlaceholder: 'Tóm tắt ngắn gọn nội dung video...',
        awardLabel: 'Giải thưởng (tùy chọn)',
        awardPlaceholder: 'VD: 300.000đ + ASU Digital Badge',
      },
      themes: {
        'generative-ai': {
          title: 'AI tạo sinh và cách sử dụng',
        },
        'study-abroad': {
          title: 'Du học và trao đổi văn hóa',
        },
        'stress-management': {
          title: 'Stress: Tốt và xấu',
        },
        'happiness-purpose': {
          title: 'Khoa học của hạnh phúc và mục đích sống',
        },
      },
    },
  },
  en: {
    translation: {
      pageTitle: 'ASU Video Master Class 2026 Showcase | LHU × ASU',
      headerOrg: 'LHU × ASU Master Class',
      rulesBtn: 'Rules',
      embedBtn: 'Embed Video',
      langLabel: 'Language',
      eyebrow: 'LHU × ASU MASTER CLASS 2026',
      bannerTitle: 'HALL OF FAME & VIDEO SHOWCASE',
      bannerSub: 'Faculty of Information Technology — Lac Hong University',
      footerSubtitle: 'Faculty of IT — Lac Hong University × Arizona State University',
      top3Title: 'Top 3 Honors',
      otherVideosTitle: 'Participating Videos',
      searchPlaceholder: 'Search author, ID, title...',
      emptyTop3: 'No Top 3 videos yet',
      emptyOther: 'No matching entries found',
      play: 'Play',
      expand: 'Fullscreen',
      delete: 'Delete',
      seeMore: 'More',
      invalidYoutube: 'Invalid YouTube link',
      cannotPlay: 'Unable to play this YouTube link.',
      authorPrefix: 'By',
      studentIdLabel: 'ID',
      classLabel: 'Class',
      summaryHeading: 'Description',
      addedSuccess: 'Video embedded!',
      deletedInfo: 'Video removed.',
      ranks: {
        top1: '01 • CHAMPION',
        top2: '02 • RUNNER-UP',
        top3: '03 • THIRD PLACE',
        participant: '',
      },
      modal: {
        title: 'Embed YouTube Video',
        okText: 'Save',
        cancelText: 'Cancel',
        themeLabel: 'Theme',
        themeRequired: 'Select a theme',
        rankLabel: 'Category',
        rankRequired: 'Select a category',
        rankTop1: 'Top 1 (Champion)',
        rankTop2: 'Top 2 (Runner-up)',
        rankTop3: 'Top 3 (Third Place)',
        rankParticipant: 'Participating Video',
        youtubeLabel: 'YouTube URL',
        youtubeRequired: 'Enter a YouTube URL',
        youtubeInvalid: 'Invalid YouTube URL',
        titleLabel: 'Video Title',
        titleRequired: 'Enter a video title',
        titlePlaceholder: 'Enter video title...',
        authorLabel: 'Creator',
        authorRequired: 'Enter creator name',
        authorPlaceholder: 'Student name / Team',
        studentIdLabel: 'Student ID',
        studentIdPlaceholder: '123000101',
        classLabel: 'Class',
        classPlaceholder: '23CT111',
        summaryLabel: 'Summary / Description',
        summaryRequired: 'Enter a short description',
        summaryPlaceholder: 'Brief summary of the video...',
        awardLabel: 'Award Note (optional)',
        awardPlaceholder: 'e.g., 300,000 VND + ASU Digital Badge',
      },
      themes: {
        'generative-ai': {
          title: 'Generative AI and How to Use It',
        },
        'study-abroad': {
          title: 'Study Abroad & Cultural Exchange',
        },
        'stress-management': {
          title: 'Stress: The Good and The Bad',
        },
        'happiness-purpose': {
          title: 'The Science of Happiness & Purpose',
        },
      },
    },
  },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: 'vi',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
  } catch {
    // Ignore storage errors
  }
});

export default i18n;
