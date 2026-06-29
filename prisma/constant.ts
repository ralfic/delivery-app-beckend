enum ProductCategory {
  MAINS = 'MAINS',
  SIDES = 'SIDES',
  BEVERAGES = 'BEVERAGES',
  DESSERTS = 'DESSERTS',
  OTHER = 'OTHER',
}

export const mockShops = [
  {
    id: '1',
    name: 'Mc Donny',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'CFK',
    rating: 4.2,
  },
  {
    id: '3',
    name: 'Pizza Palace',
    rating: 4.5,
  },
  {
    id: '4',
    name: 'Sushi Bar',
    rating: 4.9,
  },
  {
    id: '5',
    name: 'Burger King',
    rating: 3.9,
  },
];

export const mockProducts = [
  // --- Shop 1 ---
  {
    id: '12',
    shopId: '1',
    name: 'Large French Fries',
    price: 4.99,
    imageUrl:
      'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=300&fit=crop',
    description: 'Crispy golden fries salted to perfection',
    category: ProductCategory.SIDES,
  },
  {
    id: '13',
    shopId: '1',
    name: '10pc Chicken Nuggets',
    price: 6.99,
    imageUrl:
      'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',
    description: 'Tender, juicy chicken nuggets with your choice of dip',
    category: ProductCategory.SIDES,
  },
  {
    id: '14',
    shopId: '1',
    name: 'Strawberry Milkshake',
    price: 5.49,
    imageUrl:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
    description: 'Thick and creamy strawberry shake',
    category: ProductCategory.BEVERAGES,
  },

  // --- CFK (shopId: '2') ---
  {
    id: '15',
    shopId: '2',
    name: 'Spicy Hot Wings (6pc)',
    price: 8.99,
    imageUrl:
      'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop',
    description: 'Crispy fried wings tossed in our signature hot sauce',
    category: ProductCategory.MAINS,
  },
  {
    id: '16',
    shopId: '2',
    name: 'Mashed Potatoes & Gravy',
    price: 3.99,
    imageUrl:
      'https://images.unsplash.com/photo-1682181514751-246ebecfeaf3?w=400&h=300&fit=crop',
    description: 'Creamy mashed potatoes topped with savory brown gravy',
    category: ProductCategory.SIDES,
  },
  {
    id: '17',
    shopId: '2',
    name: 'Crispy Chicken Wrap',
    price: 7.99,
    imageUrl:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=400&h=300&fit=crop',
    description: 'Fried chicken strips, lettuce, and mayo in a warm tortilla',
    category: ProductCategory.MAINS,
  },

  // --- Pizza Palace (shopId: '3') ---
  {
    id: '18',
    shopId: '3',
    name: 'Meat Lovers Pizza',
    price: 19.99,
    imageUrl:
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop',
    description: 'Packed with pepperoni, sausage, bacon, and ham',
    category: ProductCategory.MAINS,
  },
  {
    id: '19',
    shopId: '3',
    name: 'Hawaiian Pizza',
    price: 15.99,
    imageUrl:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    description: 'Controversial but delicious: ham and fresh pineapple',
    category: ProductCategory.MAINS,
  },
  {
    id: '20',
    shopId: '3',
    name: 'Garlic Breadsticks',
    price: 5.99,
    imageUrl:
      'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop',
    description: 'Warm, fluffy breadsticks brushed with garlic butter',
    category: ProductCategory.SIDES,
  },

  // --- Sushi Bar (shopId: '4') ---
  {
    id: '21',
    shopId: '4',
    name: 'Spicy Tuna Roll',
    price: 13.99,
    imageUrl:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop',
    description: 'Fresh tuna mixed with spicy mayo, wrapped in rice',
    category: ProductCategory.MAINS,
  },
  {
    id: '22',
    shopId: '4',
    name: 'Dragon Roll',
    price: 16.99,
    imageUrl:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    description: 'Eel and cucumber topped with thinly sliced avocado',
    category: ProductCategory.MAINS,
  },
  {
    id: '23',
    shopId: '4',
    name: 'Steamed Edamame',
    price: 4.99,
    imageUrl:
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&h=300&fit=crop',
    description: 'Lightly salted steamed soybeans',
    category: ProductCategory.SIDES,
  },

  // --- Burger King (shopId: '5') ---
  {
    id: '24',
    shopId: '5',
    name: 'Crispy Onion Rings',
    price: 4.49,
    imageUrl:
      'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop',
    description: 'Thick-cut, battered and fried onion rings',
    category: ProductCategory.SIDES,
  },
  {
    id: '25',
    shopId: '5',
    name: 'Veggie Whopper',
    price: 9.99,
    imageUrl:
      'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',
    description: 'Plant-based patty with fresh lettuce, tomatoes, and pickles',
    category: ProductCategory.MAINS,
  },
  {
    id: '26',
    shopId: '5',
    name: 'Caramel Sundae',
    price: 3.99,
    imageUrl:
      'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=400&h=300&fit=crop',
    description: 'Vanilla soft serve topped with rich caramel syrup',
    category: ProductCategory.DESSERTS,
  },
];

export const mockCoupons = [
  {
    id: '1',
    name: 'Summer Sale',
    code: 'SUMMER20',
    discount: 20,
    description: 'Get 20% off on all orders above $25',
    color: 'from-orange-400 to-pink-500',
  },
  {
    id: '2',
    name: 'First Order',
    code: 'WELCOME10',
    discount: 10,
    description: 'Get $10 off on your first order',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: '3',
    name: 'Free Delivery',
    code: 'FREEDEL',
    discount: 100,
    description: 'Free delivery on orders above $15',
    color: 'from-green-400 to-emerald-500',
  },
  {
    id: '4',
    name: 'Weekend Special',
    code: 'WEEKEND15',
    discount: 15,
    description: 'Valid on weekends only',
    color: 'from-purple-400 to-pink-500',
  },
  {
    id: '5',
    name: 'Loyalty Reward',
    code: 'LOYAL30',
    discount: 30,
    description: 'Exclusive for loyal customers',
    color: 'from-red-400 to-rose-500',
  },
];
