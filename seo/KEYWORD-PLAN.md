# Kế hoạch từ khóa SEO – Blog tienganhevad.com

File này do scheduled task "SEO – viết bài blog" đọc và cập nhật mỗi lần chạy.
- Mỗi ngày 2 bài (từ 2026-12-20): lượt SÁNG = 1 bài kiến thức tiếng Anh (nhóm A, B, C, D, F, G theo vòng xoay); lượt CHIỀU = 1 bài coaching gia sư (nhóm E).
- Lượt sáng: lấy 1 dòng `- [ ]` đầu tiên của nhóm ghi ở "Lượt tiếp theo", viết bài, đổi thành `- [x]` kèm slug và ngày, rồi chuyển "Lượt tiếp theo" sang nhóm kế tiếp.
- Lượt chiều: lấy 1 dòng `- [ ]` đầu tiên của nhóm E. Không đổi "Lượt tiếp theo".
- Được thêm từ khóa mới vào cuối nhóm phù hợp (tối đa 3 dòng mỗi lần chạy), không xoá dòng của người khác.
- Không viết trùng ý với bài đã có (xem src/content/blog).

Lượt tiếp theo: G

## Vòng xoay nhóm cho lượt SÁNG (lặp lại theo thứ tự)
A → B → A → C → A → D → B → A → F → C → G → D → (quay lại A)
(Nhóm A nhiều lượt nhất vì lượng tìm kiếm lớn nhất. Nhóm E chỉ dùng cho lượt CHIỀU.)

## A. Người học tiếng Anh – "Câu này tiếng Anh nói sao?" (CTA: /quatang, /testdauvao)
- [x] không sao đâu tiếng anh → khong-sao-dau-tieng-anh (2026-12-01)
- [x] bạn làm nghề gì tiếng anh → ban-lam-nghe-gi-tieng-anh (2026-12-01)
- [x] cố lên tiếng anh nói sao → co-len-tieng-anh (2026-12-02)
- [x] tùy bạn tiếng anh là gì → tuy-ban-tieng-anh (2026-12-03)
- [x] nói "đợi chút" bằng tiếng anh lịch sự → doi-chut-tieng-anh (2026-12-04)
- [x] cảm ơn bằng tiếng anh thay cho thank you → cam-on-tieng-anh (2026-12-06)
- [x] xin lỗi tiếng anh ngoài sorry → xin-loi-tieng-anh (2026-12-08)
- [x] hẹn gặp lại tiếng anh tự nhiên → hen-gap-lai-tieng-anh (2026-12-09)
- [x] khen ai đó bằng tiếng anh → khen-ngoi-tieng-anh (2026-12-10)
- [x] từ chối khéo bằng tiếng anh → tu-choi-kheo-tieng-anh (2026-12-11)
- [x] "ăn cơm chưa" tiếng anh nói sao → an-com-chua-tieng-anh (2026-12-13)
- [x] chúc ngủ ngon tiếng anh ngoài good night → chuc-ngu-ngon-tieng-anh (2026-12-14)
- [x] hỏi đường bằng tiếng anh → hoi-duong-tieng-anh (2026-12-15)
- [x] gọi món ở nhà hàng bằng tiếng anh → goi-mon-tieng-anh (2026-12-17)
- [x] small talk tiếng anh là gì, cách bắt chuyện → small-talk-tieng-anh (2026-12-19)
- [x] nói "tôi không hiểu" bằng tiếng anh lịch sự → toi-khong-hieu-tieng-anh (2026-12-21)
- [x] chúc mừng sinh nhật tiếng anh ngoài happy birthday → chuc-mung-sinh-nhat-tieng-anh (2026-12-23)
- [x] hỏi giá bằng tiếng anh khi đi mua sắm → hoi-gia-tieng-anh (2026-12-26)
- [x] hỏi thăm "dạo này thế nào" tiếng anh ngoài how are you → dao-nay-the-nao-tieng-anh (2026-12-28)
- [x] nói "tôi đồng ý" bằng tiếng anh ngoài I agree → toi-dong-y-tieng-anh (2026-12-31)
- [ ] đặt lịch hẹn qua điện thoại bằng tiếng anh
- [ ] lời cảm ơn thầy cô dạy tiếng anh bằng tiếng anh (kèm gợi ý quà tặng)
- [ ] nói "tôi đang bận" bằng tiếng anh lịch sự
- [ ] hỏi "bạn có rảnh không" bằng tiếng anh khi rủ đi chơi
- [ ] chúc mừng năm mới tiếng anh ngoài happy new year
- [ ] "tôi không nghĩ vậy" tiếng anh: phản đối nhẹ nhàng ngoài I don't think so
- [ ] "làm ơn" tiếng anh là gì: please và cách nhờ vả lịch sự

