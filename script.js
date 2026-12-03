const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('musicToggle');
const musicFloatingBtn = document.getElementById('musicFloatingBtn');
let isMusicPlaying = false;

function syncMusicUI(playing) {
  isMusicPlaying = playing;
  if (musicToggle) musicToggle.classList.toggle('playing', playing);
  if (musicFloatingBtn) musicFloatingBtn.classList.toggle('playing', playing);
}

function toggleMusic() {
  if (!bgMusic) return;
  if (!bgMusic.paused) {
    bgMusic.pause();
    syncMusicUI(false);
  } else {
    bgMusic.play().then(() => {
      syncMusicUI(true);
    }).catch(e => console.warn("Music play failed:", e));
  }
}

// Automatically play music right on page open + fallback on earliest user gesture
const initMusic = () => {
  if (!bgMusic) return;
  bgMusic.volume = 0.7;

  const tryPlay = () => {
    if (!bgMusic.paused) {
      syncMusicUI(true);
      return;
    }
    bgMusic.play().then(() => {
      syncMusicUI(true);
      removeGestureListeners();
    }).catch(() => {});
  };

  const gestureEvents = ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'wheel', 'click'];
  const onFirstGesture = (e) => {
    // Ignore clicks directly on the music toggle button so it doesn't double-toggle
    if (e.target && (e.target.closest('#musicToggle') || e.target.closest('#musicFloatingBtn'))) {
      removeGestureListeners();
      return;
    }
    tryPlay();
  };

  const removeGestureListeners = () => {
    gestureEvents.forEach(evt => document.removeEventListener(evt, onFirstGesture));
  };

  gestureEvents.forEach(evt => document.addEventListener(evt, onFirstGesture, { passive: true }));

  bgMusic.addEventListener('play', () => syncMusicUI(true));
  bgMusic.addEventListener('pause', () => syncMusicUI(false));

  // Immediate attempt on script load
  tryPlay();
};
initMusic();

