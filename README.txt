VIAS PICKLEBALL ACADEMY — WEBSITE DEMO

Mở index.html bằng Chrome, Edge hoặc Safari. Kết nối Internet cần thiết để tải Google Fonts, bản đồ và ảnh bài báo.

CÓ SẴN: giao diện mobile/desktop, 2 ngôn ngữ Việt/Anh, menu cuộn, dịch nội dung, thư viện lọc & phóng ảnh, bản đồ, link đăng ký giải, form soạn thông tin yêu cầu (sao chép nội dung và mở trang Facebook).

LƯU Ý TRƯỚC KHI PHÁT HÀNH:
- Logo chính thức (logo VIAS PickleBall.jpg) đã được tích hợp: header/footer dùng assets/logo-160.jpg, favicon assets/favicon-16.png + favicon-32.png (biểu tượng vợt), Apple touch icon assets/apple-touch-icon.png, ảnh chia sẻ mạng xã hội assets/og-image.jpg (1200x630). og:image đang trỏ tới GitHub Pages; khi có domain riêng, đổi sang URL domain mới. Nên xin file logo vector (SVG/AI) nền trong suốt để thay bản JPG.
- 2026-11-08: đã gỡ toàn bộ ảnh báo chí (Người Lao Động, FPT Play/AAC) do rủi ro bản quyền ảnh và quyền hình ảnh VĐV (Điều 32 BLDS 2015); hero, mục Giải đấu và Gallery giờ chỉ dùng ảnh Facebook VIAS. Ảnh có người vẫn cần media consent trước khi production.
- Video assets/video/vias-fullcourt-1080p.mp4 có watermark @shotbyzaynarlow: cần xin phép người quay trước khi production.
- 2026-11-30: ảnh trên site lấy từ thư mục VIAS Resources (do VIAS cung cấp), đã nén về tối đa 2000px trong assets/photos/ (~13MB). Thư mục gốc VIAS Resources (1,4GB) KHÔNG đưa lên git (.gitignore). Chỉ còn assets/fb/p01.jpg (pro-shop, 315px từ Facebook) chờ ảnh chụp chính thức.
- Ảnh VIAS Coffee có trang trí Giáng sinh: thay sau mùa lễ. Một số ảnh sân tiêu chuẩn gốc có biển quảng cáo bia Michelob 0.0 nên không dùng.
- Banner chính (slideshow 6 ảnh): mặt tiền, cụm sân máy lạnh, khu sân tiêu chuẩn, giải Tân Hưng mở rộng 2026, VIAS Coffee, sân thi đấu (assets/photos/). Ảnh standard-hall/standard-rows/standard-play có watermark nhỏ @shotbyzaynarlow.
- Thanh số liệu: "100+ giải đấu đã tổ chức" và "1.000+ vận động viên đã tham gia" theo nội dung VIAS cung cấp ngày 26/11/2026. CẦN VIAS XÁC NHẬN số tạm "3 tỷ+ tổng giải thưởng" (riêng Michelob ULTRA Asia Open 2026 là 3 tỷ đồng theo Báo Lao Động; APP HCMC Open 50.000 USD chưa diễn ra nên chưa cộng).
- Số sân: 33 sân (30 sân VIP + 3 sân thi đấu chuẩn quốc tế, khán đài dưới 1.000 người) theo nội dung giới thiệu do VIAS cung cấp ngày 26/11/2026. Đã thay số 17 cũ (nguồn Sporttora) ở thanh số liệu và ô đồ họa gallery.
- Bảng giá (section #pricing) lấy từ poster BẢNG GIÁ của VIAS: sân tiêu chuẩn theo khung giờ, cụm sân máy lạnh, sân cố định giảm 10%, VIAS Gym Sport Club, menu VIAS Coffee (assets/photos/coffee-menu.jpg). Poster sân tiêu chuẩn không ghi đơn vị; website ghi "/giờ" theo poster cụm máy lạnh — CẦN VIAS XÁC NHẬN.
- Đặt sân: link Alobo https://datlich.alobo.vn/san/sport_vias_pickleball_academy và Zalo https://zalo.me/0707838686 (từ THÔNG TIN SÂN.docx). Email sales@viaspickleball-academy.com.
- HOTLINE CHƯA THỐNG NHẤT: header dùng 079 769 1468 (theo yêu cầu), THÔNG TIN SÂN.docx ghi 0707 838 686, poster bảng giá ghi 028 789 789 39 và 0707 83 86 86.
- Lịch học và tên huấn luyện viên chưa có.
- Form KHÔNG gửi dữ liệu về máy chủ, không có backend hoặc CMS; đã ghi rõ trong trang.
- Cần xác nhận domain, email, hotline, thông tin pháp lý, privacy policy, media consent, booking API và logo gốc trước khi production.

NGUỒN:
https://www.sporttora.com/muao2026/location
https://theapp.asia/news/app-hcmc-open-2026/
https://htv.vn/giai-pickleball-chau-a-mo-rong-2026-khoi-tranh-222260604205143473.htm
https://discover.reclub.co/vietnam/venue/vias-pickleball-academy--1502676416158238913
https://nld.com.vn/ly-hoang-nam-lo-co-hoi-doat-ngoi-vuong-pickleball-michelob-ultra-196260607222801127.htm
https://blog.fptplay.vn/giai-pickleball-michelob-ultra-chau-a-mo-rong-2026-chinh-thuc-khai-mac

TYPOGRAPHY QA 2026-11-08: Be Vietnam Pro (Google Fonts) with robust system sans-serif fallback. Vietnamese diacritics/line height tuned and tested at desktop/mobile viewport widths.

BRAND THEME 2026-11-08: Bộ màu lấy từ logo — xanh lục #145347 (chính), xanh đậm #0b3a33 (nền tối), cam #d45f14 (nhấn/CTA), kem #f8f3ed (nền trang). Font: Montserrat cho tiêu đề/nhãn (khớp chữ VIAS trong logo), Be Vietnam Pro cho nội dung tiếng Việt. Tất cả biến màu nằm trong :root của index.html.