## B. Lỗi người Việt hay mắc & phát âm (CTA: /quatang)
- [x] ngữ điệu tiếng anh → ngu-dieu-tieng-anh (2026-12-01)
- [x] lỗi phát âm âm cuối của người việt → loi-phat-am-am-cuoi (2026-12-02)
- [x] phân biệt /i:/ và /ɪ/ (ship – sheep) → phan-biet-i-dai-i-ngan (2026-12-05)
- [x] cách phát âm th trong tiếng anh → phat-am-th-tieng-anh (2026-12-08)
- [x] trọng âm tiếng anh quy tắc dễ nhớ → trong-am-tieng-anh (2026-12-10)
- [x] nối âm trong tiếng anh → noi-am-tieng-anh (2026-12-14)
- [x] lỗi dịch word-by-word người việt hay mắc → loi-dich-word-by-word (2026-12-16)
- [x] "I very like" sai ở đâu → i-very-like-sai-o-dau (2026-12-20)
- [x] shadowing là gì, cách luyện nói → shadowing-la-gi (2026-12-25)
- [x] âm schwa /ə/ là gì, vì sao quan trọng → am-schwa-la-gi (2026-12-30)
- [ ] phân biệt âm /s/ và /ʃ/ (see – she)
- [ ] phát âm âm /r/ và /l/ cho người việt
- [ ] lỗi quên chia động từ ngôi thứ ba (he go, she like)
- [ ] phân biệt fun và funny
- [ ] "wait me" hay "wait for me": lỗi thiếu giới từ sau động từ (wait for, listen to, depend on)

## C. Người đi làm / tiếng Anh công sở (CTA: /khoa-hoc/cong-viec, /testdauvao)
- [x] mẫu câu tiếng anh trong cuộc họp → mau-cau-tieng-anh-trong-cuoc-hop (2026-12-03)
- [x] viết email tiếng anh xin nghỉ phép → email-xin-nghi-phep-tieng-anh (2026-12-07)
- [x] giới thiệu bản thân bằng tiếng anh khi phỏng vấn → gioi-thieu-ban-than-tieng-anh-phong-van (2026-12-09)
- [x] trả lời "tell me about yourself" → bỏ qua, trùng ý gioi-thieu-ban-than-tieng-anh-phong-van (2026-12-12)
- [x] tiếng anh giao tiếp với khách hàng nước ngoài → tieng-anh-giao-tiep-voi-khach-hang (2026-12-12)
- [x] cách nhắc deadline bằng tiếng anh lịch sự → nhac-deadline-tieng-anh (2026-12-15)
- [x] tiếng anh cho nhân viên sales → tieng-anh-cho-nhan-vien-sales (2026-12-18)
- [x] small talk với sếp nước ngoài → small-talk-voi-sep-nuoc-ngoai (2026-12-22)
- [x] gọi điện thoại công việc bằng tiếng anh → goi-dien-thoai-cong-viec-tieng-anh (2026-12-27)
- [x] xin tăng lương bằng tiếng anh → xin-tang-luong-tieng-anh (2027-01-02)
- [ ] mở đầu bài thuyết trình bằng tiếng anh
- [ ] đàm phán giá bằng tiếng anh
- [ ] viết email follow-up khách hàng bằng tiếng anh
- [ ] tiếng anh khi onboarding đồng nghiệp mới
- [ ] performance review bằng tiếng anh: tự đánh giá và trả lời sếp
- [ ] viết email xin nghỉ việc bằng tiếng anh

## D. Phụ huynh có con 6–18 tuổi (CTA: /quatang, /testdauvao, /lien-he)
- [x] con mất gốc tiếng anh phải làm sao → con-mat-goc-tieng-anh (2026-12-04)
- [x] cách giúp con học tiếng anh tại nhà → giup-con-hoc-tieng-anh-tai-nha (2026-12-16)
- [x] nên cho con học tiếng anh online 1 kèm 1 không → cho-con-hoc-tieng-anh-online-1-kem-1 (2026-12-24)
- [x] lộ trình tiếng anh cho học sinh cấp 2 → lo-trinh-tieng-anh-cho-hoc-sinh-cap-2 (2026-12-29)
- [ ] ôn thi tiếng anh vào lớp 10 cho con
- [ ] con ngại nói tiếng anh phải làm sao
- [ ] chọn gia sư tiếng anh cho con cần lưu ý gì
- [ ] con học tiếng anh mãi không tiến bộ, ba mẹ nên làm gì
- [ ] có nên cho con thi chứng chỉ tiếng anh cambridge từ sớm
- [ ] cho con xem phim hoạt hình tiếng anh có hiệu quả không