// ===== BILINGUAL (VI / EN) TRANSLATION ENGINE =====
const i18nTranslations = {
  vi: {
    "meta.title": "NGUYỄN TRẦN TIẾN PHÚC | Portfolio",
    "meta.description": "Portfolio cá nhân - Nguyễn Trần Tiến Phúc | Sinh viên chuyên ngành Thị trường Chứng khoán & Kinh doanh Quốc tế UEH",
    "nav.logoTitle": "TIẾN PHÚC",
    "nav.logoSub": "— Tài chính & Công nghệ —",
    "nav.home": "Trang chủ",
    "nav.about": "Giới thiệu",
    "nav.certificates": "Chứng chỉ",
    "nav.portfolio": "Dự án",
    "nav.contact": "Liên hệ",
    "marquee.about": "GIỚI THIỆU VỀ EM",
    "about.label": "✦ Tài chính Định lượng • AI Automation • Phát triển Sản phẩm ✦",
    "about.title": "XIN CHÀO, EM LÀ",
    "about.name": "NGUYỄN TRẦN TIẾN PHÚC",
    "about.bio": "Em là sinh viên năm 2 song ngành <strong>Thị trường Chứng khoán &amp; Kinh doanh Quốc tế</strong> tại Đại học Kinh tế TP.HCM (UEH – Khóa K51), đồng thời hoàn thành chương trình trao đổi về Kinh doanh bền vững &amp; Luật môi trường tại <strong>Universitas Airlangga</strong>. Em yêu thích việc biến tư duy phân tích Tài chính thành các sản phẩm công nghệ chạy thực tế — từ hệ thống định lượng chứng khoán VN100, nền tảng quản trị nhân sự cho 113+ thành viên CLB HuReA, đến các công cụ AI Video và dự án cộng đồng như VNDEER, haylentieng.vn. Với tinh thần cầu thị và tốc độ triển khai nhanh, em luôn mong muốn được học hỏi trong môi trường chuyên nghiệp và đóng góp giá trị đo lường được cho đội ngũ.",
    "about.quote": "\"Em tin công nghệ chỉ thực sự có ý nghĩa khi giải quyết được bài toán thật — từ tối ưu quyết định tài chính đến tạo ra giá trị thiết thực cho cộng đồng.\"",
    "about.portraitAlt": "Chân dung",
    "about.creativity": "Sáng tạo",
    "about.skillsTitle": "Kỹ Năng & Chứng Nhận",
    "about.skill1": "Phân tích Chứng khoán & ESG",
    "about.skill2": "AI Automation (n8n, Make, Botpress)",
    "about.skill3": "Google Data Analytics",
    "about.skill4": "MOS Expert & IELTS 6.0",
    "about.skill5": "Quản lý Dự án & Lãnh đạo",
    "cv.badge": "Hồ sơ năng lực (CV)",
    "cv.zoomHint": "Nhấn vào CV để phóng to",
    "cv.clickToView": "Xem chi tiết & Phóng to CV",
    "cv.langNote": "Phiên bản Tiếng Việt (Anh/chị có thể đổi ngôn ngữ EN/VI ở góc trên để xem CV tiếng Anh của em)",
    "journey.label": "✦ Năng lực cốt lõi từ trải nghiệm thực tiễn ✦",
    "journey.title": "<span class=\"accent\">KỸ NĂNG</span> CHUYÊN MÔN",
    "journey.t1Title": "FINANCE & AI BOT",
    "journey.t1Desc": "Phân tích kỹ thuật & Bot đầu tư n8n (Lợi nhuận 10%/3 tháng)",
    "journey.t2Title": "AI & AUTOMATION",
    "journey.t2Desc": "Tự động hóa quy trình với n8n, Make, Kodular, Botpress & Veo 3",
    "journey.t3Title": "DATA & WEB DEV",
    "journey.t3Desc": "Google Data Analytics, MOS Expert & Xây dựng Web thương mại",
    "journey.t4Title": "ESG & LEADERSHIP",
    "journey.t4Desc": "Founder VNDEER, Leader B&B (HuReA) & Green Youth Lab (Unicef)",
    "cert.label": "Thành tích",
    "cert.title": "<span class=\"accent\">CHỨNG CHỈ</span> CỦA EM",
    "cert.featuredTitle": "<i class=\"fa-solid fa-star\" style=\"color: var(--color-accent);\"></i> Chứng Chỉ Tiêu Biểu (Featured)",
    "cert.featuredBadge": "<i class=\"fa-solid fa-star\"></i> TIÊU BIỂU",
    "cert.otherTitle": "<i class=\"fa-solid fa-award\"></i> Chứng Chỉ Khác",
    "portfolio.label": "Các giải pháp công nghệ em đã xây dựng",
    "portfolio.title": "<span class=\"accent\">DỰ ÁN</span> TIÊU BIỂU",
    "portfolio.viewAlbumDetail": "Xem chi tiết Video & Ảnh",
    "portfolio.photoAlbumBadge": "<i class=\"fa-solid fa-images\"></i> Album Ảnh",
    "portfolio.videoAlbumBadge": "<i class=\"fa-solid fa-film\"></i> Video + Ảnh",
    "portfolio.prevProject": "Dự án trước",
    "portfolio.nextProject": "Dự án tiếp",
    "pQuant.badge": "SECTION 01 • FINTECH & QUANTITATIVE ENGINE",
    "pQuant.title": "1. Dự án Phân Tích Định Lượng VN100 (VN100 Quant Pro)",
    "pQuant.overview": "Hệ thống phân tích định lượng cổ phiếu rổ VN100 do em phát triển, kết hợp hồi quy tuyến tính OLS (y = ax + b), tứ phân vị ghép nhóm (Q1, Q2, Q3), phễu lọc 6 tầng 3D (60.000+ phép thử toàn lịch sử), mô hình Mega ML (Ridge/GBDT/Logistic), Hub săn tin 250+ kênh/5 giây và tự động hóa cảnh báo Cloud 24/7.",
    "pQuant.f1Title": "Hồi quy OLS, Tứ phân vị Ghép nhóm & Thang lệnh 2D",
    "pQuant.f1Desc": "Tính toán phương trình hồi quy tuyến tính OLS, phân vị ghép nhóm Q1/Q2/Q3 và trực quan hóa 4 bậc Nhồi lệnh Mua – 4 bậc Chốt lời – Stop-Loss kèm xác suất chạm trên biểu đồ thang lệnh 2D.",
    "pQuant.f2Title": "Biểu đồ Pro 31 Chỉ báo, Vẽ trực tiếp & Hình nón Dự báo",
    "pQuant.f2Desc": "Hỗ trợ 31 chỉ báo tìm kiếm nhanh, Auto-Trendline Pivot, công cụ vẽ Trendline/Đường ngang/Vùng giá trực tiếp trên Canvas và hình nón dự báo xác suất +21 phiên tương lai.",
    "pQuant.f3Title": "Phễu 6 Tầng 3D (60K+ Phép thử), Mega ML & PDF Quy tắc",
    "pQuant.f3Desc": "Mô phỏng phễu 3D 6 tầng, bản đồ cộng hưởng 6×6 và huấn luyện Mega Ensemble (Ridge + GBDT 80 cây + Logistic) trên toàn lịch sử niêm yết để rút trích sổ tay quy tắc PDF.",
    "pQuant.f4Title": "Hub Tin 250+ Kênh/5s, 8 Quy luật Sập & Cloud 24/7",
    "pQuant.f4Desc": "Quét tin tức 250+ nguồn mỗi 5 giây, nhận diện 8 quy luật sập/breakout, quét 100 mã VN100 cách vùng mua ≤5%, quản lý tiền mặt NAV và gửi báo cáo Gmail/Google Sheets/Telegram 24/7.",
    "pQuant.heroCaption": "Chiến thuật Nhồi lệnh Mua / Chốt lời & Biểu đồ Thang lệnh 2D (Nhấn để phóng to)",
    "pQuant.img1Caption": "Thang lệnh 2D & KPI Định lượng",
    "pQuant.img2Caption": "Biểu đồ Pro 31 Chỉ báo & Dự báo",
    "pQuant.img3Caption": "Phễu 6 Tầng 3D & Synergy 6×6",
    "pQuant.img4Caption": "Mega ML & Quy tắc Mua/Bán OOS",
    "pQuant.img5Caption": "Phân bổ Tiền mặt 3D & Dự báo NAV",
    "pQuant.img6Caption": "Cảnh báo Gmail, Sheets & Quét 100 Mã",
    "pHurea.badge": "SECTION 02 • HR TECH & CLUB ERP PLATFORM",
    "pHurea.title": "2. Dự án Hệ thống Quản trị Nhân sự CLB (HuReA Hub)",
    "pHurea.overview": "Nền tảng quản trị nội bộ và đồng bộ dữ liệu thời gian thực do em xây dựng cho 113+ thành viên CLB HuReA, số hóa toàn diện từ hồ sơ nhân sự, điều phối dự án đến đánh giá hiệu suất 360°.",
    "pHurea.f1Title": "Quản trị Nhân sự & Đa Nhiệm kỳ",
    "pHurea.f1Desc": "Quản lý hồ sơ 113+ thành viên theo các Ban chuyên môn, vinh danh Top 5 cá nhân xuất sắc, chuyển đổi linh hoạt giữa các nhiệm kỳ và hỗ trợ ẩn danh dữ liệu nhạy cảm.",
    "pHurea.f2Title": "Điều phối Dự án & Minh chứng",
    "pHurea.f2Desc": "Theo dõi tiến độ chương trình (Setup, Running, Finish), phân công Project Leader, chia team nhân sự và quản lý thư mục nộp minh chứng chuẩn hóa.",
    "pHurea.f3Title": "Đánh giá 360° & Xuất Báo cáo",
    "pHurea.f3Desc": "Chấm điểm tự động theo 4 cấu phần (Hoạt động CLB, Ban, Đánh giá chéo, Điểm cộng), tổng hợp xếp loại thang 10 và xuất file PDF/Excel hàng loạt.",
    "pHurea.f4Title": "Xếp Lịch Họp & Tiện ích Nội bộ",
    "pHurea.f4Desc": "Tạo vote tìm khung giờ họp tối ưu cho nhóm, tích hợp hòm Góp ý & Confession ẩn danh, báo lỗi hệ thống và cấp phát mật khẩu hàng loạt.",
    "pHurea.heroCaption": "Giao diện Dashboard Quản trị HuReA Hub Admin V20 (Nhấn để phóng to)",
    "pHurea.img1Caption": "Cổng Đăng nhập & Showcase",
    "pHurea.img2Caption": "Danh bạ 113+ Nhân sự (Grid)",
    "pHurea.img3Caption": "Hồ sơ Chi tiết Thành viên",
    "pHurea.img4Caption": "Thiết lập Dự án & Team/PL",
    "pHurea.img5Caption": "Quản lý Nhiệm kỳ & Các Ban",
    "pHurea.img6Caption": "Chấm điểm & Nhập Excel",
    "pHurea.img7Caption": "Bảng Điểm & Xuất PDF/Excel",
    "pHurea.img8Caption": "Vote & Xếp Lịch Họp Tối ưu",
    "pHurea.img9Caption": "Hồ sơ Lead Dev & Báo lỗi",
    "pHurea.img10Caption": "Góp ý & Confession Ẩn danh",
    "pHurea.img11Caption": "Hệ thống Nộp Minh Chứng",
    "pHurea.img12Caption": "Quản lý Mật khẩu Hàng loạt",
    "p1.badge": "SECTION 07 • HEALTH TECH & AI",
    "p1.title": "7. Dự án Bot phân tích sức khỏe (AVI Health)",
    "p1.overview": "Hệ sinh thái chăm sóc sức khỏe chủ động do em xây dựng, kết hợp Trợ lý ảo thông minh (Botpress) và Thị giác máy tính (Teachable Machine AI), giúp cá nhân hóa thực đơn dinh dưỡng, kiểm định độ tươi thực phẩm qua camera và đồng hành rèn luyện thể chất mỗi ngày.",
    "p1.f1Title": "Trợ lý ảo thông minh (Avi)",
    "p1.f1Desc": "Sử dụng nền tảng Botpress để giao tiếp tự nhiên, tính toán chính xác chỉ số BMI từ chiều cao và cân nặng. Bot tự động thiết kế thực đơn chi tiết dựa trên lượng calo mục tiêu và các nguyên liệu người dùng đang có sẵn (ví dụ: thịt heo, cà chua, cà rốt), kèm theo hướng dẫn chế biến từng bước và gợi ý lịch tập luyện khoa học.",
    "p1.f2Title": "Kiểm định thực phẩm bằng AI",
    "p1.f2Desc": "Tích hợp mô hình học máy (Teachable Machine Image Model) cho phép quét và phân tích độ tươi ngon của thịt, cá, trái cây, rau củ trực tiếp qua camera điện thoại theo thời gian thực, cảnh báo thực phẩm kém chất lượng để bảo vệ sức khỏe gia đình.",
    "p1.f3Title": "Cộng đồng & Tiện ích Sức khỏe",
    "p1.f3Desc": "Tích hợp diễn đàn hỏi đáp sức khỏe cộng đồng, cập nhật tin tức dinh dưỡng, mẹo bảo quản thực phẩm an toàn cùng hệ thống công cụ nhắc nhở uống thuốc và lịch tập luyện thông minh.",
    "p1.videoCaption": "Video thử nghiệm thực tế sản phẩm AVI Health",
    "p1.img1Caption": "Tổng quan AVI Health",
    "p1.img2Caption": "AI Quét độ tươi thực phẩm",
    "p1.img3Caption": "Tính BMI & Thiết kế thực đơn",
    "p2.badge": "SECTION 08 • E-COMMERCE & EXPRESS LOGISTICS",
    "p2.title": "8. Dự án Sàn thương mại rau củ (AVI Ship)",
    "p2.overview": "Nền tảng thương mại điện tử chuyên biệt do em phát triển để cung ứng nông sản, thực phẩm tươi sống và nhu yếu phẩm gia đình, kết hợp luồng vận chuyển hỏa tốc theo thời gian thực để tối ưu hóa trọn vẹn trải nghiệm đi chợ online.",
    "p2.f1Title": "Mô hình mua sắm thực phẩm chuyên biệt",
    "p2.f1Desc": "Hoạt động độc lập như một nền tảng thương mại điện tử chuyên biệt, phân chia khoa học và rõ ràng các danh mục từ rau củ, trái cây tươi, trứng sạch đến các mặt hàng đồ dùng chăm sóc gia đình.",
    "p2.f2Title": "Vận chuyển hỏa tốc thời gian thực",
    "p2.f2Desc": "Tích hợp luồng giao hàng nhanh theo thời gian thực (ví dụ: hiển thị lộ trình giao hỏa tốc trực tiếp đến trường THPT Lý Tự Trọng), đáp ứng tức thì nhu cầu cung ứng thực phẩm tươi sống trong ngày với chất lượng nguyên vẹn.",
    "p2.f3Title": "Kích cầu mua sắm & Tối ưu trải nghiệm",
    "p2.f3Desc": "Hiển thị nổi bật các mặt hàng bán chạy trong ngày (Best Sellers) cùng hệ thống danh mục khuyến mãi trực quan nhằm kích cầu mua sắm và tối ưu hóa trải nghiệm đi chợ online nhanh chóng, tiện lợi.",
    "p2.videoCaption": "Video giới thiệu hệ sinh thái AVI Health & Sàn thương mại AVI Ship",
    "p2.img1Caption": "Bộ đôi AVI Health & Ship",
    "p2.img2Caption": "Danh mục nông sản & Khuyến mãi",
    "p2.img3Caption": "Giao hỏa tốc THPT Lý Tự Trọng",
    "p3.badge": "SECTION 09 • SOCIAL IMPACT & DISASTER RELIEF TECH",
    "p3.title": "9. Dự án VNDEER (Hệ thống điều phối cứu trợ thiên tai)",
    "p3.overview": "Hệ thống công nghệ điều phối cứu trợ và ứng phó khẩn cấp toàn diện do em sáng lập và phát triển nhằm hỗ trợ khi xảy ra thiên tai tại Việt Nam, tích hợp bản đồ SOS thời gian thực, định danh VNeID minh bạch, hồ sơ y tế khẩn cấp (ICE) và cảnh báo xả lũ hồ đập.",
    "p3.f1Title": "Bản đồ tuyến đầu thời gian thực",
    "p3.f1Desc": "Hiển thị trực quan các tín hiệu cấp cứu (SOS), vị trí các đội cứu hộ và điểm tập kết. Hệ thống cung cấp số liệu phân loại rõ ràng theo từng địa bàn (ví dụ: 16 hộ đang cần cứu trợ khẩn cấp tại Xã Vĩnh Lương) để điều hướng nguồn lực chính xác, tránh chồng chéo.",
    "p3.f2Title": "Định danh minh bạch (VNeID)",
    "p3.f2Desc": "Xác thực người nhận hàng cứu trợ thông qua tính năng quét mã QR trên Thẻ căn cước (VNeID), đảm bảo vật tư cứu trợ đến đúng người, đúng thời điểm và có thể truy xuất minh bạch toàn bộ lịch sử nhận hỗ trợ.",
    "p3.f3Title": "Hồ sơ Y tế khẩn cấp (ICE)",
    "p3.f3Desc": "Lưu trữ các chỉ số sinh tồn và tiền sử bệnh lý quan trọng (nhóm máu, dị ứng, lịch sử phẫu thuật) cùng thông tin liên hệ của người thân, giúp lực lượng cứu hộ y tế có ngay phác đồ xử lý an toàn khi tiếp cận nạn nhân.",
    "p3.f4Title": "Cảnh báo rủi ro sinh tồn & Thủy điện",
    "p3.f4Desc": "Cập nhật liên tục lưu lượng xả lũ, mực nước của các đập thủy điện (như đập Sông Cái) và cung cấp cẩm nang sinh tồn chi tiết khi bị cô lập, ngập lụt hoặc phải di chuyển trong vùng nguy hiểm.",
    "p3.video1Caption": "Video Showcase vận hành hệ thống điều phối VNDEER",
    "p3.video2Caption": "Trailer chính thức dự án cứu trợ thiên tai VNDEER",
    "p3.img1Caption": "Mạng lưới cứu trợ VNDEER",
    "p3.img2Caption": "Bản đồ SOS & Đập Sông Cái",
    "p3.img3Caption": "Định danh VNeID & Hồ sơ ICE",
    "portfolio.stat1": "Dự án GitHub",
    "portfolio.stat2": "Quỹ gây dựng (Tr.đ)",
    "portfolio.stat3": "Khóa K51 UEH",
    "gallery.label": "Ảnh nghệ thuật",
    "gallery.title": "<span class=\"accent\">MASONRY</span> GALLERY",
    "contact.label": "Kết nối",
    "contact.title": "<span class=\"accent\">LIÊN HỆ</span> VỚI EM",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Điện thoại",
    "contact.addressLabel": "Địa chỉ",
    "contact.addressValue": "Đại học Kinh tế TP.HCM (UEH), TP. Hồ Chí Minh",
    "contact.githubLabel": "GitHub",
    "contact.formName": "Họ và tên",
    "contact.formNamePlaceholder": "Nhập họ tên của anh/chị...",
    "contact.formEmail": "Email",
    "contact.formEmailPlaceholder": "Nhập email liên hệ...",
    "contact.formSubject": "Chủ đề",
    "contact.formSubjectPlaceholder": "Nhập chủ đề trao đổi...",
    "contact.formMessage": "Tin nhắn",
    "contact.formMessagePlaceholder": "Nhập lời nhắn gửi tới em...",
    "contact.formSubmit": "<i class=\"fa-solid fa-paper-plane\"></i> Gửi Tin Nhắn",
    "contact.alertSuccess": "Em cảm ơn anh/chị đã gửi tin nhắn! Em sẽ phản hồi trong thời gian sớm nhất.",
    "lightbox.zoom": "Phóng to / Thu nhỏ",
    "lightbox.close": "Đóng",
    "footer.copyright": "&copy; 2026 <span class=\"primary\">NGUYỄN TRẦN TIẾN PHÚC</span>. Được em thiết kế với <i class=\"fa-solid fa-heart\" style=\"color:#FF6B6B\"></i> và niềm đam mê Tài chính &amp; Công nghệ.",
    "p1.badge": "SECTION 07 • HEALTH TECH & AI",
    "p1.title": "7. Dự án Bot phân tích sức khỏe (AVI Health)",
    "p2.badge": "SECTION 08 • E-COMMERCE & EXPRESS LOGISTICS",
    "p2.title": "8. Dự án Sàn thương mại rau củ (AVI Ship)",
    "p3.badge": "SECTION 09 • SOCIAL IMPACT & DISASTER RELIEF TECH",
    "p3.title": "9. Dự án VNDEER (Hệ thống điều phối cứu trợ thiên tai)",
    "pOM.badge": "SECTION 03 • AI VIDEO PRODUCTION STUDIO",
    "pOM.title": "3. Dự án Xưởng Phim AI & Pipeline Remotion (OpenMontage)",
    "pOM.overview": "Xưởng sản xuất video AI chạy hoàn toàn tại local do em phát triển, kết hợp 750+ phong cách dàn dựng, 37+ giọng đọc đa thể loại (Piper & Edge TTS), 40+ font chữ tiếng Việt, nhận diện phụ đề Faster-Whisper STT và kết xuất MP4 tự động qua Remotion & FFmpeg.",
    "pOM.f1Title": "Thư viện 750+ Phong cách & Playbook",
    "pOM.f1Desc": "Cung cấp 750+ mẫu kịch bản và bảng màu từ Cyberpunk, Finance, Documentary đến TikTok/Shorts, áp dụng bảng màu thương hiệu và chèn cảnh vào Timeline chỉ bằng 1 chạm.",
    "pOM.f2Title": "37+ Giọng Đọc AI & Phụ đề Karaoke Whisper",
    "pOM.f2Desc": "Tích hợp phòng thu đa giọng đọc (Nam/Nữ/Tin tức/Podcast/Trailer) chạy offline với Piper TTS và bóc băng Faster-Whisper tự động đồng bộ phụ đề Karaoke từng từ.",
    "pOM.f3Title": "Công cụ Sáng tạo AI & Render Engine",
    "pOM.f3Desc": "Tích hợp vẽ sơ đồ Mermaid, tạo Code Card Pygments, tách nền rembg, nâng nét khuôn mặt GFPGAN/Real-ESRGAN và xuất video MP4 chuẩn 1080p qua Backlot & Remotion.",
    "pOM.videoCaption": "Video demo sản phẩm tạo từ OpenMontage AI Studio",
    "pOM.img1Caption": "Giao diện Studio Chính",
    "pOM.img2Caption": "Kho 750+ Mẫu & Style",
    "pOM.img3Caption": "Kịch bản & Timeline",
    "pOM.img4Caption": "37+ Giọng đọc Đa thể loại",
    "pOM.img5Caption": "40+ Font Tiếng Việt",
    "pOM.img6Caption": "Piper TTS & Whisper STT",
    "pOM.img7Caption": "Bộ Công cụ AI Sáng tạo",
    "pOM.img8Caption": "Tiến trình Render MP4",
    "pOM.img9Caption": "Trình phát Video Thành phẩm",
    "pMike.badge": "SECTION 04 • WEB VIDEO EDITOR & MOTION CODE",
    "pMike.title": "4. Dự án Trình Dựng Video Đa Lớp (Mike Editor Pro 4.0 & Hyperframes)",
    "pMike.overview": "Hệ sinh thái dựng video nền web do em xây dựng, gồm Mike Editor Pro 4.0 (kho 1.200+ mẫu LUT, VFX, Graphic, Font, Chuyển cảnh, SFX/BGM tự tổng hợp) và không gian Video Editor Workspace kết hợp Hyperframes dựng video giới thiệu TP.HCM bằng code.",
    "pMike.f1Title": "Timeline Đa Lớp & 1.200+ Preset Chuyên Nghiệp",
    "pMike.f1Desc": "Hỗ trợ 7 track song song (Video, VFX, Text, Graphic, Subs, PiP B-roll, Audio/SFX) với kho 200 bộ màu LUT, 200 VFX, 200 Graphic CTA, 200 kiểu chữ & 20 hiệu ứng chuyển cảnh.",
    "pMike.f2Title": "Keyframes, Safe Zone & Kho Âm thanh Tự Tạo",
    "pMike.f2Desc": "Chỉnh sửa trực tiếp trên Canvas, đặt Keyframe chuyển động, bật khung an toàn TikTok/Reels 9:16 và sử dụng kho 200 SFX/BGM tổng hợp sẵn trước khi xuất FFmpeg MP4.",
    "pMike.f3Title": "Hyperframes — Dựng Video Bằng Code (HCM Intro)",
    "pMike.f3Desc": "Kết xuất video giới thiệu TP. Hồ Chí Minh sắc nét từng khung hình bằng Hyperframes HTML/CSS/JS motion composition và kiểm thử snapshot tự động.",
    "pMike.videoCaption": "Video giới thiệu TP.HCM kết xuất từ Hyperframes & Mike Editor",
    "pMike.img1Caption": "Giao diện Timeline Đa Lớp",
    "pMike.img2Caption": "Kho 200 Bộ Màu LUT",
    "pMike.img3Caption": "Chỉnh Màu Điện Ảnh",
    "pMike.img4Caption": "20 Hiệu Ứng Chuyển Cảnh",
    "pMike.img5Caption": "200 Font & Keyframes",
    "pMike.img6Caption": "Chỉnh Sửa Trực Tiếp Canvas",
    "pMike.img7Caption": "Kho 200 SFX & Nhạc Nền",
    "pMike.img8Caption": "Hyperframes HCM Intro (1)",
    "pMike.img9Caption": "Hyperframes HCM Intro (2)",
    "pPortfolio.badge": "SECTION 05 • INTERACTIVE 3D PORTFOLIO & ART DIRECTION",
    "pPortfolio.title": "5. Dự án Website Hồ Sơ Nghệ Thuật Van Gogh (Personal Portfolio)",
    "pPortfolio.overview": "Website portfolio cá nhân của em lấy cảm hứng từ Đêm Đầy Sao (Van Gogh), tích hợp nền video nghệ thuật kết hợp Starlight Particles, hiệu ứng GSAP Anti-Gravity, hệ thống song ngữ Việt/Anh động, CV & Chứng chỉ phóng to Lightbox, Full-Media Preloader và kiến trúc Album Dự án tương tác.",
    "pPortfolio.f1Title": "Không gian Nghệ thuật Đêm Đầy Sao & Starlight Particles",
    "pPortfolio.f1Desc": "Kết hợp nền video Đêm Đầy Sao chuyển động mượt mà cùng hệ thống hạt ánh sáng Starlight Particles phản ứng theo con trỏ chuột và nhạc nền Van Gogh đồng bộ trạng thái phát.",
    "pPortfolio.f2Title": "Hệ thống Song ngữ Việt/Anh & Lightbox CV/Chứng chỉ",
    "pPortfolio.f2Desc": "Chuyển đổi tức thì toàn bộ giao diện, CV (CV_VIE/CV_ENG) và mô tả dự án giữa Tiếng Việt & Tiếng Anh kèm hộp thoại chào mừng ngay khi truy cập và trình phóng to Lightbox đa điểm.",
    "pPortfolio.f3Title": "Hiệu ứng GSAP Anti-Gravity & Full-Media Preloader",
    "pPortfolio.f3Desc": "Thẻ kỹ năng chuyên môn lơ lửng bằng GSAP ScrollTrigger kết hợp Spotlight Cards theo tọa độ chuột và trình tải trước tài nguyên (video, âm thanh, ảnh) hiển thị tiến độ thực tế.",
    "pPortfolio.f4Title": "Album 9 Dự án Tương tác & Bảo vệ Tài nguyên Media",
    "pPortfolio.f4Desc": "Hiển thị lưới 9 dự án trọng điểm kèm Modal chi tiết có điều hướng bàn phím/mũi tên, carousel dự án GitHub khác và lớp bảo vệ chống tải/kéo thả hình ảnh, video.",
    "pPortfolio.heroCaption": "Giao diện Hero Đêm Đầy Sao Van Gogh & Chuyển đổi Song ngữ (Nhấn để phóng to)",
    "pPortfolio.img1Caption": "Hero Đêm Đầy Sao Van Gogh",
    "pPortfolio.img2Caption": "Bento Grid & CV Song ngữ",
    "pPortfolio.img3Caption": "4 Thẻ Kỹ năng Anti-Gravity",
    "pPortfolio.img4Caption": "Carousel Chứng chỉ Cá nhân",
    "pPortfolio.img5Caption": "Lưới 9 Album Dự án Tiêu biểu",
    "pPortfolio.img6Caption": "Khu vực Liên hệ & Footer",
    "pHL.badge": "SECTION 06 • HUMANITARIAN AI & 5D VECTOR MATCHING",
    "pHL.title": "6. Dự án Đối Chiếu AI 5D Tìm Người Thân Thất Lạc (haylentieng.vn)",
    "pHL.overview": "Dự án AI phi lợi nhuận do em phát triển nhằm tự động thu thập ~13.000 hồ sơ tìm người thân trên 1.083 trang từ haylentieng.vn, áp dụng bộ đối chiếu đa chiều (5D Matching Engine) kết hợp lịch sử sáp nhập/chia tách địa giới hành chính Việt Nam để tìm kiếm các cặp hồ sơ trùng khớp cao.",
    "pHL.f1Title": "Scraper Song Song 13.000+ Hồ Sơ (Node & Python)",
    "pHL.f1Desc": "Thu thập có kiểm soát retry và chuẩn hóa toàn bộ thông tin mã số, năm thất lạc, họ tên, cha mẹ, anh chị em và câu chuyện tìm kiếm từ haylentieng.vn.",
    "pHL.f2Title": "Lọc Phễu 4 Tầng & Chuẩn Hóa Địa Danh Lịch Sử",
    "pHL.f2Desc": "Tích hợp từ điển chuyển đổi tên tỉnh/huyện cũ sang mới (ví dụ: Hà Tây, Minh Hải, Thuận Hải, Vĩnh Phú...) giúp không bỏ sót hồ sơ thất lạc nhiều thập kỷ.",
    "pHL.m1": "Hồ sơ đã thu thập",
    "pHL.m2": "Trang dữ liệu quét",
    "pHL.m3": "Chấm điểm 5 chiều",
    "pHL.m4": "Phi lợi nhuận cộng đồng",
    "pHL.note": "Dashboard hỗ trợ lọc nhanh các cặp trùng khớp ≥80%, trùng 100% tên cha/mẹ và in báo cáo đối chiếu tức thì trên trình duyệt.",
    "pHL.cta": "Mở Bảng Đối Chiếu AI Live",
    "pHL.heroCaption": "Tổng quan Hệ thống Đối chiếu AI 5D haylentieng.vn (Nhấn để phóng to)",
    "links.brokerGit": "GitHub: broker",
    "links.brokerLive": "Live: Broker",
    "links.quantGit": "GitHub: vn100-linear-quant",
    "links.quantLive": "Live: VN100 Quant Pro",
    "links.ckGit": "GitHub: chungkhoan",
    "links.widgetGit": "GitHub: vn-stock-widget",
    "links.hureaHubGit": "GitHub: hurea_hub",
    "links.hureaHubLive": "Live: HuReA Hub (Vercel)",
    "links.hureaGit": "GitHub: hurea",
    "links.hureaLive": "Live: GitHub Pages",
    "links.omGit": "GitHub: OpenMontage",
    "links.omLive": "Live: OpenMontage Portal",
    "links.mikeGit": "GitHub: mike-editor",
    "links.mikeLive": "Live: Mike Editor",
    "links.veGit": "GitHub: video-editor",
    "links.veLive": "Live: Workspace",
    "links.portfolioGit": "GitHub: portfolio",
    "links.portfolioLive": "Live: Van Gogh Portfolio",
    "links.hlGit": "GitHub: haylentieng-scraper",
    "links.hlLive": "Live: AI Matching Dashboard",
    "links.foodcheckGit": "GitHub: foodcheck",
    "links.foodcheckLive": "Live: FoodCheck AI",
    "links.foodcheckerGit": "GitHub: foodchecker",
    "links.foodcheckerLive": "Live: FoodChecker",
    "links.aviEcosystemGit": "GitHub Ecosystem",
    "links.aviEcosystemLive": "Live Demo",
    "links.vndeerGit": "GitHub: VNDeer",
    "links.vndeerLive": "Live: VNDeer Suite",
    "links.vndeerViGit": "GitHub: VN-DEER",
    "links.vndeerEnGit": "GitHub: VN-DEER_EN",
    "portfolio.stat1": "Dự án GitHub",
    "githubDir.label": "✦ Các Dự Án Mã Nguồn Mở Khác ✦",
    "githubDir.title": "<span class=\"accent\">DỰ ÁN GITHUB</span> KHÁC",
    "githubDir.subtitle": "Các repository tiêu biểu khác ngoài 9 album dự án trọng điểm phía trên do em phát triển tại <strong>github.com/Tonykosuy</strong> — kéo ngang hoặc bấm mũi tên để xem chi tiết &amp; trải nghiệm trực tiếp.",
    "githubDir.gitBtn": "GitHub Repo",
    "githubDir.liveBtn": "Mở Web Live",
    "githubDir.cat.fintech": "FINTECH & QUANT",
    "githubDir.cat.ai_video": "AI & VIDEO STUDIO",
    "githubDir.cat.hr": "HR & AUTOMATION",
    "githubDir.cat.social": "SOCIAL & HEALTH",
    "githubDir.cat.web": "WEB & CREATIVE",
    "repo.broker.title": "Broker — Sàng Lọc & Phân Tích Kỹ Thuật VN100",
    "repo.broker.desc": "Hệ thống web tự động quét ~130 mã cổ phiếu VN100 qua 8 chiến lược định lượng, tính Win Rate, tỷ lệ Risk:Reward và đề xuất kế hoạch giải ngân 3 đợt theo thời gian thực.",
    "repo.broker.feat": "Auto-Screener • Backtest 8 chỉ báo • Kế hoạch TP/SL • Tin tức FireAnt",
    "repo.chungkhoan.title": "Chứng Khoán — Truy Xuất Dữ Liệu & Xuất Excel 100 Mã VN100",
    "repo.chungkhoan.desc": "Công cụ truy xuất lịch sử giá cổ phiếu VN100/VN30, tra cứu hồ sơ doanh nghiệp HOSE/HNX/UPCOM, vẽ biểu đồ nến kỹ thuật và xuất báo cáo Excel 100 sheet theo nhóm ngành.",
    "repo.chungkhoan.feat": "Xuất 100 Sheet Excel • Lịch sử giá OHLCV • Tra cứu Doanh nghiệp • PTKT",
    "repo.vn100_linear_quant.title": "VN100 Linear Quant — Hồi Quy Tuyến Tính & Tứ Phân Vị Ghép Nhóm",
    "repo.vn100_linear_quant.desc": "Hệ thống phân tích định lượng cổ phiếu VN100 kết hợp hồi quy tuyến tính OLS (y = ax + b), tứ phân vị mẫu số liệu ghép nhóm (Q1, Q2, Q3, IQR), nhận diện S/R và điểm mua/bán đa nhân tố.",
    "repo.vn100_linear_quant.feat": "OLS Đa Khung (1W–1Y) • Phân vị Ghép nhóm • Pivot S/R • SSI/DNSE Live",
    "repo.vn_stock_widget.title": "VN Stock Widget — Tiện Ích Desktop Chứng Khoán & Năng Suất Pastel",
    "repo.vn_stock_widget.desc": "Bộ 6 widget desktop Windows nổi (Always-on-top) theo dõi VN-INDEX, danh mục P&L thực tế, Speech-to-Text Whisper offline, báo thức Pomodoro, quản lý công việc và kệ lưu trữ nhanh.",
    "repo.vn_stock_widget.feat": "Bảng giá VCI/SSI 5s • Danh mục P&L • Whisper Offline • Tự ẩn khi chơi game",
    "repo.hurea_hub.title": "HuReA Hub — Nền Tảng Quản Trị Nhân Sự & ERP CLB (Vercel)",
    "repo.hurea_hub.desc": "Cổng triển khai chính thức của hệ thống quản trị nội bộ CLB Nhân sự HuReA (UEH) cho 113+ thành viên: quản lý đa nhiệm kỳ, điều phối dự án, chấm điểm 360° và xuất PDF/Excel hàng loạt.",
    "repo.hurea_hub.feat": "113+ Thành viên • Đánh giá 360° • Xếp lịch họp • Xuất PDF/Excel hàng loạt",
    "repo.hurea.title": "HuReA Dashboard — Hệ Thống Điều Hành Thành Viên & Minh Chứng",
    "repo.hurea.desc": "Phiên bản web dashboard đầy đủ của CLB HuReA với đăng nhập PIN 6 số, paste nhập nhanh từ Excel, hòm Góp ý & Confession ẩn danh, Photobooth và lưu trữ minh chứng chuẩn hóa.",
    "repo.hurea.feat": "Đăng nhập PIN • Nhập nhanh Excel • Confession ẩn danh • Photobooth",
    "repo.OpenMontage.title": "OpenMontage — Xưởng Phim AI Đa Tác Tử & Remotion Pipeline",
    "repo.OpenMontage.desc": "Studio sản xuất video AI chạy local tích hợp 750+ phong cách dàn dựng, 37+ giọng đọc Piper/Edge TTS, 40+ font chữ tiếng Việt, Faster-Whisper STT và pipeline kết xuất Remotion MP4.",
    "repo.OpenMontage.feat": "750+ Styles • 37+ Giọng đọc • Faster-Whisper STT • Ink Theater & Backlot",
    "repo.mike_editor.title": "Mike Editor Pro 4.0 — Trình Dựng Video Timeline Đa Lớp Nền Web",
    "repo.mike_editor.desc": "Trình chỉnh sửa video đa lớp trực quan trên trình duyệt với 200 bộ màu LUT điện ảnh, 200 VFX filters, 200 graphic CTA, 200 kiểu chữ/font, 20 chuyển cảnh, keyframes và kho 200 SFX/BGM.",
    "repo.mike_editor.feat": "1.200+ Presets (LUT/VFX/Font/SFX) • Keyframe • Safe Zone • FFmpeg MP4",
    "repo.video_editor.title": "Video Editor Workspace — Dựng Video Bằng Code (Hyperframes)",
    "repo.video_editor.desc": "Không gian tích hợp các dự án dựng phim bằng code gồm Mike Editor Pro 4.0, video giới thiệu TP.HCM dựng bằng Hyperframes và template timeline render tự động.",
    "repo.video_editor.feat": "HCM Intro Hyperframes • Mike Editor Pro • Render Frame-Accurate",
    "repo.semi_auto_job_hub.title": "Semi-Auto AI Job Hub — Phân Tích ATS & Gửi CV Hàng Loạt",
    "repo.semi_auto_job_hub.desc": "Hệ thống thu thập việc làm đa nguồn, chấm điểm Fit 5 chiều & đảo ngược ATS (career-ops), tùy biến CV gắn QR Portfolio, khử dấu hiệu AI Writing và gửi Gmail SMTP kèm CV PDF.",
    "repo.semi_auto_job_hub.feat": "Chấm điểm ATS 5D • Khử AI Writing • Kèm CV PDF (VI/EN) • Gmail Bulk",
    "repo.haylentieng_scraper.title": "Haylentieng.vn — AI 5D Matching Tìm Người Thân Thất Lạc",
    "repo.haylentieng_scraper.desc": "Dự án phi lợi nhuận thu thập ~13.000 hồ sơ từ haylentieng.vn (1.083 trang), sử dụng bộ đối chiếu AI 5 chiều & phễu 4 tầng kết hợp lịch sử địa danh hành chính Việt Nam để gợi ý đoàn tụ.",
    "repo.haylentieng_scraper.feat": "13.000+ Hồ sơ • AI 5D Matching • Lịch sử Địa danh VN • Dashboard Trực quan",
    "repo.VNDeer.title": "VNDeer — Hệ Sinh Thái Điều Phối Cứu Trợ Thiên Tai Toàn Diện",
    "repo.VNDeer.desc": "Hệ thống đầy đủ gồm 7 trang web điều phối cứu trợ: Bản đồ SOS tuyến đầu, tra cứu hộ dân ngập lụt, định danh QR VNeID, hồ sơ y tế ICE, cảnh báo xả lũ thủy điện và đồng bộ Google Sheets.",
    "repo.VNDeer.feat": "7 Trang Chức năng • Bản đồ SOS GIS • Quét QR VNeID • Hồ sơ Y tế ICE",
    "repo.VN_DEER.title": "VN-DEER — Cổng Điều Phối & Xác Minh Cứu Trợ (Bản Tiếng Việt)",
    "repo.VN_DEER.desc": "Ứng dụng web di động tối ưu cho tình nguyện viên và người dân vùng lũ gửi tín hiệu SOS kèm tọa độ GPS, báo triệu chứng y tế khẩn cấp và xác thực nhận hàng qua mã QR VNeID.",
    "repo.VN_DEER.feat": "Gửi SOS & GPS • Xác thực CCCD/VNeID • Cảnh báo Đập Thủy điện",
    "repo.VN_DEER_EN.title": "VN-DEER EN — Hệ Thống Điều Phối Cứu Trợ Khẩn Cấp (Bản Quốc Tế)",
    "repo.VN_DEER_EN.desc": "Phiên bản quốc tế hóa song ngữ của hệ thống VN-DEER dành cho các tổ chức cứu trợ, tình nguyện viên quốc tế và trình diễn cuộc thi đổi mới sáng tạo xã hội (YAI / SV.STARTUP).",
    "repo.VN_DEER_EN.feat": "Chuẩn Quốc tế • Định danh VNeID • Hồ sơ Y tế ICE • Bản đồ Tuyến đầu",
    "repo.foodcheck.title": "FoodCheck (AVI Health) — AI Quét & Kiểm Định Độ Tươi Thực Phẩm",
    "repo.foodcheck.desc": "Ứng dụng web kết hợp cẩm nang nhận biết độ tươi thịt/cá/trái cây, mẹo bảo quản chuẩn nhiệt độ và mô hình Thị giác máy tính Teachable Machine quét độ tươi thực phẩm qua camera.",
    "repo.foodcheck.feat": "Camera AI Quét Thực phẩm • Hướng dẫn Bảo quản • Cảnh báo Ôi thiu",
    "repo.foodchecker.title": "FoodChecker — Mô-đun Kiểm Tra An Toàn & Độ Tươi Thực Phẩm",
    "repo.foodchecker.desc": "Phiên bản web chuyên biệt phục vụ kiểm định chất lượng nông sản & thực phẩm tươi sống trực tiếp trên trình duyệt điện thoại, tích hợp chuyển đổi camera trước/sau tức thì.",
    "repo.foodchecker.feat": "Chuyển Camera Trước/Sau • Nhận diện AI Thời gian thực • Mobile-First",
    "repo.stamplocker.title": "StampLocker — Sổ Tay Sưu Tầm Tem Ảnh Kỷ Niệm (Coffee Journal)",
    "repo.stamplocker.desc": "Ứng dụng web chụp ảnh kỷ niệm với khung tem đục lỗ cổ điển SVG, đếm ngược đóng dấu, hiệu ứng âm thanh màn trập, ghi chú tay và lưu trữ vào sổ lưu bút qua Google Apps Script.",
    "repo.stamplocker.feat": "Khung Tem SVG Đục lỗ • Zoom 1x/2x • Sổ Lưu bút Đám mây",
    "repo.Nguoi_yeu_vu_tru.title": "Aether Particles v7.0 — Không Gian Hạt Vũ Trụ 3D Tương Tác Cử Chỉ",
    "repo.Nguoi_yeu_vu_tru.desc": "Trải nghiệm nghệ thuật 3D WebGL điều khiển hàng nghìn hạt ánh sáng thành Hệ Mặt Trời, Trái Đất, Sao Hỏa, Sao Mộc và Trái Tim bằng cử chỉ tay qua webcam kết hợp âm nhạc.",
    "repo.Nguoi_yeu_vu_tru.feat": "Điều khiển Cử chỉ 2 Tay • Đồ họa Neon 3D • Nhạc nền & Thiệp Valentine"
  },
  en: {
    "meta.title": "NGUYEN TRAN TIEN PHUC | Portfolio",
    "meta.description": "Personal Portfolio - Nguyen Tran Tien Phuc | Dual Major in Stock Market & International Business at UEH",
    "nav.logoTitle": "TIEN PHUC",
    "nav.logoSub": "— Finance & Technology —",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.certificates": "Certificates",
    "nav.portfolio": "Projects",
    "nav.contact": "Contact",
    "marquee.about": "ABOUT ME",
    "about.label": "✦ Quantitative Finance • AI Automation • Product Engineering ✦",
    "about.title": "HELLO, I AM",
    "about.name": "NGUYEN TRAN TIEN PHUC",
    "about.bio": "I am a sophomore pursuing a dual major in <strong>Stock Market &amp; International Business</strong> at the University of Economics Ho Chi Minh City (UEH – Batch K51), having also completed an exchange program in Sustainable Business &amp; Environmental Law at <strong>Universitas Airlangga</strong>. I enjoy turning financial thinking into working software products — from a VN100 quantitative stock engine and an internal HR ERP serving 113+ HuReA Club members to AI video studios and social-impact platforms like VNDEER and haylentieng.vn. Eager to learn and quick to ship, I look forward to contributing measurable value to professional teams.",
    "about.quote": "\"Technology matters most when it solves real problems — from sharper financial decisions to tangible social impact.\"",
    "about.portraitAlt": "Portrait",
    "about.creativity": "Creativity",
    "about.skillsTitle": "Skills & Certifications",
    "about.skill1": "Stock Market & ESG Analysis",
    "about.skill2": "AI Automation (n8n, Make, Botpress)",
    "about.skill3": "Google Data Analytics",
    "about.skill4": "MOS Expert & IELTS 6.0",
    "about.skill5": "Project Management & Leadership",
    "cv.badge": "Curriculum Vitae (CV)",
    "cv.zoomHint": "Click CV to zoom in",
    "cv.clickToView": "View Full & Zoom In CV",
    "cv.langNote": "English Version (Switch EN/VI language at the top to view the Vietnamese CV)",
    "journey.label": "✦ Core Competencies Built Through Real-World Impact ✦",
    "journey.title": "<span class=\"accent\">CORE</span> SKILLS",
    "journey.t1Title": "FINANCE & AI BOT",
    "journey.t1Desc": "Technical Analysis & n8n Investment Bot (10% ROI in 3 months)",
    "journey.t2Title": "AI & AUTOMATION",
    "journey.t2Desc": "Automated AI Pipelines via n8n, Make, Kodular, Botpress & Veo 3",
    "journey.t3Title": "DATA & WEB DEV",
    "journey.t3Desc": "Google Data Analytics, MOS Expert & Commercial Web Platforms",
    "journey.t4Title": "ESG & LEADERSHIP",
    "journey.t4Desc": "Founder VNDEER, Leader B&B (HuReA) & Green Youth Lab (Unicef)",
    "cert.label": "Achievements",
    "cert.title": "<span class=\"accent\">PERSONAL</span> CERTIFICATES",
    "cert.featuredTitle": "<i class=\"fa-solid fa-star\" style=\"color: var(--color-accent);\"></i> Featured Certificates",
    "cert.featuredBadge": "<i class=\"fa-solid fa-star\"></i> FEATURED",
    "cert.otherTitle": "<i class=\"fa-solid fa-award\"></i> Other Certificates",
    "portfolio.label": "Technology Solutions Archive",
    "portfolio.title": "<span class=\"accent\">FEATURED</span> PROJECTS",
    "portfolio.viewAlbumDetail": "View Video & Photo Details",
    "portfolio.photoAlbumBadge": "<i class=\"fa-solid fa-images\"></i> Photo Album",
    "portfolio.videoAlbumBadge": "<i class=\"fa-solid fa-film\"></i> Video + Photos",
    "portfolio.prevProject": "Previous Project",
    "portfolio.nextProject": "Next Project",
    "pQuant.badge": "SECTION 01 • FINTECH & QUANTITATIVE ENGINE",
    "pQuant.title": "1. VN100 Quantitative Analyzer & 3D Funnel (VN100 Quant Pro)",
    "pQuant.overview": "Quantitative equity engine for the VN100 basket combining OLS linear regression (y = ax + b), grouped data quartiles (Q1, Q2, Q3), a 3D 6-stage verification funnel (60,000+ historical trials), Mega ML ensemble (Ridge/GBDT/Logistic), a 250+ channel/5s news hub, and 24/7 Cloud automation.",
    "pQuant.f1Title": "OLS Regression, Grouped Quartiles & 2D Ladder",
    "pQuant.f1Desc": "Computes OLS linear trends, grouped Q1/Q2/Q3 quartiles, and renders 4 Buy-in tranches, 4 Take-Profit levels, and Stop-Loss probabilities on an interactive 2D pyramiding ladder.",
    "pQuant.f2Title": "31-Indicator Pro Chart, Drawing Tools & Future Cone",
    "pQuant.f2Desc": "Searchable 31-indicator picker, Auto-Trendline pivots, interactive Trendline/Horizontal/Zone canvas drawing tools, and a +21-session probabilistic future forecast cone.",
    "pQuant.f3Title": "3D 6-Stage Funnel (60K+ Trials), Mega ML & PDF Playbook",
    "pQuant.f3Desc": "Interactive 3D 6-stage verification funnel, 6×6 synergy matrix, and full-listing Mega Ensemble training (Ridge + 80-tree GBDT + Logistic) that distills a symbol-specific PDF rulebook.",
    "pQuant.f4Title": "250+ Channel/5s News Hub, 8 Crash Laws & 24/7 Cloud",
    "pQuant.f4Desc": "Polls 250+ VN financial news feeds every 5s, detects 8 crash/breakout regimes, scans all 100 VN100 tickers within ≤5% of buy zones, tracks cash NAV, and dispatches Gmail/Sheets/Telegram alerts.",
    "pQuant.heroCaption": "Pyramiding Buy/Sell Tactics & 2D Order Ladder Chart (Click to zoom)",
    "pQuant.img1Caption": "2D Ladder & Quantitative KPIs",
    "pQuant.img2Caption": "31-Indicator Pro Chart & Cone",
    "pQuant.img3Caption": "3D 6-Stage Funnel & 6×6 Synergy",
    "pQuant.img4Caption": "Mega ML & OOS Buy/Sell Rules",
    "pQuant.img5Caption": "3D Cash Allocation & NAV Forecast",
    "pQuant.img6Caption": "Gmail Alerts, Sheets & ≤5% Scan",
    "pHurea.badge": "SECTION 02 • HR TECH & CLUB ERP PLATFORM",
    "pHurea.title": "2. Club HR Management & Data Sync Platform (HuReA Hub)",
    "pHurea.overview": "An internal ERP and real-time data synchronization platform for 113+ HuReA Club members, digitizing HR profiles, project staffing, and 360° evaluations.",
    "pHurea.f1Title": "HR Directory & Multi-Term Sync",
    "pHurea.f1Desc": "Manages 113+ member profiles across departments, highlights Top 5 performers, switches smoothly between terms, and masks sensitive data.",
    "pHurea.f2Title": "Project & Evidence Management",
    "pHurea.f2Desc": "Tracks program stages (Setup, Running, Finish), assigns Project Leaders, organizes sub-teams, and standardizes evidence submission folders.",
    "pHurea.f3Title": "360° Evaluation & Report Export",
    "pHurea.f3Desc": "Automates 10-point grading across 4 pillars (Club, Department, 360° Peer Review, Bonus) with 1-click batch PDF and Excel exports.",
    "pHurea.f4Title": "Smart Scheduler & Internal Tools",
    "pHurea.f4Desc": "Finds optimal group meeting slots via availability polls, paired with an anonymous Confession Box, bug tracker, and bulk password manager.",
    "pHurea.heroCaption": "HuReA Hub Admin V20 Executive Dashboard Interface (Click to zoom)",
    "pHurea.img1Caption": "Login Portal & Showcase Mode",
    "pHurea.img2Caption": "113+ Member HR Grid View",
    "pHurea.img3Caption": "Detailed Member Profile Modal",
    "pHurea.img4Caption": "Project & Team/PL Allocation",
    "pHurea.img5Caption": "Multi-Term & Department Setup",
    "pHurea.img6Caption": "Club Scoring & Excel Import",
    "pHurea.img7Caption": "Final Scoreboard & PDF Export",
    "pHurea.img8Caption": "Optimal Meeting Slot Scheduler",
    "pHurea.img9Caption": "Lead Dev Profile & Bug Tracker",
    "pHurea.img10Caption": "Anonymous Feedback & Confession",
    "pHurea.img11Caption": "Standardized Evidence Hub",
    "pHurea.img12Caption": "Bulk Password Administration",
    "p1.badge": "SECTION 07 • HEALTH TECH & AI",
    "p1.title": "7. AI Health Analysis Bot & Assistant (AVI Health)",
    "p1.overview": "A proactive healthcare ecosystem combining an Intelligent Virtual Assistant (Botpress) and Computer Vision (Teachable Machine AI) to personalize nutrition meal plans, inspect food freshness via smartphone camera, and guide daily fitness routines.",
    "p1.f1Title": "Intelligent Virtual Assistant (Avi)",
    "p1.f1Desc": "Powered by Botpress for natural communication, accurately calculating BMI from height and weight. Automatically designs detailed meal plans based on target calories and ingredients the user already has on hand (e.g., pork, tomatoes, carrots), complete with step-by-step cooking instructions and tailored workout schedules.",
    "p1.f2Title": "AI Food Freshness Inspection",
    "p1.f2Desc": "Integrates a Teachable Machine Image Model to scan and analyze the freshness quality of meat, fish, fruits, and vegetables directly through a smartphone camera in real time, alerting users to spoiled produce.",
    "p1.f3Title": "Community & Health Utilities",
    "p1.f3Desc": "Features an interactive health Q&A forum, curated nutrition news, food preservation tips, and smart reminder tools for taking medication and maintaining daily workouts.",
    "p1.videoCaption": "Live Product Demo — AVI Health Assistant & AI Scanner",
    "p1.img1Caption": "AVI Health Overview",
    "p1.img2Caption": "AI Food Freshness Scanner",
    "p1.img3Caption": "BMI & Custom Meal Planner",
    "p2.badge": "SECTION 08 • E-COMMERCE & EXPRESS LOGISTICS",
    "p2.title": "8. Fresh Produce E-Commerce Platform (AVI Ship)",
    "p2.overview": "A specialized e-commerce marketplace supplying fresh farm produce and household essentials, integrated with real-time express delivery routing to optimize the online grocery shopping experience.",
    "p2.f1Title": "Specialized Grocery Shopping Model",
    "p2.f1Desc": "Operates independently as a dedicated e-commerce platform with clear, intuitive categories spanning fresh vegetables, fruits, organic eggs, and family household care products.",
    "p2.f2Title": "Real-Time Express Delivery",
    "p2.f2Desc": "Integrates real-time rapid delivery workflows (e.g., live express delivery tracking directly to Ly Tu Trong High School) to fulfill daily fresh grocery demands with guaranteed quality.",
    "p2.f3Title": "Smart Merchandising & Demand Stimulation",
    "p2.f3Desc": "Prominently showcases daily best-selling items and curated promotional categories to stimulate purchasing and streamline the online grocery shopping journey.",
    "p2.videoCaption": "Ecosystem Walkthrough — AVI Health & AVI Ship Marketplace",
    "p2.img1Caption": "AVI Health & Ship Duo",
    "p2.img2Caption": "Produce Categories & Promos",
    "p2.img3Caption": "Express Delivery to Ly Tu Trong HS",
    "p3.badge": "SECTION 09 • SOCIAL IMPACT & DISASTER RELIEF TECH",
    "p3.title": "9. VNDEER Project (Disaster Relief Coordination System)",
    "p3.overview": "A comprehensive disaster relief coordination and emergency response system in Vietnam, integrating real-time frontline SOS mapping, transparent VNeID citizen verification, emergency medical profiles (ICE), and hydropower dam flood alerts.",
    "p3.f1Title": "Real-Time Frontline Rescue Map",
    "p3.f1Desc": "Visually displays live SOS distress signals, rescue team positions, and assembly points. Provides clear regional breakdowns (e.g., 16 households in urgent need in Vinh Luong Commune) to route relief resources accurately and prevent overlap.",
    "p3.f2Title": "Transparent Citizen Verification (VNeID)",
    "p3.f2Desc": "Authenticates relief recipients by scanning QR codes on Citizen ID cards (VNeID), ensuring relief supplies reach the right people at the right time with a fully traceable support history.",
    "p3.f3Title": "Emergency Medical Profile (ICE)",
    "p3.f3Desc": "Stores vital signs and critical medical history (blood type, allergies, surgical history) along with family emergency contacts, enabling medical rescue teams to apply safe treatment protocols immediately upon reaching victims.",
    "p3.f4Title": "Survival Risk & Hydropower Flood Alerts",
    "p3.f4Desc": "Continuously updates flood discharge rates and water levels of hydropower dams (such as Song Cai Dam) while providing detailed survival handbooks for isolation, flooding, or evacuation through hazardous zones.",
    "p3.video1Caption": "VNDEER Command System Showcase Video",
    "p3.video2Caption": "Official VNDEER Disaster Relief Project Trailer",
    "p3.img1Caption": "VNDEER Relief Network",
    "p3.img2Caption": "SOS Map & Song Cai Dam Alert",
    "p3.img3Caption": "VNeID QR & ICE Medical Profile",
    "portfolio.stat1": "GitHub Projects",
    "portfolio.stat2": "Funds Raised (M VND)",
    "portfolio.stat3": "UEH Batch K51",
    "gallery.label": "Art Gallery",
    "gallery.title": "<span class=\"accent\">MASONRY</span> GALLERY",
    "contact.label": "Get in Touch",
    "contact.title": "<span class=\"accent\">CONTACT</span> ME",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Phone",
    "contact.addressLabel": "Location",
    "contact.addressValue": "University of Economics Ho Chi Minh City (UEH), HCMC",
    "contact.githubLabel": "GitHub",
    "contact.formName": "Full Name",
    "contact.formNamePlaceholder": "Enter your full name...",
    "contact.formEmail": "Email",
    "contact.formEmailPlaceholder": "Enter your email...",
    "contact.formSubject": "Subject",
    "contact.formSubjectPlaceholder": "Enter subject...",
    "contact.formMessage": "Message",
    "contact.formMessagePlaceholder": "Write your message...",
    "contact.formSubmit": "<i class=\"fa-solid fa-paper-plane\"></i> Send Message",
    "contact.alertSuccess": "Thank you for your message!",
    "lightbox.zoom": "Zoom In / Out",
    "lightbox.close": "Close",
    "footer.copyright": "&copy; 2026 <span class=\"primary\">NGUYEN TRAN TIEN PHUC</span>. Designed with <i class=\"fa-solid fa-heart\" style=\"color:#FF6B6B\"></i> and a passion for technology.",
    "p1.badge": "SECTION 07 • HEALTH TECH & AI",
    "p1.title": "7. AI Health Analysis Bot & Assistant (AVI Health)",
    "p2.badge": "SECTION 08 • E-COMMERCE & EXPRESS LOGISTICS",
    "p2.title": "8. Fresh Produce E-Commerce Platform (AVI Ship)",
    "p3.badge": "SECTION 09 • SOCIAL IMPACT & DISASTER RELIEF TECH",
    "p3.title": "9. VNDEER Project (Disaster Relief Coordination System)",
    "pOM.badge": "SECTION 03 • AI VIDEO PRODUCTION STUDIO",
    "pOM.title": "3. AI Video Production Studio & Remotion Pipeline (OpenMontage)",
    "pOM.overview": "A local-first AI video production studio combining 750+ visual playbooks, 37+ Piper & Edge TTS voice personas, 40+ fonts, Faster-Whisper STT karaoke subtitles, and automated MP4 rendering via Remotion & FFmpeg.",
    "pOM.f1Title": "750+ Visual Styles & Playbook Library",
    "pOM.f1Desc": "Ships 750+ styled templates spanning Cyberpunk, Finance, Documentary, and TikTok/Shorts with 1-click palette sync and direct Timeline scene insertion.",
    "pOM.f2Title": "37+ AI Voices & Faster-Whisper Subtitles",
    "pOM.f2Desc": "Includes a multi-genre voice studio (News, Podcast, Storytelling, Trailer) with offline Piper TTS and Faster-Whisper word-level karaoke caption sync.",
    "pOM.f3Title": "AI Creative Tools & Remotion Render Engine",
    "pOM.f3Desc": "Built-in Mermaid architecture diagrams, Pygments code cards, rembg background removal, GFPGAN/Real-ESRGAN enhancement, and 1080p Backlot MP4 rendering.",
    "pOM.videoCaption": "Product Demo Video Generated by OpenMontage AI Studio",
    "pOM.img1Caption": "Main Studio Workspace",
    "pOM.img2Caption": "750+ Styles & Playbooks",
    "pOM.img3Caption": "Script & Scene Timeline",
    "pOM.img4Caption": "37+ Multi-Genre Voices",
    "pOM.img5Caption": "40+ Typography Presets",
    "pOM.img6Caption": "Piper TTS & Whisper STT",
    "pOM.img7Caption": "Creative AI Toolchain",
    "pOM.img8Caption": "MP4 Render Progress",
    "pOM.img9Caption": "Final Video Player",
    "pMike.badge": "SECTION 04 • WEB VIDEO EDITOR & MOTION CODE",
    "pMike.title": "4. Multi-Track Web Video Editor (Mike Editor Pro 4.0 & Hyperframes)",
    "pMike.overview": "A web video creation ecosystem pairing Mike Editor Pro 4.0 (1,200+ cinema LUTs, VFX, motion graphics, fonts, transitions, synthesized SFX/BGM) with the Hyperframes code-driven video workspace.",
    "pMike.f1Title": "Multi-Track Timeline & 1,200+ Pro Presets",
    "pMike.f1Desc": "Supports 7 parallel tracks (Video, VFX, Text, Graphic, Subtitles, PiP B-roll, Audio/SFX) loaded with 200 LUTs, 200 VFX, 200 CTA graphics, 200 fonts, and 20 transitions.",
    "pMike.f2Title": "Keyframes, Safe Zones & Synthesized Audio",
    "pMike.f2Desc": "Direct canvas editing, keyframe animation, TikTok/Reels 9:16 safe-zone overlays, and 200 built-in synthesized SFX/BGM tracks ready for FFmpeg export.",
    "pMike.f3Title": "Hyperframes — Code-Driven Video (HCM Intro)",
    "pMike.f3Desc": "Renders a frame-accurate Ho Chi Minh City showcase film using HTML/CSS/JS Hyperframes motion composition and automated visual checks.",
    "pMike.videoCaption": "Ho Chi Minh City Intro Film Rendered with Hyperframes & Mike Editor",
    "pMike.img1Caption": "Multi-Track Timeline UI",
    "pMike.img2Caption": "200 Cinema LUT Library",
    "pMike.img3Caption": "Cinematic Color Grading",
    "pMike.img4Caption": "20 Scene Transitions",
    "pMike.img5Caption": "200 Fonts & Keyframes",
    "pMike.img6Caption": "Direct Canvas Editing",
    "pMike.img7Caption": "200 SFX & BGM Library",
    "pMike.img8Caption": "Hyperframes HCM Intro (1)",
    "pMike.img9Caption": "Hyperframes HCM Intro (2)",
    "pPortfolio.badge": "SECTION 05 • INTERACTIVE 3D PORTFOLIO & ART DIRECTION",
    "pPortfolio.title": "5. Interactive Van Gogh Starry Night Portfolio Website",
    "pPortfolio.overview": "Starry Night themed personal portfolio inspired by Van Gogh, pairing an animated artistic backdrop with Starlight Particles, GSAP Anti-Gravity skill tickets, a live bilingual VI/EN engine, Lightbox CV & Certificate viewer, Full-Media Preloader, and interactive project albums.",
    "pPortfolio.f1Title": "Van Gogh Starry Night Canvas & Starlight Particles",
    "pPortfolio.f1Desc": "Blends a looping Starry Night video canvas with interactive mouse-reactive Starlight Particles and a synchronized Van Gogh background soundtrack toggle.",
    "pPortfolio.f2Title": "Bilingual VI/EN Engine & Lightbox CV / Certificates",
    "pPortfolio.f2Desc": "Instant Vietnamese/English translation across UI, CV images (CV_VIE/CV_ENG), and project descriptions with an entry language selector and zoomable Lightbox viewer.",
    "pPortfolio.f3Title": "GSAP Anti-Gravity Motion & Full-Media Preloader",
    "pPortfolio.f3Desc": "Floating core-skill tickets animated with GSAP ScrollTrigger, mouse-tracking Spotlight Cards, and a real-progress asset preloader for video, audio, and images.",
    "pPortfolio.f4Title": "9 Flagship Project Albums & Media Guard",
    "pPortfolio.f4Desc": "9-project showcase grid with a keyboard-navigable detail modal, horizontal GitHub repository carousel, and media protection against dragging or unauthorized saving.",
    "pPortfolio.heroCaption": "Van Gogh Starry Night Hero & Bilingual Interface (Click to zoom)",
    "pPortfolio.img1Caption": "Van Gogh Starry Night Hero",
    "pPortfolio.img2Caption": "About Bento Grid & Bilingual CV",
    "pPortfolio.img3Caption": "4 Anti-Gravity Skill Tickets",
    "pPortfolio.img4Caption": "Personal Certificates Carousels",
    "pPortfolio.img5Caption": "9 Flagship Project Albums Grid",
    "pPortfolio.img6Caption": "Contact Section & Footer",
    "pHL.badge": "SECTION 06 • HUMANITARIAN AI & 5D VECTOR MATCHING",
    "pHL.title": "6. AI 5D Matching Engine for Missing Relatives (haylentieng.vn)",
    "pHL.overview": "Non-profit humanitarian AI project scraping ~13,000 missing-person profiles across 1,083 pages from haylentieng.vn and running a 5D matching engine paired with historical Vietnamese administrative boundary mapping.",
    "pHL.f1Title": "Parallel Scraper for 13,000+ Profiles (Node & Python)",
    "pHL.f1Desc": "Fault-tolerant scraping with retry logic normalizing case IDs, disappearance year, names, parents, siblings, and family search narratives.",
    "pHL.f2Title": "4-Stage Screening Funnel & Geo-History Normalization",
    "pHL.f2Desc": "Translates legacy Vietnamese province/district names (e.g., Ha Tay, Minh Hai, Thuan Hai, Vinh Phu) to prevent missed cross-decade matches.",
    "pHL.m1": "Profiles Scraped",
    "pHL.m2": "Pages Indexed",
    "pHL.m3": "5-Dimension Scoring",
    "pHL.m4": "Non-Profit Community",
    "pHL.note": "Interactive browser dashboard supports instant filtering for ≥80% matches, 100% parent-name overlaps, and print-ready verification reports.",
    "pHL.cta": "Open Live AI Matching Dashboard",
    "pHL.heroCaption": "haylentieng.vn 5D AI Matching System Overview (Click to zoom)",
    "links.brokerGit": "GitHub: broker",
    "links.brokerLive": "Live: Broker",
    "links.quantGit": "GitHub: vn100-linear-quant",
    "links.quantLive": "Live: VN100 Quant Pro",
    "links.ckGit": "GitHub: chungkhoan",
    "links.widgetGit": "GitHub: vn-stock-widget",
    "links.hureaHubGit": "GitHub: hurea_hub",
    "links.hureaHubLive": "Live: HuReA Hub (Vercel)",
    "links.hureaGit": "GitHub: hurea",
    "links.hureaLive": "Live: GitHub Pages",
    "links.omGit": "GitHub: OpenMontage",
    "links.omLive": "Live: OpenMontage Portal",
    "links.mikeGit": "GitHub: mike-editor",
    "links.mikeLive": "Live: Mike Editor",
    "links.veGit": "GitHub: video-editor",
    "links.veLive": "Live: Workspace",
    "links.portfolioGit": "GitHub: portfolio",
    "links.portfolioLive": "Live: Van Gogh Portfolio",
    "links.hlGit": "GitHub: haylentieng-scraper",
    "links.hlLive": "Live: AI Matching Dashboard",
    "links.foodcheckGit": "GitHub: foodcheck",
    "links.foodcheckLive": "Live: FoodCheck AI",
    "links.foodcheckerGit": "GitHub: foodchecker",
    "links.foodcheckerLive": "Live: FoodChecker",
    "links.aviEcosystemGit": "GitHub Ecosystem",
    "links.aviEcosystemLive": "Live Demo",
    "links.vndeerGit": "GitHub: VNDeer",
    "links.vndeerLive": "Live: VNDeer Suite",
    "links.vndeerViGit": "GitHub: VN-DEER",
    "links.vndeerEnGit": "GitHub: VN-DEER_EN",
    "portfolio.stat1": "GitHub Projects",
    "githubDir.label": "✦ Other Open-Source Repositories ✦",
    "githubDir.title": "<span class=\"accent\">OTHER GITHUB</span> PROJECTS",
    "githubDir.subtitle": "Additional repositories on <strong>github.com/Tonykosuy</strong> outside the 9 flagship project albums above — swipe or use the arrows to browse source code &amp; live demos.",
    "githubDir.gitBtn": "GitHub Repo",
    "githubDir.liveBtn": "Open Live Web",
    "githubDir.cat.fintech": "FINTECH & QUANT",
    "githubDir.cat.ai_video": "AI & VIDEO STUDIO",
    "githubDir.cat.hr": "HR & AUTOMATION",
    "githubDir.cat.social": "SOCIAL & HEALTH",
    "githubDir.cat.web": "WEB & CREATIVE",
    "repo.broker.title": "Broker — VN100 Auto-Screener & Technical Analysis",
    "repo.broker.desc": "Automated web platform scanning ~130 VN100 stocks across 8 quantitative strategies, calculating Win Rate, R:R ratios, and generating 3-tranche trading plans in real time.",
    "repo.broker.feat": "Auto-Screener • 8-Indicator Backtest • TP/SL Planner • FireAnt News",
    "repo.chungkhoan.title": "Chungkhoan — VN100 Historical Scraper & 100-Sheet Excel Exporter",
    "repo.chungkhoan.desc": "Extracts VN100/VN30 historical OHLCV data, looks up company fundamentals, renders candlestick charts, and exports 100-sheet Excel workbooks grouped by sector.",
    "repo.chungkhoan.feat": "100-Sheet Excel Export • OHLCV History • Corporate Lookup • TA Charts",
    "repo.vn100_linear_quant.title": "VN100 Linear Quant — OLS Regression & Grouped Quartile Engine",
    "repo.vn100_linear_quant.desc": "Quantitative analyzer combining OLS linear regression (y = ax + b), grouped data quartiles (Q1, Q2, Q3, IQR), automated S/R zones, and 6-factor Bayesian/Kelly trade signals.",
    "repo.vn100_linear_quant.feat": "Multi-TF OLS • Grouped Quartiles • Pivot S/R • SSI/DNSE Live API",
    "repo.vn_stock_widget.title": "VN Stock Widget — Pastel Desktop Stock Tracker & Productivity Suite",
    "repo.vn_stock_widget.desc": "Always-on-top Windows desktop productivity suite featuring live VN-INDEX & P&L tracking, offline Whisper Speech-to-Text, Pomodoro alarms, task tracker, and quick-copy shelf.",
    "repo.vn_stock_widget.feat": "5s VCI/SSI Board • Live P&L • Offline Whisper STT • Auto-Hide Watcher",
    "repo.hurea_hub.title": "HuReA Hub — Cloud Club HR & 360° Performance ERP (Vercel)",
    "repo.hurea_hub.desc": "Production deployment of HuReA Club's internal HR ERP (113+ members): multi-term directories, project & PL tracking, 4-pillar 360° evaluation, and batch PDF/Excel exports.",
    "repo.hurea_hub.feat": "113+ Members • 360° Peer Review • Meeting Polls • Batch PDF/Excel",
    "repo.hurea.title": "HuReA Dashboard — Member Operations, Evidence & Confession Hub",
    "repo.hurea.desc": "Full web dashboard featuring 6-digit PIN auth, rapid Excel paste import, anonymous Feedback & Confession box, built-in Photobooth, and centralized evidence storage.",
    "repo.hurea.feat": "PIN Auth • Rapid Excel Import • Anonymous Confessions • Photobooth",
    "repo.OpenMontage.title": "OpenMontage — Multi-Agent AI Video Production Studio & Remotion",
    "repo.OpenMontage.desc": "Local AI video production suite combining 750+ visual playbooks, 37+ Piper/Edge voices, 40+ fonts, Faster-Whisper speech-to-subtitle, and automated Remotion MP4 rendering.",
    "repo.OpenMontage.feat": "750+ Styles • 37+ Voices • Faster-Whisper STT • Ink Theater & Backlot",
    "repo.mike_editor.title": "Mike Editor Pro 4.0 — Web Multi-Track Timeline Video Editor",
    "repo.mike_editor.desc": "Browser-based multi-track video editor packing 200 cinema LUTs, 200 VFX filters, 200 motion graphics, 200 fonts & text styles, 20 transitions, keyframes, and 200 synthesized SFX/BGM.",
    "repo.mike_editor.feat": "1,200+ Presets • Keyframe Animation • Safe Zone • FFmpeg MP4 Export",
    "repo.video_editor.title": "Video Editor Workspace — Code-Driven Motion & Hyperframes",
    "repo.video_editor.desc": "Unified motion engineering workspace housing Mike Editor Pro 4.0, the Hyperframes-powered Ho Chi Minh City intro film, and frame-accurate HTML/CSS/JS video templates.",
    "repo.video_editor.feat": "HCM Intro Hyperframes • Mike Editor Pro • Frame-Accurate Rendering",
    "repo.semi_auto_job_hub.title": "Semi-Auto AI Job Hub — ATS Matcher, Anti-AI Guard & Bulk Mailer",
    "repo.semi_auto_job_hub.desc": "Multi-source job hub with 5D fit scoring & reverse ATS analysis, QR-linked CV tailoring, WP:AISIGNS Anti-AI prose guard, and Gmail Web / SMTP bulk PDF CV dispatching.",
    "repo.semi_auto_job_hub.feat": "5D ATS Scoring • Anti-AI Guard • Dual VI/EN PDF CV • Gmail Bulk Send",
    "repo.haylentieng_scraper.title": "Haylentieng.vn — AI 5D Missing Relatives Matching Dashboard",
    "repo.haylentieng_scraper.desc": "Non-profit initiative scraping ~13,000 missing-person profiles from haylentieng.vn with a 5D AI matching engine, 4-stage funnel, and Vietnam historical province mapping.",
    "repo.haylentieng_scraper.feat": "13,000+ Profiles • 5D AI Matching • VN Historical Geo-Map • Live Dashboard",
    "repo.VNDeer.title": "VNDeer — Full Disaster Relief & Emergency Coordination Suite",
    "repo.VNDeer.desc": "Complete 7-module disaster relief platform: frontline SOS GIS map, flood household lookup, VNeID QR verification, ICE medical profiles, dam discharge alerts, and Google Sheets sync.",
    "repo.VNDeer.feat": "7-Page Web Suite • SOS GIS Map • VNeID QR Auth • ICE Medical Profile",
    "repo.VN_DEER.title": "VN-DEER — Emergency Relief Verification Portal (VN Edition)",
    "repo.VN_DEER.desc": "Mobile-first disaster response web app enabling flood victims and volunteers to broadcast GPS SOS alerts, report medical symptoms, and verify relief aid via VNeID QR codes.",
    "repo.VN_DEER.feat": "GPS SOS Dispatch • VNeID Verification • Hydropower Flood Alerts",
    "repo.VN_DEER_EN.title": "VN-DEER EN — Emergency Relief Verification System (Global Edition)",
    "repo.VN_DEER_EN.desc": "International bilingual edition of VN-DEER built for global NGOs, international rescue coordinators, and social-impact pitch competitions (YAI / SV.STARTUP).",
    "repo.VN_DEER_EN.feat": "Global NGO Ready • VNeID Auth • ICE Medical Card • Frontline GIS Map",
    "repo.foodcheck.title": "FoodCheck (AVI Health) — AI Food Freshness & Camera Inspector",
    "repo.foodcheck.desc": "Web app combining fresh meat/fish/produce inspection guides, cold-storage best practices, and a live Teachable Machine computer-vision camera scanner for food freshness.",
    "repo.foodcheck.feat": "Live AI Camera Scan • Freshness Guides • Spoilage Detection",
    "repo.foodchecker.title": "FoodChecker — Smart Produce Quality & Safety Inspector",
    "repo.foodchecker.desc": "Dedicated mobile-browser food safety inspection module supporting instant front/rear camera switching, visual freshness checklists, and Teachable Machine classification.",
    "repo.foodchecker.feat": "Dual-Camera Switch • Real-Time AI Inference • Mobile-First UI",
    "repo.stamplocker.title": "StampLocker — Coffee Journal Edition Interactive Photo Stamp Book",
    "repo.stamplocker.desc": "Interactive vintage camera web app that frames photos inside perforated SVG postage stamps with slam animation, handwritten captions, and cloud scrapbook sync via Google Apps Script.",
    "repo.stamplocker.feat": "Perforated SVG Stamps • Camera Zoom • Cloud Scrapbook Sync",
    "repo.Nguoi_yeu_vu_tru.title": "Aether Particles v7.0 // Neon Cosmos — Gesture-Controlled 3D Space",
    "repo.Nguoi_yeu_vu_tru.desc": "Interactive Three.js WebGL cosmos morphing thousands of neon particles into Solar System, Earth, Mars, Jupiter, and Heart formations via webcam hand-gesture controls & music.",
    "repo.Nguoi_yeu_vu_tru.feat": "Dual-Hand Gesture Nav • 3D Neon Particles • Valentine Audio Card"
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'vi';

// Helper to build split-text spans while preserving .accent styling
const buildSplitText = (el, htmlString) => {
  const temp = document.createElement('div');
  temp.innerHTML = htmlString;
  el.innerHTML = '';
  let charIndex = 0;

  const processNode = (node, isAccent = false) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split('').forEach((char) => {
        const span = document.createElement('span');
        span.innerText = char === ' ' ? '\u00A0' : char;
        if (isAccent) span.classList.add('accent');
        span.style.transitionDelay = `${charIndex * 30}ms`;
        el.appendChild(span);
        charIndex++;
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const accent = isAccent || node.classList.contains('accent');
      node.childNodes.forEach(child => processNode(child, accent));
    }
  };

  temp.childNodes.forEach(node => processNode(node, false));
};

function applyLanguage(lang) {
  const dict = i18nTranslations[lang] || i18nTranslations.vi;
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);

  // Update HTML lang, title, and meta description
  document.documentElement.lang = lang;
  if (dict["meta.title"]) document.title = dict["meta.title"];
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc && dict["meta.description"]) {
    metaDesc.setAttribute('content', dict["meta.description"]);
  }

  // Switch CV image according to selected language (VI vs EN)
  const cvImg = document.getElementById('cv-preview-img');
  const expectedCvSrc = lang === 'en' ? 'asset/cv/CV_ENG.png' : 'asset/cv/CV_VIE.png';
  if (cvImg) {
    const lightboxImg = document.getElementById('cert-lightbox-img');
    const isCvOpenInLightbox = lightboxImg && lightboxImg.src && (lightboxImg.src.includes('CV_VIE.png') || lightboxImg.src.includes('CV_ENG.png'));
    cvImg.src = expectedCvSrc;
    cvImg.alt = lang === 'en' ? 'CV - Nguyen Tran Tien Phuc (English)' : 'CV - Nguyễn Trần Tiến Phúc (Tiếng Việt)';
    if (isCvOpenInLightbox) {
      lightboxImg.src = expectedCvSrc;
    }
  }

  // Plain text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // HTML elements
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // Image alt attributes
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key] !== undefined) {
      el.setAttribute('alt', dict[key]);
    }
  });

  // Split-text headings
  document.querySelectorAll('[data-i18n-split]').forEach(el => {
    const key = el.getAttribute('data-i18n-split');
    if (dict[key] !== undefined) {
      buildSplitText(el, dict[key]);
    }
  });

  // Update toggle button states
  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === lang);
  });
  const floatingCode = document.getElementById('langFloatingCode');
  if (floatingCode) {
    floatingCode.textContent = lang.toUpperCase();
  }
}

