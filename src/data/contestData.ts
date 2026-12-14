export type VideoRank = 'top1' | 'top2' | 'top3' | 'participant';

export interface ContestVideo {
  id: string;
  themeId: ThemeId;
  rank: VideoRank;
  title: string;
  author: string;
  studentId?: string;
  className?: string;
  summary: string;
  youtubeUrl: string;
  score?: string;
  awardNote?: string;
}

export type ThemeId =
  | 'generative-ai'
  | 'study-abroad'
  | 'stress-management'
  | 'happiness-purpose';

export interface ContestTheme {
  id: ThemeId;
  orderLabel: string;
  title: string;
  englishTitle: string;
  period: string;
  description: string;
  focusPart1: string;
  focusPart2: string;
}

export const CONTEST_INFO = {
  title: 'CUỘC THI VIDEO ASU MASTER CLASS 2026',
  subtitle: 'Khoa Công nghệ Thông tin — Trường Đại học Lạc Hồng (Powered by Arizona State University)',
  referenceUrl: 'https://changchangg28-cell.github.io/clb-english-lhu/',
  top1Prize: '300.000đ + ASU Digital Badge',
  badgeName: 'ASU Digital Badge',
};

export const CONTEST_THEMES: ContestTheme[] = [
  {
    id: 'generative-ai',
    orderLabel: 'Chủ đề 01',
    title: 'AI tạo sinh và cách sử dụng',
    englishTitle: 'Generative AI & Practical Applications in Study and Life',
    period: '06/11 – 21/11/2026',
    description:
      'Tóm tắt bài giảng ASU Master Class về AI tạo sinh và chia sẻ cách ứng dụng AI hiệu quả vào học ngoại ngữ, lập trình, thương mại điện tử và đời sống.',
    focusPart1: 'Tóm tắt ý chính từ video ASU Master Class về AI tạo sinh và nguyên tắc sử dụng hiệu quả.',
    focusPart2: 'Chia sẻ ứng dụng AI thực tế trong học tập, lập trình hoặc công việc hằng ngày.',
  },
  {
    id: 'study-abroad',
    orderLabel: 'Chủ đề 02',
    title: 'Du học và trao đổi văn hóa',
    englishTitle: 'Study Abroad & Cross-Cultural Exchange Mindset',
    period: '21/11 – 06/12/2026',
    description:
      'Đúc kết thông điệp từ ASU Master Class về hành trang du học, giao lưu đa văn hóa và kế hoạch nâng cao năng lực ngoại ngữ của sinh viên CNTT LHU.',
    focusPart1: 'Đúc kết bài giảng ASU Master Class về sự chuẩn bị cho hành trình du học và giao lưu văn hóa.',
    focusPart2: 'Chia sẻ kế hoạch rèn luyện tiếng Anh và khát vọng hội nhập quốc tế tại LHU.',
  },
  {
    id: 'stress-management',
    orderLabel: 'Chủ đề 03',
    title: 'Stress: Tốt và xấu',
    englishTitle: 'Stress: The Good & The Bad – Turning Pressure into Power',
    period: '06/12 – 19/12/2026',
    description:
      'Phân biệt Stress tích cực và Stress tiêu cực dưới góc nhìn khoa học, kết hợp trải nghiệm vượt qua áp lực thi cử và deadline đồ án của sinh viên.',
    focusPart1: 'Tóm tắt góc nhìn khoa học từ ASU Master Class giúp phân biệt Eustress và Distress.',
    focusPart2: 'Chia sẻ câu chuyện thực tế đối mặt áp lực thi cử, deadline và cách giữ vững tinh thần.',
  },
  {
    id: 'happiness-purpose',
    orderLabel: 'Chủ đề 04',
    title: 'Khoa học của hạnh phúc và mục đích sống',
    englishTitle: 'The Science of Happiness & Finding Your Life Purpose',
    period: '19/12 – 29/12/2026',
    description:
      'Khám phá nền tảng khoa học về hạnh phúc bền vững, xây dựng bản đồ Ikigai và định hướng mục tiêu nghề nghiệp trong kỷ nguyên số.',
    focusPart1: 'Tóm tắt kiến thức cốt lõi từ ASU Master Class về khoa học hạnh phúc và ý nghĩa cuộc sống.',
    focusPart2: 'Liên hệ bản đồ Ikigai và mục tiêu phát triển bản thân của sinh viên Khoa CNTT.',
  },
];

