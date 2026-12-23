# assets/models — thư mục mô hình 3D (.glb)

Chứa các mô hình giải phẫu dạng **GLB** (glTF nhị phân) mà web nạp lúc chạy bằng `GLTFLoader`
của Three.js r128. Không có bước build: trình duyệt `fetch` trực tiếp tệp này, vì vậy
**phải chạy qua HTTP** (`node server.js`), mở `index.html` bằng `file://` sẽ không tải được model.

## 1. Danh sách tệp

| Tệp | Kích thước | Số mesh | Trang / chế độ sử dụng | Ghi chú |
|---|---|---|---|---|
| `heart.glb` | ~3.3 MB | 1 (nhiều material) | `#/tim-3d`, card 3D của bài học `#/bai-hoc/tim`, tab “Tim” ở `#/co-quan-3d` | Có ảnh bề mặt (texture) giải phẫu. `js/data/heart3d.js` dùng làm mô hình chính. |
| `lungs.glb` | ~7.6 MB | 2 | tab “Phổi” ở `#/co-quan-3d` | |
| `brain.glb` | ~3.2 MB | 1 | tab “Não” ở `#/co-quan-3d` | |
| `liver.glb` | ~3.9 MB | 2 | tab “Gan” ở `#/co-quan-3d` | Mesh thứ 2 có thể là túi mật / cuống gan nhưng tên node không đủ căn cứ nên **không gắn nhãn**. |
| `kidney.glb` | ~8.1 MB | 12 | tab “Thận” ở `#/co-quan-3d` | Lưới thận gồm nhiều mesh rời nhưng tên node chung là `Object_n` → không gắn nhãn từng cấu trúc. |
| `stomach.glb` | ~3.7 MB | 1 | tab “Dạ dày” ở `#/co-quan-3d` | |
| `cardiovascular.glb` | ~47.4 MB | 676 | `#/ban-do` → chế độ **“Mạch máu thật”**, tab “Toàn thân” ở `#/co-quan-3d` | **Nặng nhất (~1,57 triệu tam giác).** Tên node tiếng Anh chuẩn (`Right_atrium`, `Aortic_arch`, `Renal_artery`, `Portal_vein`, `Femoral_artery`…) nên đây là mô hình duy nhất có điểm nóng giải phẫu gắn theo tên thật. |
| `anatomy.glb` | ~25.1 MB | nhiều | `#/co-the-3d` (lưới cơ thể) | Nguồn mở, xem mục 4. |
| `skeleton.glb` | ~9.8 MB | nhiều | `#/co-the-3d` (lớp xương) | Nguồn mở, xem mục 4. |

Tổng ~112 MB. Khi đẩy lên Git, xem cảnh báo kích thước ở mục 5.

## 2. Bộ Model GP (7 tệp cơ quan + toàn thân)

7 tệp `heart / lungs / brain / liver / kidney / stomach / cardiovascular` là bộ mô hình
**“Model GP”** do nhóm dự án tự cung cấp (tệp gốc nhận từ ngoài, không phải sinh ra bởi code).
Website **không sửa lưới tam giác** của tệp gốc — code chỉ:

- chuẩn hoá tỉ lệ/vị trí về khung nhìn (`Models3D.attach` → `Engine3D.fitModel`);
- đổi màu, độ bóng, độ trong của **material** để hợp bảng chú giải của site;
- bật/tắt hiển thị theo bộ lọc, và tạo điểm nóng / hạt máu đè lên trên.

Chi tiết kỹ thuật nằm ở `js/modules/models3d.js` (bảng `SPECS`).

### Tô lại màu trong `cardiovascular.glb`

Tệp gốc tô màu theo **loại mạch** (động mạch đỏ, tĩnh mạch xanh, nhưng động mạch phổi lại đỏ,
tĩnh mạch phổi tím). Site dùng quy ước **theo hàm lượng oxy** phổ biến trong giảng dạy:

- đỏ = máu giàu oxy, xanh = máu nghèo oxy → động mạch phổi chuyển sang ánh xanh tím,
  tĩnh mạch phổi chuyển sang ánh đỏ (`SPECS.cv.recolor`).

Trang `#/ban-do` có ghi chú rõ điều này ngay dưới bảng chú giải.

### Mesh `Trapezius.*`

Trong `cardiovascular.glb`, các mesh mang tên `Trapezius…` thực chất là **cơ tim**
(`Right_atrium`, `Right_ventricle`…). Code vì thế không xếp chúng vào lớp “mô nền bán trong”
mà tô màu cơ và tính vào bộ lọc “vòng phổi + tim”.

## 3. Vì sao một số mô hình không có điểm nóng

Để gắn nhãn một cấu trúc, cần **tên node hoặc vùng lưới tách bạch** chứng minh vị trí đó đúng.
`brain / lungs / liver / kidney / stomach` chỉ có 1–12 mesh với tên chung (`Object_0`, `Mesh.001`…),
nên trang `#/co-quan-3d` chỉ hiển thị mô hình + mô tả chữ, **không tự bịa tọa độ giải phẫu**.
Các vi cấu trúc (thành động mạch, thành tĩnh mạch, mao mạch, thành phần máu, hệ dẫn truyền)
vẫn dựng bằng code trong `js/modules/illustrations3d.js` vì mô hình cung cấp không biểu diễn chúng.

## 4. Nguồn mở (anatomy.glb, skeleton.glb)

- [BodyParts3D](https://lifesciencedb.jp/bp3d/) — © The Database Center for Life Science,
  [CC-BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en)
- [Z-Anatomy](https://www.z-anatomy.com/) — Gauthier Kervyn, [CC-BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Chuyển thể qua [BodyExplorer](https://github.com/JohanBellander/BodyExplorer) (MIT)

Đây là mô hình giáo dục, **không phải scan y khoa của một người cụ thể**.

## 5. Đưa lên Git / GitHub

- GitHub chặn cứng **100 MB/tệp** và cảnh báo với tệp > 50 MB → `cardiovascular.glb` (47 MB)
  vẫn đẩy trực tiếp được, nhưng toàn bộ thư mục này ~112 MB sẽ làm repo nặng.
- Khuyến nghị: bật **Git LFS** cho `*.glb`, hoặc chuyển mô hình sang một release / CDN và
  chỉ giữ lại các tệp nhẹ trong repo. Nếu xoá `cardiovascular.glb`, trang `#/ban-do` sẽ hiện
  thông báo yêu cầu dùng chế độ khác (xem `Models3D.usable`) — site vẫn chạy bình thường.
- Không xoá `README.md` này: nó là tệp ghi nguồn.
