export const ROOMS = [
  { id: 'r1', name: 'Sunrise Hotel - Standard', city: 'Đà Nẵng', type: 'Standard', price: 600000, rating: 4.2, reviews: 128,
    desc: 'Phòng tiêu chuẩn 25m², giường đôi, ban công nhìn phố, gần biển Mỹ Khê.' },
  { id: 'r2', name: 'Ocean View - Deluxe', city: 'Đà Nẵng', type: 'Deluxe', price: 1200000, rating: 4.6, reviews: 214,
    desc: 'Phòng Deluxe 35m² hướng biển, bồn tắm riêng, bao gồm bữa sáng.' },
  { id: 'r3', name: 'Skyline Suite', city: 'Hồ Chí Minh', type: 'Suite', price: 2500000, rating: 4.8, reviews: 96,
    desc: 'Suite 60m² tầng cao, phòng khách riêng, hồ bơi vô cực và lounge.' },
  { id: 'r4', name: 'Saigon Central - Standard', city: 'Hồ Chí Minh', type: 'Standard', price: 700000, rating: 4.0, reviews: 310,
    desc: 'Vị trí trung tâm quận 1, đi bộ đến chợ Bến Thành, phòng sạch sẽ tiện nghi.' },
  { id: 'r5', name: 'Hanoi Old Quarter - Deluxe', city: 'Hà Nội', type: 'Deluxe', price: 1000000, rating: 4.5, reviews: 187,
    desc: 'Phòng Deluxe phong cách Đông Dương tại phố cổ, gần Hồ Hoàn Kiếm.' },
  { id: 'r6', name: 'Lotus Suite', city: 'Hà Nội', type: 'Suite', price: 2200000, rating: 4.7, reviews: 73,
    desc: 'Suite sang trọng 55m², view hồ Tây, spa và nhà hàng trong khách sạn.' },
  { id: 'r7', name: 'Dalat Pine - Standard', city: 'Đà Lạt', type: 'Standard', price: 500000, rating: 4.3, reviews: 152,
    desc: 'Phòng ấm cúng giữa rừng thông, có lò sưởi, gần chợ đêm Đà Lạt.' },
  { id: 'r8', name: 'Dalat Valley - Deluxe', city: 'Đà Lạt', type: 'Deluxe', price: 950000, rating: 4.6, reviews: 119,
    desc: 'Phòng Deluxe nhìn ra thung lũng, ban công rộng, bao gồm bữa sáng.' },
].map((r) => ({ ...r, image: `https://picsum.photos/seed/${r.id}/600/400` }));

export const CITIES = ['Tất cả', ...Array.from(new Set(ROOMS.map((r) => r.city)))];
export const TYPES = ['Tất cả', 'Standard', 'Deluxe', 'Suite'];
export const fmt = (n) => n.toLocaleString('vi-VN') + 'đ';
