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
      pageTitle: 'Vinh Danh Cuộc Thi Video ASU Master Class 2026 | Khoa CNTT - Đại học Lạc Hồng',
      headerOrg: 'KHOA CNTT — ĐẠI HỌC LẠC HỒNG × ASU',
      rulesBtn: 'Thể lệ cuộc thi',
      embedBtn: 'Nhúng Video YouTube',
      langLabel: 'Ngôn ngữ',
      goldBadge: 'BẢNG VÀNG VINH DANH',
      poweredBy: 'POWERED BY ASU',
      bannerTitle: 'CUỘC THI VIDEO ASU MASTER CLASS 2026',
      bannerDesc:
        'Ghi nhận, vinh danh Top 3 xuất sắc nhất và lưu trữ các video dự thi theo 04 chủ đề của sinh viên Khoa Công nghệ Thông tin — Trường Đại học Lạc Hồng.',
      footerSubtitle:
        'Khoa Công nghệ Thông tin — Trường Đại học Lạc Hồng (Powered by Arizona State University)',
      statsThemes: '04 Chủ đề',
      statsVideos_one: '{{count}} Video đã ghi nhận',
      statsVideos_other: '{{count}} Video đã ghi nhận',
      statsTop1: 'Giải Top 1: 300.000đ + ASU Digital Badge',
      contentReq: 'Yêu cầu nội dung (3–5 phút):',
      part1: 'Phần 1',
      part2: 'Phần 2',
      top3Title: 'KHEN THƯỞNG & VINH DANH TOP 3',
      top1PrizeTag: 'Top 1: 300.000đ + ASU Digital Badge',
      otherVideosTitle: 'CÁC VIDEO THAM DỰ KHÁC ({{count}})',
      searchPlaceholder: 'Tìm theo tên, MSSV, tiêu đề...',
      emptyTop3: 'Chưa có video Top 3 cho chủ đề này',
      emptyOther: 'Không tìm thấy video tham dự phù hợp',
      play: 'Phát',
      expand: 'Phóng to',
      delete: 'Xóa',
      seeMore: 'Xem thêm',
      invalidYoutube: 'Link YouTube chưa hợp lệ',
      cannotPlay: 'Không thể phát link YouTube này.',
      authorPrefix: 'Người thực hiện',
      studentIdLabel: 'MSSV',
      classLabel: 'Lớp',
      summaryHeading: 'Tóm tắt / Mô tả nội dung',
      addedSuccess: 'Đã nhúng video YouTube vào danh sách!',
      deletedInfo: 'Đã xóa video vừa thêm.',
      ranks: {
        top1: 'TOP 1 • QUÁN QUÂN',
        top2: 'TOP 2 • Á QUÂN',
        top3: 'TOP 3 • QUÝ QUÂN',
        participant: 'Bài dự thi',
      },
      modal: {
        title: 'Nhúng Video YouTube Mới',
        okText: 'Lưu & Hiển thị',
        cancelText: 'Hủy',
        themeLabel: 'Chủ đề cuộc thi',
        themeRequired: 'Vui lòng chọn chủ đề',
        rankLabel: 'Nhóm hiển thị',
        rankRequired: 'Vui lòng chọn nhóm',
        rankTop1: 'Top 1 (Quán quân)',
        rankTop2: 'Top 2 (Á quân)',
        rankTop3: 'Top 3 (Quý quân)',
        rankParticipant: 'Video tham dự khác',
        youtubeLabel: 'Link YouTube',
        youtubeRequired: 'Vui lòng nhập link YouTube',
        youtubeInvalid:
          'Link YouTube không hợp lệ (hỗ trợ youtube.com/watch?v=..., youtu.be/..., shorts/...)',
        titleLabel: 'Tiêu đề video',
        titleRequired: 'Vui lòng nhập tiêu đề video',
        titlePlaceholder: 'Ví dụ: Ứng dụng AI tạo sinh trong học tập tại LHU',
        authorLabel: 'Người thực hiện',
        authorRequired: 'Vui lòng nhập tên người thực hiện',
        authorPlaceholder: 'Họ và tên sinh viên / Nhóm tác giả',
        studentIdLabel: 'MSSV (tùy chọn)',
        studentIdPlaceholder: 'VD: 123000101',
        classLabel: 'Lớp (tùy chọn)',
        classPlaceholder: 'VD: 23CT111',
        summaryLabel: 'Tóm tắt / Mô tả video',
        summaryRequired: 'Vui lòng nhập tóm tắt hoặc mô tả video',
        summaryPlaceholder:
          'Tóm tắt nội dung chính (Phần 1: tóm tắt bài giảng ASU, Phần 2: liên hệ thực tế)...',
        awardLabel: 'Ghi chú khen thưởng (tùy chọn)',
        awardPlaceholder: 'VD: Giải Top 1 • 300.000đ + ASU Digital Badge',
      },
      themes: {
        'generative-ai': {
          orderLabel: 'Chủ đề 01',
          title: 'AI tạo sinh và cách sử dụng',
          subtitle: 'Generative AI & Practical Applications in Study and Life',
          description:
            'Tóm tắt bài giảng ASU Master Class về AI tạo sinh và chia sẻ cách ứng dụng AI hiệu quả vào học ngoại ngữ, lập trình, thương mại điện tử và đời sống.',
          focusPart1:
            'Tóm tắt ý chính từ video ASU Master Class về AI tạo sinh và nguyên tắc sử dụng hiệu quả.',
          focusPart2:
            'Chia sẻ ứng dụng AI thực tế trong học tập, lập trình hoặc công việc hằng ngày.',
        },
        'study-abroad': {
          orderLabel: 'Chủ đề 02',
          title: 'Du học và trao đổi văn hóa',
          subtitle: 'Study Abroad & Cross-Cultural Exchange Mindset',
          description:
            'Đúc kết thông điệp từ ASU Master Class về hành trang du học, giao lưu đa văn hóa và kế hoạch nâng cao năng lực ngoại ngữ của sinh viên CNTT LHU.',
          focusPart1:
            'Đúc kết bài giảng ASU Master Class về sự chuẩn bị cho hành trình du học và giao lưu văn hóa.',
          focusPart2:
            'Chia sẻ kế hoạch rèn luyện tiếng Anh và khát vọng hội nhập quốc tế tại LHU.',
        },
        'stress-management': {
          orderLabel: 'Chủ đề 03',
          title: 'Stress: Tốt và xấu',
          subtitle: 'Stress: The Good & The Bad – Turning Pressure into Power',
          description:
            'Phân biệt Stress tích cực và Stress tiêu cực dưới góc nhìn khoa học, kết hợp trải nghiệm vượt qua áp lực thi cử và deadline đồ án của sinh viên.',
          focusPart1:
            'Tóm tắt góc nhìn khoa học từ ASU Master Class giúp phân biệt Eustress và Distress.',
          focusPart2:
            'Chia sẻ câu chuyện thực tế đối mặt áp lực thi cử, deadline và cách giữ vững tinh thần.',
        },
        'happiness-purpose': {
          orderLabel: 'Chủ đề 04',
          title: 'Khoa học của hạnh phúc và mục đích sống',
          subtitle: 'The Science of Happiness & Finding Your Life Purpose',
          description:
            'Khám phá nền tảng khoa học về hạnh phúc bền vững, xây dựng bản đồ Ikigai và định hướng mục tiêu nghề nghiệp trong kỷ nguyên số.',
          focusPart1:
            'Tóm tắt kiến thức cốt lõi từ ASU Master Class về khoa học hạnh phúc và ý nghĩa cuộc sống.',
          focusPart2:
            'Liên hệ bản đồ Ikigai và mục tiêu phát triển bản thân của sinh viên Khoa CNTT.',
        },
      },
    },
  },
  en: {
    translation: {
      pageTitle: 'ASU Master Class 2026 Video Contest Showcase | Faculty of IT - LHU',
      headerOrg: 'FACULTY OF IT — LAC HONG UNIVERSITY × ASU',
      rulesBtn: 'Contest Rules',
      embedBtn: 'Embed YouTube Video',
      langLabel: 'Language',
      goldBadge: 'HONOR ROLL & ARCHIVE',
      poweredBy: 'POWERED BY ASU',
      bannerTitle: 'ASU MASTER CLASS 2026 VIDEO CONTEST',
      bannerDesc:
        'Recognizing Top 3 outstanding winners and archiving student video entries across 04 international themes at the Faculty of Information Technology — Lac Hong University.',
      footerSubtitle:
        'Faculty of Information Technology — Lac Hong University (Powered by Arizona State University)',
      statsThemes: '04 Themes',
      statsVideos_one: '{{count}} Video Recorded',
      statsVideos_other: '{{count}} Videos Recorded',
      statsTop1: 'Top 1 Prize: 300,000 VND + ASU Digital Badge',
      contentReq: 'Content structure (3–5 mins):',
      part1: 'Part 1',
      part2: 'Part 2',
      top3Title: 'TOP 3 HONORS & AWARDS',
      top1PrizeTag: 'Top 1: 300,000 VND + ASU Digital Badge',
      otherVideosTitle: 'OTHER PARTICIPATING VIDEOS ({{count}})',
      searchPlaceholder: 'Search by author, student ID, title...',
      emptyTop3: 'No Top 3 videos for this theme yet',
      emptyOther: 'No matching participating videos found',
      play: 'Play',
      expand: 'Theater View',
      delete: 'Delete',
      seeMore: 'Read more',
      invalidYoutube: 'Invalid YouTube link',
      cannotPlay: 'Unable to play this YouTube link.',
      authorPrefix: 'Creator',
      studentIdLabel: 'Student ID',
      classLabel: 'Class',
      summaryHeading: 'Summary / Video Description',
      addedSuccess: 'YouTube video embedded to the list!',
      deletedInfo: 'Removed custom video.',
      ranks: {
        top1: 'TOP 1 • CHAMPION',
        top2: 'TOP 2 • RUNNER-UP',
        top3: 'TOP 3 • THIRD PLACE',
        participant: 'Entry',
      },
      modal: {
        title: 'Embed New YouTube Video',
        okText: 'Save & Publish',
        cancelText: 'Cancel',
        themeLabel: 'Contest Theme',
        themeRequired: 'Please select a theme',
        rankLabel: 'Display Group',
        rankRequired: 'Please select a group',
        rankTop1: 'Top 1 (Champion)',
        rankTop2: 'Top 2 (Runner-up)',
        rankTop3: 'Top 3 (Third Place)',
        rankParticipant: 'Other Participating Video',
        youtubeLabel: 'YouTube URL',
        youtubeRequired: 'Please enter a YouTube URL',
        youtubeInvalid:
          'Invalid YouTube URL (supports youtube.com/watch?v=..., youtu.be/..., shorts/...)',
        titleLabel: 'Video Title',
        titleRequired: 'Please enter a video title',
        titlePlaceholder: 'e.g., Using Generative AI Effectively in Study at LHU',
        authorLabel: 'Creator / Author',
        authorRequired: 'Please enter the creator name',
        authorPlaceholder: 'Student full name / Team name',
        studentIdLabel: 'Student ID (optional)',
        studentIdPlaceholder: 'e.g., 123000101',
        classLabel: 'Class (optional)',
        classPlaceholder: 'e.g., 23CT111',
        summaryLabel: 'Summary / Description',
        summaryRequired: 'Please enter a video summary or description',
        summaryPlaceholder:
          'Summarize main content (Part 1: ASU lecture recap, Part 2: real-life application)...',
        awardLabel: 'Award Note (optional)',
        awardPlaceholder: 'e.g., Top 1 Prize • 300,000 VND + ASU Digital Badge',
      },
      themes: {
        'generative-ai': {
          orderLabel: 'Theme 01',
          title: 'Generative AI and How to Use It',
          subtitle: 'AI tạo sinh và cách sử dụng',
          description:
            'Summarize the ASU Master Class lecture on Generative AI and share practical ways to apply AI in language learning, programming, e-commerce, and daily life.',
          focusPart1:
            'Summarize key takeaways from the ASU Master Class video on Generative AI and effective usage principles.',
          focusPart2:
            'Share real-world AI applications in your studies, coding, or daily workflow.',
        },
        'study-abroad': {
          orderLabel: 'Theme 02',
          title: 'Study Abroad & Cultural Exchange',
          subtitle: 'Du học và trao đổi văn hóa',
          description:
            'Distill key insights from ASU Master Class on preparing for study abroad, cross-cultural exchange, and building English proficiency as an LHU IT student.',
          focusPart1:
            'Summarize the ASU Master Class message on preparing for study abroad and cross-cultural exchange.',
          focusPart2:
            'Share your plan to improve English and embrace international opportunities at LHU.',
        },
        'stress-management': {
          orderLabel: 'Theme 03',
          title: 'Stress: The Good and The Bad',
          subtitle: 'Stress: Tốt và xấu',
          description:
            'Distinguish positive stress from negative stress from a scientific perspective, combined with real student stories on overcoming exam and project deadline pressure.',
          focusPart1:
            'Summarize the scientific perspective from ASU Master Class on Eustress vs. Distress.',
          focusPart2:
            'Share real experiences handling exam pressure, project deadlines, and staying resilient.',
        },
        'happiness-purpose': {
          orderLabel: 'Theme 04',
          title: 'The Science of Happiness & Purpose',
          subtitle: 'Khoa học của hạnh phúc và mục đích sống',
          description:
            'Explore the science of sustainable happiness, design your Ikigai map, and align your career purpose in the digital era.',
          focusPart1:
            'Summarize core insights from ASU Master Class on the science of happiness and life purpose.',
          focusPart2:
            'Connect with your Ikigai map and personal growth goals as an IT student.',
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