// Dữ liệu mẫu ban đầu — có thể thay thế trực tiếp bằng link YouTube thật của thí sinh
// hoặc thêm trực tiếp trên giao diện qua nút "Nhúng Video YouTube".
export const INITIAL_VIDEOS: ContestVideo[] = [
  // CHỦ ĐỀ 1: AI tạo sinh và cách sử dụng
  {
    id: 'ai-top1',
    themeId: 'generative-ai',
    rank: 'top1',
    title: 'Prompt Engineering & Tư duy phản biện khi dùng AI tạo sinh',
    author: 'Nguyễn Minh Khang',
    studentId: '123000101',
    className: '23CT111',
    summary:
      'Tổng hợp nguyên tắc 4 bước từ ASU Master Class và demo quy trình dùng AI hỗ trợ học thuật có kiểm chứng, không phụ thuộc máy móc.',
    youtubeUrl: 'https://www.youtube.com/watch?v=G2fqAlgmoPo',
    score: '96/100',
    awardNote: 'Giải Top 1 Chủ đề 01 • 300.000đ + ASU Digital Badge',
  },
  {
    id: 'ai-top2',
    themeId: 'generative-ai',
    rank: 'top2',
    title: 'Ứng dụng Generative AI luyện Speaking tiếng Anh mỗi ngày',
    author: 'Trần Thảo Vy & Lê Quốc Bảo',
    studentId: '123000214',
    className: '23CT112',
    summary:
      'Chia sẻ cách xây dựng lộ trình tự học tiếng Anh cùng trợ lý AI dựa trên phương pháp Watch – Understand – Speak – Reflect.',
    youtubeUrl: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
    score: '92/100',
    awardNote: 'Giải Top 2 Chủ đề 01 • ASU Digital Badge',
  },
  {
    id: 'ai-top3',
    themeId: 'generative-ai',
    rank: 'top3',
    title: 'AI trong lập trình Web: Trợ thủ hay rào cản tư duy?',
    author: 'Phạm Hoàng Nam',
    studentId: '124000088',
    className: '24CT111',
    summary:
      'Phân tích ranh giới giữa việc dùng AI để debug/giải thích thuật toán và việc lạm dụng sao chép mã nguồn trong đồ án môn học.',
    youtubeUrl: 'https://www.youtube.com/watch?v=5sLYAQS9sWQ',
    score: '89/100',
    awardNote: 'Giải Top 3 Chủ đề 01 • ASU Digital Badge',
  },
  {
    id: 'ai-p1',
    themeId: 'generative-ai',
    rank: 'participant',
    title: 'Tối ưu hóa ghi chú bài giảng bằng AI tạo sinh',
    author: 'Võ Ngọc Hân',
    studentId: '124000152',
    className: '24CT113',
    summary:
      'Giới thiệu cách tóm tắt tài liệu tiếng Anh chuyên ngành và tạo flashcard ôn tập trước kỳ thi cuối kỳ.',
    youtubeUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
  },
  {
    id: 'ai-p2',
    themeId: 'generative-ai',
    rank: 'participant',
    title: 'Đạo đức số và bản quyền khi sử dụng AI trong sáng tạo nội dung',
    author: 'Đặng Hữu Phước',
    studentId: '122000319',
    className: '22CT112',
    summary:
      'Nhìn nhận trách nhiệm trích dẫn nguồn và kiểm tra thông tin sai lệch (hallucination) khi làm báo cáo nghiên cứu.',
    youtubeUrl: 'https://www.youtube.com/watch?v=2ePf9rue1Ao',
  },

  // CHỦ ĐỀ 2: Du học và trao đổi văn hóa
  {
    id: 'abroad-top1',
    themeId: 'study-abroad',
    rank: 'top1',
    title: 'Từ giảng đường LHU đến tư duy công dân toàn cầu',
    author: 'Lê Nguyễn Gia Hân',
    studentId: '123000045',
    className: '23CT111',
    summary:
      'Đúc kết bài học thích nghi đa văn hóa từ ASU Master Class và hành trình chuẩn bị hồ sơ trao đổi sinh viên quốc tế.',
    youtubeUrl: 'https://www.youtube.com/watch?v=R6a23xO0m2U',
    score: '95/100',
    awardNote: 'Giải Top 1 Chủ đề 02 • 300.000đ + ASU Digital Badge',
  },
  {
    id: 'abroad-top2',
    themeId: 'study-abroad',
    rank: 'top2',
    title: 'Vượt qua rào cản sốc văn hóa và nỗi sợ giao tiếp tiếng Anh',
    author: 'Huỳnh Tấn Phát',
    studentId: '123000178',
    className: '23CT114',
    summary:
      'Chia sẻ kinh nghiệm tham gia CLB Tiếng Anh Khoa CNTT và cách biến sai sót phát âm thành động lực cải thiện.',
    youtubeUrl: 'https://www.youtube.com/watch?v=l-gQLqv9f4o',
    score: '91/100',
    awardNote: 'Giải Top 2 Chủ đề 02 • ASU Digital Badge',
  },
  {
    id: 'abroad-top3',
    themeId: 'study-abroad',
    rank: 'top3',
    title: 'Học tập xuyên biên giới qua học liệu mở ASU',
    author: 'Nguyễn Thị Kim Anh',
    studentId: '124000203',
    className: '24CT112',
    summary:
      'Trải nghiệm tiếp cận phương pháp giảng dạy chuẩn Mỹ ngay tại Việt Nam thông qua chương trình hợp tác LHU × ASU.',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ks-_Mh1QhMc',
    score: '88/100',
    awardNote: 'Giải Top 3 Chủ đề 02 • ASU Digital Badge',
  },
  {
    id: 'abroad-p1',
    themeId: 'study-abroad',
    rank: 'participant',
    title: 'Chuẩn bị kỹ năng mềm cho môi trường làm việc đa quốc gia',
    author: 'Bùi Đức Anh',
    studentId: '122000412',
    className: '22CT111',
    summary:
      'Tổng hợp kỹ năng giao tiếp liên văn hóa và làm việc nhóm từ xa dành cho sinh viên ngành Công nghệ Thông tin.',
    youtubeUrl: 'https://www.youtube.com/watch?v=eIho2S0ZahI',
  },

  // CHỦ ĐỀ 3: Stress: Tốt và xấu
  {
    id: 'stress-top1',
    themeId: 'stress-management',
    rank: 'top1',
    title: 'Turning Deadline Pressure into Coding Power',
    author: 'Trịnh Quang Minh',
    studentId: '123000309',
    className: '23CT112',
    summary:
      'Phân tích cơ chế Eustress vs. Distress từ bài giảng ASU và cách áp dụng Time-blocking để hoàn thành đồ án đúng hạn.',
    youtubeUrl: 'https://www.youtube.com/watch?v=RcGyVTAoXEU',
    score: '94/100',
    awardNote: 'Giải Top 1 Chủ đề 03 • 300.000đ + ASU Digital Badge',
  },
  {
    id: 'stress-top2',
    themeId: 'stress-management',
    rank: 'top2',
    title: 'Khi áp lực thi cử trở thành người bạn đồng hành',
    author: 'Phan Ngọc Bảo Trân',
    studentId: '124000091',
    className: '24CT111',
    summary:
      'Chia sẻ góc nhìn tích cực về stress lành mạnh giúp tăng sự tập trung và hiệu suất ôn luyện.',
    youtubeUrl: 'https://www.youtube.com/watch?v=WuyPuH9ojCE',
    score: '90/100',
    awardNote: 'Giải Top 2 Chủ đề 03 • ASU Digital Badge',
  },
  {
    id: 'stress-top3',
    themeId: 'stress-management',
    rank: 'top3',
    title: 'Nhận diện Burnout và cách phục hồi năng lượng cho sinh viên IT',
    author: 'Đoàn Văn Hải & Ngô Minh Trí',
    studentId: '122000277',
    className: '22CT113',
    summary:
      'Đề xuất 3 thói quen thực tế giúp cân bằng giữa việc thức khuya code dự án và sức khỏe tinh thần.',
    youtubeUrl: 'https://www.youtube.com/watch?v=hnpQrMqDoqE',
    score: '87/100',
    awardNote: 'Giải Top 3 Chủ đề 03 • ASU Digital Badge',
  },
  {
    id: 'stress-p1',
    themeId: 'stress-management',
    rank: 'participant',
    title: 'Kỹ thuật hít thở và quản lý cảm xúc trước giờ thuyết trình',
    author: 'Lý Gia Bảo',
    studentId: '124000334',
    className: '24CT114',
    summary:
      'Chia sẻ cách giữ bình tĩnh khi nói tiếng Anh trước đám đông và biến hồi hộp thành sự tự tin.',
    youtubeUrl: 'https://www.youtube.com/watch?v=v-t1Z5-oPtU',
  },

  // CHỦ ĐỀ 4: Khoa học của hạnh phúc và mục đích sống
  {
    id: 'happy-top1',
    themeId: 'happiness-purpose',
    rank: 'top1',
    title: 'Thiết kế bản đồ Ikigai cho sinh viên Công nghệ Thông tin',
    author: 'Nguyễn Hoàng Yến Nhi',
    studentId: '123000115',
    className: '23CT111',
    summary:
      'Kết hợp khoa học hạnh phúc từ ASU Master Class với mô hình Ikigai để xác định định hướng nghề nghiệp bền vững.',
    youtubeUrl: 'https://www.youtube.com/watch?v=8KkKuTCFvzI',
    score: '97/100',
    awardNote: 'Giải Top 1 Chủ đề 04 • 300.000đ + ASU Digital Badge',
  },
  {
    id: 'happy-top2',
    themeId: 'happiness-purpose',
    rank: 'top2',
    title: 'Hạnh phúc đến từ sự kết nối và lòng biết ơn mỗi ngày',
    author: 'Trần Quốc Việt',
    studentId: '123000402',
    className: '23CT113',
    summary:
      'Tóm tắt nghiên cứu về giá trị của các mối quan hệ tích cực trong môi trường đại học và hoạt động tình nguyện.',
    youtubeUrl: 'https://www.youtube.com/watch?v=GXy__kBVq1M',
    score: '93/100',
    awardNote: 'Giải Top 2 Chủ đề 04 • ASU Digital Badge',
  },
  {
    id: 'happy-top3',
    themeId: 'happiness-purpose',
    rank: 'top3',
    title: 'Tìm mục đích sống giữa kỷ nguyên biến động công nghệ',
    author: 'Lâm Thanh Tùng',
    studentId: '124000189',
    className: '24CT112',
    summary:
      'Suy ngẫm về việc học tập suốt đời và tạo ra giá trị cho cộng đồng bằng sản phẩm phần mềm tử tế.',
    youtubeUrl: 'https://www.youtube.com/watch?v=e9dZQelULDk',
    score: '89/100',
    awardNote: 'Giải Top 3 Chủ đề 04 • ASU Digital Badge',
  },
  {
    id: 'happy-p1',
    themeId: 'happiness-purpose',
    rank: 'participant',
    title: 'Digital Detox: Tìm lại niềm vui ngoài màn hình máy tính',
    author: 'Cao Mỹ Duyên',
    studentId: '124000267',
    className: '24CT111',
    summary:
      'Trải nghiệm giảm thời gian lướt mạng xã hội để dành thời gian cho thể thao, đọc sách và gia đình.',
    youtubeUrl: 'https://www.youtube.com/watch?v=Hu4Yvq-g7_Y',
  },
];
