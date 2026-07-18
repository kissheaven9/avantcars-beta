/* ДЕМО-ДАННЫЕ (бета): машины и цены — примеры для интерфейса, не реальные предложения.
   Заменить на реально заказанные машины (модель, комплектация, цвет, дата, цены). */

const CARS = [
  {
    id: "range-rover-sport",
    name: { de: "Range Rover Sport P460e", ru: "Range Rover Sport P460e" },
    subtitle: { de: "Santorini Black · Dynamic HSE", ru: "Santorini Black · Dynamic HSE" },
    type: "suv",
    available: "now",
    price: 1890, deposit: 5000,
    power: 460, accel: "5,5 s", fuel: { de: "Plug-in-Hybrid", ru: "Плаг-ин гибрид" },
    palette: ["#17191c", "#2c2f34"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  },
  {
    id: "bmw-x5",
    name: { de: "BMW X5 xDrive40d (neu)", ru: "BMW X5 xDrive40d (новый)" },
    subtitle: { de: "M Sportpaket · Carbon Black", ru: "M Sportpaket · Carbon Black" },
    type: "suv",
    available: "2026-10",
    price: 1290, deposit: 4000,
    power: 352, accel: "5,5 s", fuel: { de: "Diesel Mild-Hybrid", ru: "Дизель мягкий гибрид" },
    palette: ["#1b2026", "#39424c"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  },
  {
    id: "mercedes-s",
    name: { de: "Mercedes-Benz S 450 4MATIC", ru: "Mercedes-Benz S 450 4MATIC" },
    subtitle: { de: "Lang · Obsidianschwarz", ru: "Длинная база · Obsidianschwarz" },
    type: "limo",
    available: "2026-09",
    price: 1590, deposit: 5000,
    power: 381, accel: "5,1 s", fuel: { de: "Benzin Mild-Hybrid", ru: "Бензин мягкий гибрид" },
    palette: ["#101216", "#23272e"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  },
  {
    id: "porsche-911",
    name: { de: "Porsche 911 Carrera", ru: "Porsche 911 Carrera" },
    subtitle: { de: "GT-Silber · Sport Chrono", ru: "GT-Silber · Sport Chrono" },
    type: "sport",
    available: "now",
    price: 1990, deposit: 6000,
    power: 394, accel: "4,1 s", fuel: { de: "Benzin", ru: "Бензин" },
    palette: ["#5c6167", "#8a9097"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  },
  {
    id: "porsche-taycan",
    name: { de: "Porsche Taycan 4S", ru: "Porsche Taycan 4S" },
    subtitle: { de: "Frozen Blue · Performance Plus", ru: "Frozen Blue · Performance Plus" },
    type: "electro",
    available: "now", deal: true,
    price: 1090, deposit: 4000,
    power: 530, accel: "4,0 s", fuel: { de: "Elektro", ru: "Электро" },
    palette: ["#2c3e50", "#4a6a8a"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  },
  {
    id: "bmw-i7",
    name: { de: "BMW i7 xDrive60", ru: "BMW i7 xDrive60" },
    subtitle: { de: "Saphirschwarz · Executive Lounge", ru: "Saphirschwarz · Executive Lounge" },
    type: "electro",
    available: "now", deal: true,
    price: 1190, deposit: 4000,
    power: 544, accel: "4,7 s", fuel: { de: "Elektro", ru: "Электро" },
    palette: ["#14161a", "#2b3038"],
    breakdown: { delivery: 0, insurance: "included", tires: "included", service: "included" }
  }
];

/* Силуэт авто для плейсхолдера (пока нет реальных фото) */
function carSilhouette(color) {
  return `<svg viewBox="0 0 520 160" xmlns="http://www.w3.org/2000/svg" fill="none">
    <path d="M60 120 C90 70 150 52 220 50 C300 48 350 60 390 82 L470 96 C495 100 500 108 500 118 L498 128 L20 128 L22 116 C24 106 34 102 48 100 Z"
      fill="${color}" opacity="0.92"/>
    <circle cx="140" cy="128" r="26" fill="#0c0d0f"/><circle cx="140" cy="128" r="12" fill="#585d63"/>
    <circle cx="400" cy="128" r="26" fill="#0c0d0f"/><circle cx="400" cy="128" r="12" fill="#585d63"/>
    <path d="M150 84 C180 62 240 56 290 60 L330 78 Z" fill="#ffffff" opacity="0.13"/>
  </svg>`;
}
