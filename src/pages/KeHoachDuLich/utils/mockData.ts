import { Destination } from '../types';

export const initialDestinations: Destination[] = [
  {
    id: 'dest-1',
    name: 'Bãi biển Mỹ Khê',
    imageUrl: 'https://placehold.co/600x400/87CEEB/FFF?text=My+Khe+Beach',
    location: 'Đà Nẵng',
    type: 'beach',
    priceLevel: 2,
    rating: 4.8,
    description: 'Một trong những bãi biển quyến rũ nhất hành tinh với cát trắng mịn và nước trong xanh.',
    visitDuration: 180,
    costs: {
      food: 300000,
      accommodation: 800000,
      transport: 100000,
    },
  },
  {
    id: 'dest-2',
    name: 'Phố cổ Hội An',
    imageUrl: 'https://placehold.co/600x400/FFD700/000?text=Hoi+An',
    location: 'Quảng Nam',
    type: 'city',
    priceLevel: 3,
    rating: 4.9,
    description: 'Khu phố cổ kính với đèn lồng rực rỡ, kiến trúc độc đáo và ẩm thực phong phú.',
    visitDuration: 240,
    costs: {
      food: 500000,
      accommodation: 1200000,
      transport: 150000,
    },
  },
  {
    id: 'dest-3',
    name: 'Đỉnh Fansipan',
    imageUrl: 'https://placehold.co/600x400/2E8B57/FFF?text=Fansipan',
    location: 'Sapa, Lào Cai',
    type: 'mountain',
    priceLevel: 4,
    rating: 4.7,
    description: 'Nóc nhà Đông Dương với cảnh quan hùng vĩ, mây mù bao phủ quanh năm.',
    visitDuration: 300,
    costs: {
      food: 400000,
      accommodation: 1500000,
      transport: 800000,
    },
  }
];