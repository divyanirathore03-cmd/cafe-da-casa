import { MenuItem, Order } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Signature Velvet Latte',
    description: 'House blend espresso with steamed silky textured milk, a touch of Madagascan vanilla, and cardamon essence.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
    category: 'Coffee',
    details: 'Oat/Almond milk customization available.',
    isCustomizable: true
  },
  {
    id: 'm2',
    name: 'Classic Cappuccino',
    description: 'Rich freshly pulled espresso shot capped with velvety dense microfoam and lightly dusted with spice dusting.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800',
    category: 'Coffee',
    details: 'Extra foam, cinnamon sprinkle option available'
  },
  {
    id: 'm3',
    name: 'Classic Punjabi Samosa',
    description: 'Two crispy pastry triangles generously stuffed with seasoned potatoes, green peas, and fresh cilantro. Served with tangy tamarind and spicy mint chutneys.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Starters'
  },
  {
    id: 'm4',
    name: 'Gourmet Paneer Tikka',
    description: 'Succulent melt-in-mouth cottage cheese cubes marinated in hung curd, home-spiced masala, and mustard oil, then tandoor-roasted with red onions and bell peppers.',
    price: 240,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Starters'
  },
  {
    id: 'm5',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese squares slow-simmered in an incredibly rich, silk-smooth butter cream tomato-cashew gravy with a sprinkle of roasted kasuri methi.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Mains'
  },
  {
    id: 'm6',
    name: 'Garlic Naan',
    description: 'Fresh warm tandoori naan bread topped with chopped premium garlic cloves, fresh garden coriander leaves, and glazed with pure salted Amul butter.',
    price: 60,
    image: 'https://images.unsplash.com/photo-1601356616077-695728ecf769?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Mains'
  },
  {
    id: 'm7',
    name: 'Jeera Rice',
    description: 'Fluffy and fragrant long-grain raw Basmati rice, cooked to perfection and tempered with cow ghee, warm cumin seeds, and fresh herbs.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Mains'
  },
  {
    id: 'm8',
    name: 'Grand Royal Thali',
    description: 'An ultimate imperial platter featuring Paneer Butter Masala, Classic Samosa, slow-cooked Dal Makhani, Jeera Rice, hot Garlic Naan, Golden Gulab Jamun, salad, and crispy papad.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800',
    category: 'Full Meals'
  },
  {
    id: 'm9',
    name: 'Golden Gulab Jamun',
    description: 'Dual reduced-milk solid spheres delicately fried, infused with saffron and warm cardamoms, and saturated in thick, warm sugar nectar syrup.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    category: 'Desserts'
  },
  {
    id: 'm10',
    name: 'Fresh Lime Soda',
    description: 'A classic Indian thirst quencher: refreshing cold-pressed limes with pristine soda, served sweet, salted, or mixed over crushed ice.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    category: 'Beverages'
  }
];

export const CHEFS_RECOMMENDATIONS: MenuItem[] = [
  {
    id: 'rec1',
    name: 'Grand Royal Thali',
    description: 'Curated royal platter of Paneer Butter Masala, Garlic Naan, Jeera Rice, Gulab Jamun and accomplishments.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800',
    category: 'Full Meals'
  },
  {
    id: 'rec2',
    name: 'Signature Velvet Latte',
    description: 'Indo-Western fusion single latte with Madagascan vanilla and cardamom foam.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
    category: 'Coffee'
  },
  {
    id: 'rec3',
    name: 'Gourmet Paneer Tikka',
    description: 'Perfect chargrilled tandoori paneer skewers with traditional handpulled spices.',
    price: 240,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800',
    category: 'Indian Starters'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'DC-8829',
    tableNumber: 'Table 12',
    items: [
      {
        id: 'c1',
        menuItem: MENU_ITEMS[0], // Signature Velvet Latte
        quantity: 1,
        selectedOptions: { notes: 'Extra Cardamom, Oat Milk' }
      },
      {
        id: 'c2',
        menuItem: MENU_ITEMS[2], // Punjabi Samosa
        quantity: 1,
        selectedOptions: { notes: 'Extra Mint Chutney' }
      },
      {
        id: 'c3',
        menuItem: MENU_ITEMS[5], // Garlic Naan
        quantity: 2,
        selectedOptions: { notes: 'Buttery and Crisp' }
      }
    ],
    subtotal: 420.00,
    tax: 33.60,
    total: 453.60,
    status: 'Preparing',
    timestamp: '10:42 AM',
    timeRaw: new Date(Date.now() - 1000 * 60 * 18),
    paymentMethod: 'UPI / GPay •••• 9412'
  },
  {
    id: 'DC-4201',
    tableNumber: 'Table 04',
    items: [
      {
        id: 'o_t4_1',
        menuItem: MENU_ITEMS[1], // Cappuccino
        quantity: 2
      },
      {
        id: 'o_t4_2',
        menuItem: MENU_ITEMS[2], // Classic Punjabi Samosa
        quantity: 1
      }
    ],
    subtotal: 440.00,
    tax: 35.20,
    total: 475.20,
    status: 'Ready',
    timestamp: '10:15 AM',
    timeRaw: new Date(Date.now() - 1000 * 60 * 45),
    paymentMethod: 'Credit Card •••• 5521'
  },
  {
    id: 'DC-2849',
    tableNumber: 'Table 08',
    items: [
      {
        id: 'o_t8_1',
        menuItem: MENU_ITEMS[4], // Paneer Butter Masala
        quantity: 1
      },
      {
        id: 'o_t8_2',
        menuItem: MENU_ITEMS[6], // Garlic Naan
        quantity: 2
      }
    ],
    subtotal: 400.00,
    tax: 32.00,
    total: 432.00,
    status: 'Received',
    timestamp: '11:08 AM',
    timeRaw: new Date(Date.now() - 1000 * 60 * 2),
    paymentMethod: 'UPI / Apple Pay •••• 9412'
  },
  {
    id: 'DC-1102',
    tableNumber: 'Table 02',
    items: [
      {
        id: 'o_t2_1',
        menuItem: MENU_ITEMS[7], // Grand Royal Thali
        quantity: 1
      }
    ],
    subtotal: 350.00,
    tax: 28.00,
    total: 378.00,
    status: 'Received',
    timestamp: '11:28 AM',
    timeRaw: new Date(Date.now() - 1000 * 60 * 5),
    paymentMethod: 'Debit Card •••• 1205'
  }
];