function toggleLanguage() {
  const nextLang = currentLang === 'vi' ? 'en' : 'vi';
  applyLanguage(nextLang);
}

function handleContactSubmit(event) {
  event.preventDefault();
  const dict = i18nTranslations[currentLang] || i18nTranslations.vi;
  alert(dict["contact.alertSuccess"]);
}

// ===== STARLIGHT PARTICLES SYSTEM =====
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

const starColors = [
  { r: 212, g: 165, b: 116 },
  { r: 232, g: 197, b: 146 },
  { r: 193, g: 123, b: 69 },
  { r: 240, g: 232, b: 216 },
  { r: 180, g: 190, b: 220 },
  { r: 160, g: 170, b: 210 },
];

class Star {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.15;
    this.speedY = (Math.random() - 0.5) * 0.15 - 0.05;
    this.color = starColors[Math.floor(Math.random() * starColors.length)];
    this.opacity = Math.random() * 0.6 + 0.1;
    this.maxOpacity = this.opacity;
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinklePhase = Math.random() * Math.PI * 2;
    this.life = 0;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life += this.twinkleSpeed;
    this.opacity = this.maxOpacity * (0.5 + 0.5 * Math.sin(this.life + this.twinklePhase));

    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        this.x -= dx * 0.005;
        this.y -= dy * 0.005;
        this.opacity = Math.min(this.maxOpacity * 1.5, 1);
      }
    }

    if (this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
      this.reset();
    }
  }
  draw() {
    const { r, g, b } = this.color;
    if (this.size > 1.2) {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4);
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.15})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = gradient;
      ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
    ctx.fill();
  }
}

