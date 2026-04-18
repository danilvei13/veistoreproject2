import smartphoneImg from '../image/smartphone.jpg';
import laptopImg from '../image/laptop.jpg';
import headphonesImg from '../image/headphones.jpg';
import smartwatchImg from '../image/smartwatch.jpg';
import tabletImg from '../image/tablet.jpg';
import consoleImg from '../image/console.jpg';

import s24Img from '../image/s24_smartphone.png';
import pixel8Img from '../image/pixel8_smartphone.png';
import xiaomi14Img from '../image/xiaomi14_smartphone.png';
import macbookImg from '../image/macbook_air.png';
import rogImg from '../image/rog_zephyrus.png';
import thinkpadImg from '../image/thinkpad_laptop.png';
import sonyImg from '../image/sony_headphones.png';
import marshallImg from '../image/marshall_motif.png';
import awatchImg from '../image/apple_watch.png';
import gwatchImg from '../image/galaxy_watch6.png';
import ps5Img from '../image/ps5_console.png';
import xboxImg from '../image/xbox_console.png';
import switchImg from '../image/switch_console.png';
import ipadImg from '../image/ipad_tablet.png';
import tabS9Img from '../image/galaxy_tab_s9.png';

export const defaultProductsList = [
  // Смартфоны
  { id: 1, name: 'IPhone Pro 15', category: 'Смартфоны', description: '6.7" AMOLED 120Гц, Snapdragon 8 Gen 3, 256 ГБ, тройная камера 200 Мп', price: 81990, image: smartphoneImg },
  { id: 7, name: 'Samsung Galaxy S24', category: 'Смартфоны', description: '6.2" Dynamic AMOLED 2X, Exynos 2400, 256 ГБ, AI функции', price: 74990, image: s24Img },
  { id: 8, name: 'Google Pixel 8 Pro', category: 'Смартфоны', description: '6.7" LTPO OLED, Google Tensor G3, 128 ГБ, идеальная камера', price: 89990, image: pixel8Img },
  { id: 9, name: 'Xiaomi 14', category: 'Смартфоны', description: '6.36" OLED 120Гц, Snapdragon 8 Gen 3, 512 ГБ, Leica оптика', price: 69990, image: xiaomi14Img },
  
  // Ноутбуки
  { id: 2, name: 'Notebook Ultra', category: 'Ноутбуки', description: 'Intel Core i9, 32 ГБ RAM, SSD 1 ТБ, RTX 4070, OLED 15.6"', price: 151990, image: laptopImg },
  { id: 10, name: 'MacBook Air M3', category: 'Ноутбуки', description: 'Apple M3, 16 ГБ Unified Memory, SSD 512 ГБ, 13.6" Liquid Retina', price: 129990, image: macbookImg },
  { id: 11, name: 'Asus ROG Zephyrus', category: 'Ноутбуки', description: 'AMD Ryzen 9, 32 ГБ RAM, SSD 2 ТБ, RTX 4080, 16" QHD 240Hz', price: 215990, image: rogImg },
  { id: 12, name: 'Lenovo ThinkPad X1', category: 'Ноутбуки', description: 'Intel Core i7, 16 ГБ RAM, SSD 1 ТБ, 14" WUXGA, Бизнес-класс', price: 145990, image: thinkpadImg },

  // Аудио
  { id: 3, name: 'AirPods Max', category: 'Аудио', description: 'Активное шумоподавление, 40 ч работы, Bluetooth 5.3, Hi-Res Audio', price: 19990, image: headphonesImg },
  { id: 13, name: 'Sony WH-1000XM5', category: 'Аудио', description: 'Лидер шумоподавления, 30 ч автономности, поддержка LDAC', price: 24990, image: sonyImg },
  { id: 14, name: 'Marshall Motif II', category: 'Аудио', description: 'TWS наушники, Bluetooth 5.3, фирменный звук Marshall, ANC', price: 14990, image: marshallImg },

  // Гаджеты (Умные часы и др.)
  { id: 4, name: 'Smart Watch GT5', category: 'Гаджеты', description: 'AMOLED 1.5", ЭКГ, SpO2, GPS, NFC, 14 дней без зарядки', price: 31990, image: smartwatchImg },
  { id: 15, name: 'Apple Watch Series 9', category: 'Гаджеты', description: 'Дисплей Retina 2000 нит, S9 SiP, жест Double Tap, ЭКГ', price: 39990, image: awatchImg },
  { id: 16, name: 'Samsung Galaxy Watch 6', category: 'Гаджеты', description: 'Super AMOLED, измерение давления и ЭКГ, Wear OS', price: 22990, image: gwatchImg },
  
  // Консоли
  { id: 6, name: 'PlayStation 5 Slim', category: 'Гаджеты', description: '4K 120fps, SSD 1 ТБ, Ray Tracing, 1 DualSense', price: 54990, image: ps5Img },
  { id: 17, name: 'Xbox Series X', category: 'Гаджеты', description: '4K гейминг, SSD 1 ТБ, Game Pass, быстрая загрузка', price: 52990, image: xboxImg },
  { id: 18, name: 'Nintendo Switch OLED', category: 'Гаджеты', description: '7" OLED экран, 64 ГБ памяти, гибридная консоль', price: 31990, image: switchImg },

  // Планшеты
  { id: 5, name: 'Pad X12', category: 'Планшеты', description: '12.9" OLED 120 Гц, M3 chip, 256 ГБ, стилус и клавиатура в комплекте', price: 66990, image: tabletImg },
  { id: 19, name: 'iPad Air (M1)', category: 'Планшеты', description: 'Apple M1, 10.9" Liquid Retina, 64 ГБ, поддержка Apple Pencil 2', price: 55990, image: ipadImg },
  { id: 20, name: 'Samsung Galaxy Tab S9', category: 'Планшеты', description: '11" Dynamic AMOLED 2X, Snapdragon 8 Gen 2, S Pen в комплекте', price: 69990, image: tabS9Img },
];
