// Complete inventory of all 53 images in the workspace (1.jpg - 53.jpg, with 9.png)
const ERUCO_GALLERY = [
  // Đồ Da Thủ Công (7)
  { src: '20.jpg', category: 'leather', label: 'Đồ Da', caption: 'Showroom đồ da ERUCO với túi tote canvas phối da, thắt lưng & hộp quà tặng' },
  { src: '26.jpg', category: 'leather', label: 'Đồ Da', caption: 'Bộ sưu tập thắt lưng da vân cá sấu, da trơn & ví da thủ công' },
  { src: '27.jpg', category: 'leather', label: 'Đồ Da', caption: 'Không gian trưng bày ví da, túi đeo chéo bên bức tranh chợ Bến Thành' },
  { src: '28.jpg', category: 'leather', label: 'Đồ Da', caption: 'Ví cầm tay khóa kéo nhiều sắc màu và túi tote vẽ hoa thủ công' },
  { src: '29.jpg', category: 'leather', label: 'Đồ Da', caption: 'Clutch & ví da cao cấp cùng những chồng hộp quà ERUCO đặc trưng' },
  { src: '12.jpg', category: 'leather', label: 'Đồ Da', caption: 'Giới thiệu mẫu ví nữ da bò đỏ & ví đan xám tại showroom ERUCO' },
  { src: '15.jpg', category: 'leather', label: 'Đồ Da', caption: 'Trải nghiệm trực tiếp chất liệu da và đường kim mũi chỉ thủ công' },

  // Cafe, Trà & Thực Đơn (11)
  { src: '10.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Trà tắc xí muội thanh mát giải nhiệt ngày nắng' },
  { src: '16.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Khoai lang & chuối luộc dân dã thưởng thức cùng cà phê đen đá' },
  { src: '18.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Bạc xỉu đá, cà phê sữa, espresso & đá xay dâu tây tươi' },
  { src: '32.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Bánh mì chảo xíu mại trứng ốp la nóng hổi ăn kèm rau thơm' },
  { src: '33.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Cà phê espresso / cà phê trứng cùng trà đá bên chậu bonsai xanh' },
  { src: '42.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Ly cà phê sáng đậm vị tại bàn gỗ sân vườn ERUCO' },
  { src: '19.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Thực đơn món ngon Phú Yên & cơm trưa văn phòng (Cơm gà xé, Bún gà lá giang...)' },
  { src: '37.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Fast Food Menu — Cơm gà xé, cơm cánh gà, bánh cuốn, chè mít đát' },
  { src: '38.jpg', category: 'cafe', label: 'Cafe & Món Ăn', caption: 'Drinks Menu — Cà phê, sinh tố & nước ép trái cây tươi nguyên chất' },
  { src: '44.jpg', category: 'leather', label: 'Đồ Da', caption: 'Móc khóa da thật dập nổi logo ERUCO® Coffee & Tea — biểu tượng giao thoa Đồ Da & Cafe' },
  { src: '9.png', category: 'space', label: 'Thương Hiệu', caption: 'Banner thương hiệu ERUCO® Coffee & Tea — Đến ERUCO hết xô bồ (309/1 Nguyễn Oanh, Gò Vấp)' },

  // Xe Cafe Mang Đi (3)
  { src: '43.jpg', category: 'takeaway', label: 'Cafe Sáng', caption: 'Quầy xe Cafe sáng mang đi ERUCO: Cafe đá 13K, Cafe sữa đá 15K, Bạc sỉu 18K' },
  { src: '45.jpg', category: 'takeaway', label: 'Cafe Sáng', caption: 'Ly cafe mang đi in thông điệp "Đến ERUCO hết xô bồ" trao tận tay khách hàng' },
  { src: '46.jpg', category: 'takeaway', label: 'Cafe Sáng', caption: 'Đội ngũ pha chế phục vụ cà phê sáng nhanh gọn, thân thiện' },

  // Không Gian Sân Vườn & Thương Hiệu (19)
  { src: '4.jpg', category: 'space', label: 'Không Gian', caption: 'Lối vào sân vườn xanh mát với trần cói đan và bảng hiệu Shop Leather ERUCO Erica' },
  { src: '5.jpg', category: 'space', label: 'Không Gian', caption: 'Không gian sân vườn lên đèn buổi tối cùng ghế đệm da êm ái' },
  { src: '6.jpg', category: 'space', label: 'Không Gian', caption: 'Góc bàn gỗ ghế da xanh olive thoáng đãng, ngập tràn cây xanh' },
  { src: '7.jpg', category: 'space', label: 'Không Gian', caption: 'Toàn cảnh khu vực ngồi buổi tối lung linh ánh đèn vàng ấm cúng' },
  { src: '8.jpg', category: 'space', label: 'Không Gian', caption: 'Hành lang sân vườn ngập nắng sáng với bảng thực đơn lớn' },
  { src: '11.jpg', category: 'space', label: 'Không Gian', caption: 'Lối đi chính buổi chiều tà hướng về bảng hiệu đèn neon ERUCO®' },
  { src: '14.jpg', category: 'space', label: 'Không Gian', caption: 'Góc bàn ghế trắng trang trí khung cửa sổ sắc màu trẻ trung' },
  { src: '22.jpg', category: 'space', label: 'Không Gian', caption: 'Góc làm việc lý tưởng với laptop, menu đồ uống và hoa tulip trắng' },
  { src: '31.jpg', category: 'space', label: 'Không Gian', caption: 'Làm việc cùng ly cà phê đen đá và mô hình nghệ thuật tại ERUCO' },
  { src: '34.jpg', category: 'space', label: 'Không Gian', caption: 'Không gian thư giãn buổi tối yên tĩnh sau giờ làm việc' },
  { src: '35.jpg', category: 'space', label: 'Không Gian', caption: 'Mặt tiền ERUCO® Coffee & Tea nhìn từ đường Nguyễn Oanh' },
  { src: '36.jpg', category: 'space', label: 'Không Gian', caption: 'Khu vực sân vườn rợp bóng cây xanh và đèn lồng tre mộc mạc' },
  { src: '39.jpg', category: 'space', label: 'Không Gian', caption: 'Lối đi đầy nắng với chuông gió tre và giàn cây leo xanh mướt' },
  { src: '40.jpg', category: 'space', label: 'Không Gian', caption: 'Không gian ERUCO về đêm khi khép lại một ngày phục vụ' },
  { src: '41.jpg', category: 'space', label: 'Không Gian', caption: 'Góc ngồi cạnh cửa sổ xanh và đèn neon ly cà phê' },
  { src: '48.jpg', category: 'space', label: 'Không Gian', caption: 'Góc trang trí lễ hội ấm áp giữa vườn cây xanh tại ERUCO' },
  { src: '49.jpg', category: 'space', label: 'Không Gian', caption: 'Khách hàng gặp gỡ, trò chuyện và làm việc trong không gian mở' },
  { src: '50.jpg', category: 'space', label: 'Không Gian', caption: 'Mái cói uốn lượn nghệ thuật dưới ánh đèn vàng buổi chiều' },
  { src: '51.jpg', category: 'space', label: 'Không Gian', caption: 'Bảng hiệu ERUCO® Coffee & Tea phát sáng nổi bật vào ban đêm' },
  { src: '52.jpg', category: 'space', label: 'Không Gian', caption: 'Quầy Order HERE cùng loa Marshall và lối thông sang phòng đồ da' },

  // Đội Ngũ & Cộng Đồng (12)
  { src: '1.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Tập thể và những người bạn thân thiết trước cổng ERUCO® Coffee & Tea' },
  { src: '2.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Buổi họp mặt ấm cúng trong phòng tranh tường Nhà thờ Đức Bà Sài Gòn' },
  { src: '3.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Khoảnh khắc kết nối & sẻ chia đầy năng lượng tích cực tại ERUCO' },
  { src: '13.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Hai bạn nhân viên ERUCO tươi cười phục vụ trà đá mát lành' },
  { src: '17.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Gia đình và bạn bè sum vầy thưởng thức bữa ăn ngon tại sân vườn' },
  { src: '21.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Góc check-in xanh mát được yêu thích tại ERUCO' },
  { src: '23.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Nhóm khách hàng & đối tác lưu lại kỷ niệm dưới bảng hiệu ERUCO' },
  { src: '24.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Đội ngũ nhân viên đồng phục polo đen chữ E thanh lịch' },
  { src: '25.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Nụ cười hiếu khách luôn sẵn sàng đón tiếp bạn tại ERUCO' },
  { src: '30.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Hai thành viên ERUCO tại cửa vào showroom Đồ Da & Cafe' },
  { src: '47.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Đội ngũ trẻ trung chào đón khách ngay tại bảng gỗ Order HERE' },
  { src: '53.jpg', category: 'community', label: 'Cộng Đồng', caption: 'Tinh thần ERUCO® — "Find your motivation" trong từng tách cà phê & sản phẩm da' }
];