## E. Giáo viên / gia sư khởi nghiệp (CTA: /coaching-giao-vien)
- [x] cách tìm học viên dạy tiếng anh online → tim-hoc-vien-day-tieng-anh-online (2026-12-05)
- [x] làm gia sư tiếng anh online cần gì → lam-gia-su-tieng-anh-online (2026-12-11)
- [x] định giá học phí gia sư tiếng anh → dinh-gia-hoc-phi-gia-su-tieng-anh (2026-12-17)
- [x] xây kênh tiktok cho giáo viên tiếng anh → xay-kenh-tiktok-cho-giao-vien-tieng-anh (2026-12-20)
- [x] cách chốt học viên khi tư vấn → cach-chot-hoc-vien-khi-tu-van (2026-12-21)
- [x] giáo viên tiếng anh freelance kiếm bao nhiêu → giao-vien-tieng-anh-freelance-kiem-bao-nhieu (2026-12-23)
- [x] cách dạy buổi học thử tiếng anh online → day-buoi-hoc-thu-tieng-anh-online (2026-12-24)
- [x] soạn giáo án tiếng anh giao tiếp 1 kèm 1 → soan-giao-an-tieng-anh-giao-tiep-1-kem-1 (2026-12-25)
- [x] giáo viên tiếng anh làm nội dung facebook → giao-vien-tieng-anh-lam-noi-dung-facebook (2026-12-26)
- [x] phụ huynh hỏi giá xong không trả lời → phu-huynh-hoi-gia-xong-khong-tra-loi (2026-12-27)
- [x] cách viết bài đăng tìm học viên gia sư → viet-bai-dang-tim-hoc-vien-gia-su (2026-12-28)
- [x] gia sư nên dạy online hay offline → gia-su-day-online-hay-offline (2026-12-29)
- [x] cách giữ chân học viên học lâu dài → giu-chan-hoc-vien-hoc-lau-dai (2026-12-30)
- [x] học viên nghỉ học giữa chừng phải làm sao → hoc-vien-nghi-hoc-giua-chung (2026-12-31)
- [x] gia sư có nên thu học phí trước không → gia-su-thu-hoc-phi-truoc (2027-01-01)
- [x] cách xin feedback và review từ học viên → xin-feedback-review-tu-hoc-vien (2027-01-02)
- [ ] gia sư mới chưa có kinh nghiệm bắt đầu từ đâu
- [ ] chọn ngách dạy tiếng anh để dễ có học viên
- [ ] từ gia sư lên mở lớp riêng, trung tâm nhỏ
- [ ] quản lý lịch dạy và học phí cho gia sư
- [ ] cách tư vấn phụ huynh qua zalo
- [ ] giáo viên tiếng anh làm video tiktok không lộ mặt
- [ ] cách báo giá học phí để không bị seen
- [ ] gia sư tiếng anh có cần chứng chỉ không

## F. Đi nước ngoài: du lịch, định cư, du học (CTA: /khoa-hoc/ca-nhan-hoa, /testdauvao)
- [x] tiếng anh khi đi máy bay, ở sân bay → tieng-anh-o-san-bay (2026-12-06)
- [x] tiếng anh check-in khách sạn → tieng-anh-check-in-khach-san (2026-12-12)
- [x] tiếng anh cần biết khi mới sang mỹ → tieng-anh-khi-moi-sang-my (2026-12-18)
- [x] phỏng vấn visa mỹ bằng tiếng anh → phong-van-visa-my-tieng-anh (2027-01-01)
- [ ] tiếng anh cho người sắp định cư úc, canada
- [ ] đi siêu thị ở mỹ nói tiếng anh thế nào
- [ ] tiếng anh khi đi taxi, uber ở nước ngoài
- [ ] tiếng anh khi đi khám bệnh ở mỹ
- [ ] tiếng anh mở tài khoản ngân hàng, mua sim khi mới sang nước ngoài

## G. Ngành nghề đặc thù (CTA: /khoa-hoc/ca-nhan-hoa, /lien-he)
- [x] tiếng anh cho nghề nail ở mỹ → tieng-anh-nghe-nail (2026-12-07)
- [x] tiếng anh cho nhân viên nhà hàng, khách sạn → tieng-anh-cho-nhan-vien-nha-hang-khach-san (2026-12-13)
- [x] tiếng anh cho môi giới bất động sản → tieng-anh-cho-moi-gioi-bat-dong-san (2026-12-19)
- [ ] tiếng anh cho virtual assistant (VA) amazon
- [ ] tiếng anh cho nhân viên spa
- [ ] tiếng anh cho barista, pha chế
- [ ] tiếng anh cho thợ cắt tóc, salon tóc
- [ ] tiếng anh cho hướng dẫn viên du lịch
- [ ] tiếng anh cho nhân viên bán hàng shop thời trang