function initStars() {
  stars = [];
  const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 10000));
  for (let i = 0; i < count; i++) {
    stars.push(new Star());
  }
}
initStars();

function connectStars() {
  for (let a = 0; a < stars.length; a++) {
    for (let b = a + 1; b < stars.length; b++) {
      const dx = stars[a].x - stars[b].x;
      const dy = stars[a].y - stars[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const avgColor = {
          r: (stars[a].color.r + stars[b].color.r) / 2,
          g: (stars[a].color.g + stars[b].color.g) / 2,
          b: (stars[a].color.b + stars[b].color.b) / 2
        };
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${avgColor.r}, ${avgColor.g}, ${avgColor.b}, ${0.04 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(stars[a].x, stars[a].y);
        ctx.lineTo(stars[b].x, stars[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => { s.update(); s.draw(); });
  connectStars();
  requestAnimationFrame(animateStars);
}
animateStars();

// ===== NAVBAR SCROLL (Show past Hero) =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.7);
});

// ===== NAV ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 150;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ===== MOBILE NAV TOGGLE =====
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ===== COUNT UP ANIMATION =====
const statNumbers = document.querySelectorAll('.stat-number[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      let current = 0;
      const increment = target / 80;
      const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = target;
          clearInterval(counter);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 30);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => countObserver.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== SPLIT TEXT ENGINE =====
const initSplitText = () => {
  const elements = document.querySelectorAll('.split-text');
  elements.forEach(el => {
    if (!el.hasAttribute('data-i18n-split')) {
      buildSplitText(el, el.innerHTML);
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
};

// ===== SHAPE BLUR & SPOTLIGHT TRACKING =====
const initMouseEffects = () => {
  const mouseBlur = document.getElementById('mouse-blur');
  const spotlightCards = document.querySelectorAll('.spotlight-card');

  window.addEventListener('mousemove', (e) => {
    if (mouseBlur) {
      const x = e.clientX - 250;
      const y = e.clientY - 250;
      mouseBlur.style.transform = `translate(${x}px, ${y}px)`;
    }

    spotlightCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
};

// ===== GLOBAL LIGHTBOX (CV, CERTIFICATES, PROJECT ILLUSTRATIONS) =====
const initCertLightbox = () => {
  const lightbox = document.getElementById('cert-lightbox');
  if (!lightbox) return;

  const lightboxContent = document.getElementById('cert-lightbox-content');
  const lightboxImg = document.getElementById('cert-lightbox-img');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const zoomBtn = document.getElementById('lightbox-zoom-btn');
  const overlay = document.getElementById('cert-lightbox-overlay');

  const openLightboxWithSrc = (src, autoZoom = false) => {
    if (!lightboxImg || !src) return;
    lightboxImg.src = src;
    if (lightboxContent) {
      lightboxContent.classList.toggle('zoomed', autoZoom);
      lightboxContent.scrollTop = 0;
    }
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('show');
    if (lightboxContent) lightboxContent.classList.remove('zoomed');
    const detailModal = document.getElementById('project-detail-modal');
    if (!detailModal || !detailModal.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  };

  const toggleZoom = (e) => {
    if (e) e.stopPropagation();
    if (lightboxContent) {
      lightboxContent.classList.toggle('zoomed');
    }
  };

  // Delegate clicks on any .zoomable-card or .cert-card
  document.querySelectorAll('.zoomable-card, .cert-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      const img = card.querySelector('.zoomable-img, .cert-img, img');
      if (img && img.src) {
        const isCvCard = card.id === 'cv-showcase-card' || img.id === 'cv-preview-img';
        openLightboxWithSrc(img.src, isCvCard);
      }
    });
  });

  if (lightboxImg) {
    lightboxImg.addEventListener('click', toggleZoom);
  }
  if (zoomBtn) {
    zoomBtn.addEventListener('click', toggleZoom);
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }
  if (overlay) {
    overlay.addEventListener('click', closeLightbox);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('show')) {
        closeLightbox();
      } else {
        const detailModal = document.getElementById('project-detail-modal');
        if (detailModal && detailModal.classList.contains('open')) {
          closeProjectAlbumModal();
        }
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const detailModal = document.getElementById('project-detail-modal');
      if (detailModal && detailModal.classList.contains('open') && !lightbox.classList.contains('show')) {
        navigateProjectAlbum(e.key === 'ArrowRight' ? 1 : -1);
      }
    }
  });
};

// ===== ANTI-GRAVITY GSAP ANIMATIONS (4 Skill Tickets) =====
const initAntiGravity = () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn("GSAP or ScrollTrigger not loaded");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector('.starry-night-section');
  const tickets = document.querySelectorAll('.ticket-card');
  const floatingEls = document.querySelectorAll('.floating-el');
  const parallaxWraps = document.querySelectorAll('.parallax-wrap');

  if (!section) return;

  // 1. Entrance Animation for Skill Tickets
  if (tickets.length > 0) {
    gsap.fromTo(tickets,
      { y: 80, rotation: -4, opacity: 0 },
      {
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse"
        },
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.14,
        ease: "power3.out"
      }
    );
  }

  // 2. Continuous Anti-gravity floating (Bobbing)
  floatingEls.forEach((el, i) => {
    gsap.to(el, {
      y: "-=16",
      rotation: "random(-2, 2)",
      duration: "random(2.5, 3.8)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.2
    });
  });

  // 3. Parallax Effect (SCRUB)
  parallaxWraps.forEach(wrap => {
    const depth = parseFloat(wrap.getAttribute('data-depth')) || 0.08;
    gsap.to(wrap, {
      y: -200 * depth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5
      }
    });
  });
};

// ===== CERTIFICATE CAROUSEL CONTROL =====
const initCertCarousels = () => {
  document.querySelectorAll('.cert-carousel-container:not(.repo-carousel-container)').forEach(container => {
    const track = container.querySelector('.cert-carousel-track');
    const prevBtn = container.querySelector('.prev-btn');
    const nextBtn = container.querySelector('.next-btn');
    if (!track) return;

    const getScrollAmount = () => track.clientWidth * 0.8;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
      });
    }

    const updateButtons = () => {
      const isScrollable = track.scrollWidth > track.clientWidth;
      if (!isScrollable) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        return;
      }

      if (prevBtn) {
        prevBtn.style.display = 'flex';
        if (track.scrollLeft <= 10) {
          prevBtn.style.opacity = '0.2';
          prevBtn.style.pointerEvents = 'none';
        } else {
          prevBtn.style.opacity = '1';
          prevBtn.style.pointerEvents = 'auto';
        }
      }

      if (nextBtn) {
        nextBtn.style.display = 'flex';
        const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
        if (isAtEnd) {
          nextBtn.style.opacity = '0.2';
          nextBtn.style.pointerEvents = 'none';
        } else {
          nextBtn.style.opacity = '1';
          nextBtn.style.pointerEvents = 'auto';
        }
      }
    };

    track.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    
    setTimeout(updateButtons, 500);
    setTimeout(updateButtons, 1500);
  });
};

