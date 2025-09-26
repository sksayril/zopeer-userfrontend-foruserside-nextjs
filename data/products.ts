export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  seller: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "ADISA Laptop Backpack 31 Ltrs",
    price: 369,
    originalPrice: 1799,
    discount: 79,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "accessories"
  },
  {
    id: 2,
    name: "realme NARZO 70 Turbo 5G",
    price: 14499,
    originalPrice: 19999,
    discount: 27,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "electronics"
  },
  {
    id: 3,
    name: "ADISA Laptop Backpack 31 Ltrs",
    price: 369,
    originalPrice: 1799,
    discount: 79,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "accessories"
  },
  {
    id: 4,
    name: "Kratos Selfie Stick Tripod Stand",
    price: 289,
    originalPrice: 899,
    discount: 67,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/4048107/pexels-photo-4048107.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "accessories"
  },
  {
    id: 5,
    name: "realme NARZO N65 5G",
    price: 10998,
    originalPrice: 14999,
    discount: 26,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "electronics"
  },
  {
    id: 6,
    name: "Sony WH-1000XM4 Headphones",
    price: 24990,
    originalPrice: 29990,
    discount: 17,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "electronics"
  },
  {
    id: 7,
    name: "Canon EOS R6 Camera",
    price: 189999,
    originalPrice: 219999,
    discount: 14,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "electronics"
  },
  {
    id: 8,
    name: "Apple Watch Series 9",
    price: 41900,
    originalPrice: 45900,
    discount: 9,
    seller: "Amazon",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300",
    category: "electronics"
  }
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.slice(0, 5);
};