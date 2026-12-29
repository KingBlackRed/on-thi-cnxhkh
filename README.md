# Ôn thi Chủ nghĩa xã hội khoa học · SP1035

**[Mở trang ôn thi](https://kingblackred.github.io/on-thi-cnxhkh/)** · [Ôn nhanh](https://kingblackred.github.io/on-thi-cnxhkh/#on-nhanh/1) · [Tổng kết từng chương](https://kingblackred.github.io/on-thi-cnxhkh/#cac-bo) · [Thi thử](https://kingblackred.github.io/on-thi-cnxhkh/#thi)

Trang học có **63 bài và 617 câu trắc nghiệm kèm lời giải**, đã đối chiếu với bộ PowerPoint 7 chương. Mỗi bài có số slide PowerPoint, trang PDF bài giảng và trang giáo trình để tra cứu riêng. Bạn có thể đọc từng bài, tự trả lời câu hỏi đầu bài rồi mở thẻ ôn nhanh để kiểm tra mình nhớ được gì.

| Chương | Bài học | Câu luyện | Câu tổng kết |
| --- | ---: | ---: | ---: |
| [1. Nhập môn](https://kingblackred.github.io/on-thi-cnxhkh/#bai/1) | 10 | 49 | 20 |
| [2. Giai cấp công nhân](https://kingblackred.github.io/on-thi-cnxhkh/#bai/2) | 10 | 50 | 20 |
| [3. Chủ nghĩa xã hội và thời kỳ quá độ](https://kingblackred.github.io/on-thi-cnxhkh/#bai/3) | 8 | 45 | 20 |
| [4. Dân chủ và nhà nước](https://kingblackred.github.io/on-thi-cnxhkh/#bai/4) | 9 | 50 | 20 |
| [5. Cơ cấu xã hội và liên minh giai cấp, tầng lớp](https://kingblackred.github.io/on-thi-cnxhkh/#bai/5) | 8 | 44 | 20 |
| [6. Dân tộc và tôn giáo](https://kingblackred.github.io/on-thi-cnxhkh/#bai/6) | 10 | 54 | 20 |
| [7. Gia đình](https://kingblackred.github.io/on-thi-cnxhkh/#bai/7) | 8 | 45 | 20 |
| **Tổng** | **63** | **337** | **140** |

Ngoài các câu trong bảng còn có [5 bộ đề tham khảo](https://kingblackred.github.io/on-thi-cnxhkh/#bo-de) với 140 câu biên soạn theo chủ đề của ba bài kiểm tra và hai đề cuối kỳ. Ba nhóm luyện quiz tập hợp câu hỏi theo phạm vi trong slide: **chương 1–3**, **chương 4–5**, **chương 6–7**. Các nhóm dùng lại ngân hàng của từng chương, không phải đề quiz chính thức trên BKEL.

Phần thi thử mặc định **50 câu trong 50 phút**, theo thông tin thi cuối kỳ ở PowerPoint chương 1, slide 6. Bạn có thể chọn chương, số câu và thời gian khi tạo đề ngẫu nhiên. Trang hướng dẫn có cách tính điểm và điều kiện quiz được nêu trong slide.

## Học trên máy và điện thoại

- Tải tệp [index.html](index.html) về và mở bằng trình duyệt nếu muốn học khi không có mạng. Bạn không cần cài đặt hay đăng nhập.
- Sau khi nộp bài, mở **Sổ tay** để làm lại câu sai và câu bỏ trống. Để chuyển tiến độ sang thiết bị khác, chọn **Tải bản sao**, sau đó mở **Sổ tay → Đọc bản sao** ở thiết bị mới. Hãy nộp bài trước khi chuyển vì bản sao không bao gồm bài đang làm dở.
- Chọn **Phiếu in** nếu muốn in riêng đề và lời giải, kể cả theo ba phạm vi quiz. Các tệp tài liệu gốc không đi kèm bản web GitHub.
- Bản `CNXHKH.html` trong thư mục trên máy có liên kết đến tài liệu gốc, gồm 7 PowerPoint. Giữ nguyên vị trí các tài liệu khi mở bản này.

## Chỉnh sửa nội dung

Các tệp `src/c1.json` đến `src/c7.json` chứa bài học và trắc nghiệm; trường `pptSlides` dùng số slide của PowerPoint từng chương, còn `slides` dùng trang PDF bài giảng. Năm bộ đề nằm trong `src/set-*.json`. Sau khi sửa, chạy `python src/build.py` bằng Python 3.9 trở lên để kiểm tra dữ liệu và tạo lại `index.html`. Nếu có `src/sources.json` trên máy, lệnh cũng tạo lại bản `CNXHKH.html` với liên kết tài liệu cục bộ. Không cần thư viện ngoài.
