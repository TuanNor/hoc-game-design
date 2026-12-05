# Học Game Design

Web tự học Game Design: 5 giai đoạn, 12 chuyên ngành, 82 khóa có lý thuyết đi kèm thực hành.

## Ba cách dùng và nơi lưu dữ liệu

| Cách dùng | Mở bằng | Dữ liệu lưu ở đâu |
|---|---|---|
| Web công khai | https://tuannor.github.io/hoc-game-design/ | Trình duyệt trên máy của từng người |
| Bản trên claude.ai | https://claude.ai/artifact/C9xDTnexmP7g2VTnAjCRAY | Tài khoản claude.ai (người được chia sẻ quyền Contributor) hoặc trình duyệt của họ |
| App Windows | [Tải HocGameDesign.exe](https://github.com/TuanNor/hoc-game-design/releases/latest/download/HocGameDesign.exe) | File `Documents\Hoc Game Design\tien-do.json` (+ `.bak`) |
| Chạy trên máy | `python -m http.server 5173` rồi mở http://localhost:5173 | Chỉ trong trình duyệt đó |

Chuyển dữ liệu giữa các bản: trang **Sao lưu tiến độ** → tải file sao lưu → khôi phục ở bản kia.

## Cấu trúc

- `index.html`, `styles.css`, `app.js`, `labs.js`: giao diện và logic
- `data/psychology*.js`: chương Tâm lý người chơi (6 bài, giai đoạn 1), thay bài động lực cũ
- `data/`: nội dung bài học, chuyên ngành, xưởng, thể loại, kỹ năng nghề, đi làm, sơ đồ, tham khảo, công cụ
- `templates/`: mẫu tài liệu tải về (`templates/en/`: bản tiếng Anh)
- `i18n.js`, `data/en/`, `data/glossary-en.js`: chuyển ngôn ngữ VI/EN (nút trên thanh trên cùng). Nội dung tiếng Anh nằm trong `data/en/` và được trộn đè lên dữ liệu tiếng Việt; chữ giao diện dịch bằng từ điển `data/en/ui*.en.js`. Chạy `node tools/check-en.js` để tìm chữ tiếng Việt còn sót trong chế độ tiếng Anh. Tiến độ dùng chung cho cả hai ngôn ngữ.
- `desktop/`: mã nguồn app Windows (.NET + WebView2)
- `tests/run.js`: kiểm thử dữ liệu (`node tests/run.js`); `tests/cloud-mock.html`: thử cơ chế lưu tài khoản bằng kho giả lập

## Cập nhật sau khi sửa nội dung

```powershell
node tests/run.js
node tools/build-artifact.js
dotnet publish desktop -c Release -o dist/app
```

Bước 2 tạo `dist/hoc-game-design.html` để đăng lại bản online; bước 3 build lại file .exe (nhúng sẵn toàn bộ web).
