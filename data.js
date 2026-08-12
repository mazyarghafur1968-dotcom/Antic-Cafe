const DEFAULT_SETTINGS = {
  name: "Antique Coffee",

  phone: "+964 750 000 0000",

  location: "https://maps.google.com/",

  tagline: {
    ku: "قاوەی ڕەسەن، کاتی خۆش، بیرەوەرییە کۆنەکان",
    ar: "قهوة أصيلة، لحظات جميلة، وذكريات عريقة",
    en: "Authentic coffee, timeless moments"
  }
};

const DEFAULT_ITEMS = [
  {
    id: 1,
    cat: "coffee",
    price: 3500,

    name: {
      ku: "کاپوچینۆ",
      ar: "كابتشينو",
      en: "Cappuccino"
    },

    desc: {
      ku: "ئێسپریسۆی دەوڵەمەند لەگەڵ شیر و فۆمی نەرم",
      ar: "إسبريسو غني مع الحليب ورغوة ناعمة",
      en: "Rich espresso with milk and silky foam"
    },

    ingredients: {
      ku: [
        "ئێسپریسۆ",
        "شیر",
        "فۆمی شیر",
        "شەکر"
      ],
      ar: [
        "إسبريسو",
        "حليب",
        "رغوة الحليب",
        "سكر"
      ],
      en: [
        "Espresso",
        "Milk",
        "Milk foam",
        "Sugar"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1000&q=85"
  },

  {
    id: 2,
    cat: "coffee",
    price: 4000,

    name: {
      ku: "ئایس لاتێ",
      ar: "لاتيه مثلج",
      en: "Iced Latte"
    },

    desc: {
      ku: "ئێسپریسۆی سارد، شیر و سەهۆڵ",
      ar: "إسبريسو بارد مع الحليب والثلج",
      en: "Cold espresso with milk and ice"
    },

    ingredients: {
      ku: [
        "ئێسپریسۆ",
        "شیر",
        "سەهۆڵ"
      ],
      ar: [
        "إسبريسو",
        "حليب",
        "ثلج"
      ],
      en: [
        "Espresso",
        "Milk",
        "Ice"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85"
  },

  {
    id: 3,
    cat: "food",
    price: 7000,

    name: {
      ku: "بەرگەر",
      ar: "برغر كلاسيكي",
      en: "Classic Burger"
    },

    desc: {
      ku: "گۆشت، پەنیر، سەڵات و سۆسی تایبەت",
      ar: "لحم، جبن، سلطة والصوص الخاص",
      en: "Beef, cheese, salad and our signature sauce"
    },

    ingredients: {
      ku: [
        "گۆشتی بەرگەر",
        "پەنیر",
        "سەڵات",
        "سۆسی تایبەت"
      ],
      ar: [
        "لحم بقري",
        "جبن",
        "خس",
        "الصوص الخاص"
      ],
      en: [
        "Beef patty",
        "Cheese",
        "Lettuce",
        "Signature sauce"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85"
  },

  {
    id: 4,
    cat: "food",
    price: 6500,

    name: {
      ku: "ساندویچی مریشک",
      ar: "ساندويتش دجاج",
      en: "Chicken Sandwich"
    },

    desc: {
      ku: "مریشکی کریسپی، پەنیر و سەڵاتی تازە",
      ar: "دجاج مقرمش مع الجبن وسلطة طازجة",
      en: "Crispy chicken, cheese and fresh salad"
    },

    ingredients: {
      ku: [
        "مریشکی کریسپی",
        "پەنیر",
        "سەڵات",
        "نان"
      ],
      ar: [
        "دجاج مقرمش",
        "جبن",
        "سلطة",
        "خبز"
      ],
      en: [
        "Crispy chicken",
        "Cheese",
        "Fresh salad",
        "Bread"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1000&q=85"
  },

  {
    id: 5,
    cat: "drinks",
    price: 3000,

    name: {
      ku: "لیمۆنادە",
      ar: "ليموناضة",
      en: "Fresh Lemonade"
    },

    desc: {
      ku: "لیمۆی تازە، نعناع و سەهۆڵ",
      ar: "ليمون طازج، نعناع وثلج",
      en: "Fresh lemon, mint and ice"
    },

    ingredients: {
      ku: [
        "لیمۆی تازە",
        "نعناع",
        "سەهۆڵ",
        "ئاوی سارد"
      ],
      ar: [
        "ليمون طازج",
        "نعناع",
        "ثلج",
        "ماء بارد"
      ],
      en: [
        "Fresh lemon",
        "Mint",
        "Ice",
        "Cold water"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=85"
  },

  {
    id: 6,
    cat: "desserts",
    price: 4500,

    name: {
      ku: "کێکی چۆکڵێت",
      ar: "كيكة الشوكولاتة",
      en: "Chocolate Cake"
    },

    desc: {
      ku: "کێکی چۆکڵێتی نەرم و دەوڵەمەند",
      ar: "كيكة شوكولاتة غنية وطرية",
      en: "Rich and soft chocolate cake"
    },

    ingredients: {
      ku: [
        "چۆکڵێت",
        "ئارد",
        "هێلکە",
        "شەکر",
        "کرێم"
      ],
      ar: [
        "شوكولاتة",
        "طحين",
        "بيض",
        "سكر",
        "كريمة"
      ],
      en: [
        "Chocolate",
        "Flour",
        "Eggs",
        "Sugar",
        "Cream"
      ]
    },

    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
  },

  {
  id: 7,
  cat: "shisha",
  price: 10000,

  name: {
    ku: "نێرگەلە",
    ar: "شيشة",
    en: "Shisha"
  },

  desc: {
    ku: "نێرگەلەی تایبەت بە تامێکی خۆش",
    ar: "شيشة مميزة بنكهة رائعة",
    en: "Premium shisha with a great flavor"
  },

  ingredients: {
    ku: ["تەمباکۆ", "ئاو", "ملاس"],
    ar: ["تبغ", "ماء", "مولاس"],
    en: ["Tobacco", "Water", "Molasses"]
  },

  image: "https://cdn.pixabay.com/photo/2019/02/16/16/29/shisha-3998867_1280.jpg"
}

];

function loadData(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);

    return value
      ? JSON.parse(value)
      : defaultValue;

  } catch (error) {
    return defaultValue;
  }
}

function saveData(key, value) {
  localStorage.setItem(
    key,
    JSON.stringify(value)
  );
}