const initAll = () => {
  const safeInit = (name, fn) => {
    try {
      fn();
    } catch (e) {
      console.error(`Error initializing ${name}:`, e);
    }
  };

  safeInit('applyLanguage', () => applyLanguage(currentLang));
  safeInit('initSplitText', initSplitText);
  safeInit('initMouseEffects', initMouseEffects);

  // Video background adjustments
  try {
    const globalVideo = document.getElementById('globalVideo');
    if (globalVideo) {
      if (window.__PORTFOLIO_MEDIA_READY__) {
        if (globalVideo.readyState >= 1 && globalVideo.duration > 3.1 && globalVideo.currentTime < 2.9) {
          globalVideo.currentTime = 3.0;
        }
        globalVideo.play().catch(() => {});
      }

      globalVideo.addEventListener('ended', () => {
        if (globalVideo.duration > 3.1) {
          globalVideo.currentTime = 3.0;
        } else {
          globalVideo.currentTime = 0;
        }
        globalVideo.play().catch(() => {});
      });
    }
  } catch (e) {
    console.error("Error initializing video background:", e);
  }

  safeInit('initAntiGravity', initAntiGravity);
  safeInit('initCertLightbox', initCertLightbox);
  safeInit('initCertCarousels', initCertCarousels);
  safeInit('initAssetProtection', initAssetProtection);
};

