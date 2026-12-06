const laptops = [
  { id: 1, name: "Dell XPS 13", brand: "Dell", type: "Ultrabook", image: "laptop1.jpg", description: "An elegant, feather-light ultrabook for work that moves with you.", price: 1299, rating: 4.8, badge: "Bestseller", specs: ["13.4-inch InfinityEdge display", "Intel Core Ultra 7", "16 GB memory", "512 GB SSD"] },
  { id: 2, name: "MacBook Pro 14", brand: "Apple", type: "Creator", image: "laptop2.jpg", description: "A vibrant creative studio in a beautifully portable form.", price: 1999, rating: 4.9, badge: "Editor's pick", specs: ["14-inch Liquid Retina XDR", "Apple M4 chip", "16 GB unified memory", "512 GB SSD"] },
  { id: 3, name: "ThinkPad X1 Carbon", brand: "Lenovo", type: "Business", image: "laptop3.jpg", description: "A business-class classic made for focus, travel and long days.", price: 1649, rating: 4.7, badge: "Work essential", specs: ["14-inch OLED display", "Intel Core Ultra 7", "16 GB memory", "1 TB SSD"] },
  { id: 4, name: "HP Pavilion Plus 14", brand: "HP", type: "Everyday", image: "laptop4.jpg", description: "A versatile everyday companion with a crisp, colorful display.", price: 899, rating: 4.5, badge: "Great value", specs: ["14-inch 2.2K display", "AMD Ryzen 7", "16 GB memory", "512 GB SSD"] },
  { id: 5, name: "MacBook Air 15", brand: "Apple", type: "Ultrabook", image: "laptop2.jpg", description: "Big-screen freedom with all-day battery and a remarkably slim profile.", price: 1499, rating: 4.8, badge: "Light & lovely", specs: ["15.3-inch Liquid Retina", "Apple M3 chip", "16 GB unified memory", "512 GB SSD"] },
  { id: 6, name: "Dell XPS 15", brand: "Dell", type: "Creator", image: "laptop1.jpg", description: "A color-accurate canvas and serious power for creative work.", price: 1899, rating: 4.7, badge: "Creator choice", specs: ["15.6-inch OLED display", "Intel Core Ultra 7", "32 GB memory", "1 TB SSD"] },
  { id: 7, name: "Lenovo Yoga 7i", brand: "Lenovo", type: "Everyday", image: "laptop3.jpg", description: "A flexible 2-in-1 for sketching, streaming and everything between.", price: 1099, rating: 4.6, badge: "Flexible pick", specs: ["14-inch touchscreen", "Intel Core Ultra 5", "16 GB memory", "512 GB SSD"] },
  { id: 8, name: "HP Spectre x360", brand: "HP", type: "Ultrabook", image: "laptop4.jpg", description: "Polished design meets the freedom of a convertible touchscreen.", price: 1399, rating: 4.6, badge: "New arrival", specs: ["14-inch OLED touchscreen", "Intel Core Ultra 7", "16 GB memory", "1 TB SSD"] },
  { id: 9, name: "ASUS Zenbook 14", brand: "ASUS", type: "Ultrabook", image: "laptop1.jpg", description: "A compact OLED laptop with room for big ideas and long journeys.", price: 1199, rating: 4.5, badge: "Travel ready", specs: ["14-inch OLED display", "AMD Ryzen 7", "16 GB memory", "1 TB SSD"] },
  { id: 10, name: "Microsoft Surface Laptop", brand: "Microsoft", type: "Business", image: "laptop3.jpg", description: "A refined, comfortable everyday laptop with a tall touchscreen.", price: 1399, rating: 4.7, badge: "Staff favorite", specs: ["13.8-inch PixelSense Flow", "Snapdragon X Plus", "16 GB memory", "512 GB SSD"] },
  { id: 11, name: "Acer Swift Go 14", brand: "Acer", type: "Everyday", image: "laptop4.jpg", description: "A practical, lightweight laptop that makes work feel effortless.", price: 799, rating: 4.4, badge: "Smart choice", specs: ["14-inch OLED display", "Intel Core Ultra 5", "16 GB memory", "512 GB SSD"] },
  { id: 12, name: "Razer Blade 14", brand: "Razer", type: "Creator", image: "laptop2.jpg", description: "Desktop-grade graphics power in a sleek, travel-friendly chassis.", price: 2299, rating: 4.8, badge: "Power pick", specs: ["14-inch QHD+ 240Hz", "AMD Ryzen 9", "32 GB memory", "1 TB SSD"] },
];

const currencyRates = { USD: 1, EUR: 0.92, GBP: 0.79 };
export const formatPrice = (price, selectedCurrency) => {
  let currency = selectedCurrency;
  if (!currency) { try { currency = JSON.parse(localStorage.getItem("northstar-currency") || "\"USD\""); } catch { currency = "USD"; } }
  currency = currencyRates[currency] ? currency : "USD";
  const locale = currency === "EUR" ? "de-DE" : currency === "GBP" ? "en-GB" : "en-US";
  return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(Math.round(price * currencyRates[currency]));
};
export default laptops;
