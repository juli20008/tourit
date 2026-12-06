// City-level market snapshot for community pages, from TRREB Market Watch.
// Monthly update: change PERIOD and the numbers below (cur = this month,
// prev = last month's median, yoy = same month last year's median).
// Source tables: "ALL TRREB AREAS" pages by home type (Markham / Richmond Hill rows).

export const PERIOD = {
  zh: "2026年11月", en: "November 2026",
  prevZh: "10月", prevEn: "Oct",
  yoyZh: "2025年11月", yoyEn: "Nov 2025",
};

export const HOME_TYPES = [
  ["all", "全部房型", "All types"],
  ["det", "独立屋", "Detached"],
  ["semi", "半独立", "Semi-detached"],
  ["town", "镇屋 / 联排", "Att/Row/Townhouse"],
  ["ctown", "Condo 镇屋", "Condo townhouse"],
  ["apt", "Condo 公寓", "Condo apartment"],
  ["link", "Link", "Link"],
];

// cur: [sales, median, avgSpLp %, avgLdom]
export const MARKET = {
  Markham: {
    all:   { cur: [194, 992000, 97, 34],  prev: 1050000, yoy: 1100000 },
    det:   { cur: [87, 1300000, 97, 29],  prev: 1350000, yoy: 1500000 },
    semi:  { cur: [10, 945000, 102, 17],  prev: 950500,  yoy: 1050000 },
    town:  { cur: [28, 907750, 98, 34],   prev: 987350,  yoy: 1085000 },
    ctown: { cur: [13, 685000, 99, 47],   prev: 705000,  yoy: 777500 },
    apt:   { cur: [44, 555000, 97, 48],   prev: 538000,  yoy: 598000 },
    link:  { cur: [12, 1030000, 100, 16], prev: 1023000, yoy: 1100000 },
  },
  "Richmond Hill": {
    all:   { cur: [128, 1147500, 97, 34], prev: 1150000, yoy: 1100000 },
    det:   { cur: [63, 1500000, 95, 36],  prev: 1469000, yoy: 1480000 },
    semi:  { cur: [6, 925000, 105, 20],   prev: 1407500, yoy: 1020000 },
    town:  { cur: [29, 980000, 100, 28],  prev: 1018494, yoy: 1060000 },
    ctown: { cur: [4, 690000, 96, 29],    prev: 626495,  yoy: 897500 },
    apt:   { cur: [23, 465000, 95, 41],   prev: 499000,  yoy: 540000 },
    link:  { cur: [3, 855000, 108, 15],   prev: 1158000, yoy: 940000 },
  },
};

// Fewer sales than this → median swings a lot; flag it on the page.
export const SMALL_SAMPLE = 10;