// ===== ASSET & MEDIA PROTECTION (DISABLE RIGHT-CLICK, DRAG, VIDEO DOWNLOAD & SHORTCUTS) =====
const initAssetProtection = () => {
  // 1. Block context menu (right-click) globally
  window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }, true);

  // 2. Block dragging of images, videos, links, and other assets
  window.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  }, true);

  // 3. Enforce nodownload & disablePictureInPicture on all video/audio/img elements
  document.querySelectorAll('video, audio').forEach((media) => {
    media.setAttribute('controlsList', 'nodownload noplaybackrate');
    media.setAttribute('disablePictureInPicture', 'true');
    media.setAttribute('disableRemotePlayback', 'true');
    media.disablePictureInPicture = true;
    media.draggable = false;
    media.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  document.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
    img.draggable = false;
    img.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  // 4. Block keyboard shortcuts for saving page/assets or inspecting media URLs
  window.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    // Block Ctrl+S (Save), Ctrl+U (View Source), Ctrl+P (Print/Save PDF)
    if (ctrlOrCmd && (key === 's' || key === 'u' || key === 'p')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Block F12 & Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C
    if (
      e.key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);
};

// Activate protection immediately
initAssetProtection();

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}


// ===== WELCOME LANGUAGE MODAL & ALL-21 GITHUB DIRECTORY FILTERING =====
function choosePortfolioLanguage(lang) {
  applyLanguage(lang);
  sessionStorage.setItem('portfolio_lang_chosen', lang);
  const modal = document.getElementById('portfolio-lang-modal');
  if (modal) modal.classList.add('hidden');
  // User click unlocks audio autoplay smoothly
  if (bgMusic && bgMusic.paused) {
    bgMusic.play().then(() => syncMusicUI(true)).catch(() => {});
  }
}

function openPortfolioLanguageModal() {
  const modal = document.getElementById('portfolio-lang-modal');
  if (modal) modal.classList.remove('hidden');
}

// ===== FLAGSHIP PROJECT ALBUM DETAIL MODAL =====
let activeProjectId = null;

function pauseAllShowcaseVideos() {
  document.querySelectorAll('#project-detail-modal video').forEach((v) => {
    try { v.pause(); } catch (e) {}
  });
}

function getOrderedProjectIds() {
  return Array.from(document.querySelectorAll('#project-detail-modal .project-section-block[id]')).map((el) => el.id);
}

function openProjectAlbumModal(projectId) {
  const modal = document.getElementById('project-detail-modal');
  const contentWrap = document.getElementById('projectDetailModalContent');
  const counterEl = document.getElementById('projectModalCounter');
  if (!modal) return;

  const ids = getOrderedProjectIds();
  if (!ids.length) return;
  const targetId = ids.includes(projectId) ? projectId : ids[0];

  pauseAllShowcaseVideos();

  document.querySelectorAll('#project-detail-modal .project-section-block').forEach((art) => {
    art.classList.toggle('is-active-project', art.id === targetId);
  });

  activeProjectId = targetId;
  const idx = ids.indexOf(targetId);
  if (counterEl) counterEl.textContent = `${idx + 1} / ${ids.length}`;

  if (contentWrap) contentWrap.scrollTop = 0;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectAlbumModal() {
  const modal = document.getElementById('project-detail-modal');
  if (!modal) return;
  pauseAllShowcaseVideos();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  const lightbox = document.getElementById('cert-lightbox');
  if (!lightbox || !lightbox.classList.contains('show')) {
    document.body.style.overflow = '';
  }
}

function navigateProjectAlbum(delta) {
  const ids = getOrderedProjectIds();
  if (!ids.length) return;
  const curIdx = activeProjectId ? ids.indexOf(activeProjectId) : 0;
  const nextIdx = (curIdx + delta + ids.length) % ids.length;
  openProjectAlbumModal(ids[nextIdx]);
}

const initProjectAlbumCards = () => {
  document.querySelectorAll('#projectsAlbumGrid .project-album-card[data-project-target]').forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectAlbumModal(card.getAttribute('data-project-target'));
      }
    });
  });
};

// ===== OTHER GITHUB PROJECTS HORIZONTAL CAROUSEL =====
const initGithubDirectory = () => {
  const track = document.getElementById('githubReposGrid');
  const prevBtn = document.getElementById('repoPrevBtn');
  const nextBtn = document.getElementById('repoNextBtn');
  const dotsWrap = document.getElementById('repoCarouselDots');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.github-repo-card'));
  if (!cards.length) return;

  const getStepWidth = () => {
    const first = cards[0];
    if (!first) return Math.max(320, track.clientWidth * 0.8);
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
    return first.getBoundingClientRect().width + gap;
  };

  // Build pagination dots
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    cards.forEach((card, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'repo-carousel-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Project ${idx + 1}`);
      dot.addEventListener('click', () => {
        track.scrollTo({ left: idx * getStepWidth(), behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    });
  }

  const updateControls = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const isScrollable = maxScroll > 8;

    if (prevBtn) {
      prevBtn.style.display = isScrollable ? 'flex' : 'none';
      const atStart = track.scrollLeft <= 10;
      prevBtn.style.opacity = atStart ? '0.25' : '1';
      prevBtn.style.pointerEvents = atStart ? 'none' : 'auto';
    }
    if (nextBtn) {
      nextBtn.style.display = isScrollable ? 'flex' : 'none';
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
      nextBtn.style.opacity = atEnd ? '0.25' : '1';
      nextBtn.style.pointerEvents = atEnd ? 'none' : 'auto';
    }

    if (dotsWrap) {
      const step = getStepWidth();
      const activeIdx = maxScroll > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 12
        ? cards.length - 1
        : Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / step)));
      dotsWrap.querySelectorAll('.repo-carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === activeIdx);
      });
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getStepWidth(), behavior: 'smooth' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getStepWidth(), behavior: 'smooth' });
    });
  }

  // Smooth mouse drag-to-scroll on desktop
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let movedDistance = 0;

  track.addEventListener('mousedown', (e) => {
    if (e.target.closest('a, button')) return;
    isDragging = true;
    movedDistance = 0;
    startX = e.pageX - track.offsetLeft;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.25;
    movedDistance = Math.abs(x - startX);
    track.scrollLeft = startScrollLeft - walk;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('is-dragging');
  });

  track.addEventListener('click', (e) => {
    if (movedDistance > 6) {
      e.preventDefault();
      e.stopPropagation();
      movedDistance = 0;
    }
  }, true);

  track.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  setTimeout(updateControls, 300);
  setTimeout(updateControls, 1200);
};

// Re-initialize album cards & GitHub carousel cleanly on load
const initPortfolioInteractive = () => {
  initProjectAlbumCards();
  initGithubDirectory();
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initPortfolioInteractive);
} else {
  initPortfolioInteractive();
}
