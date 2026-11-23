const countries = {
  Egypt: {
    en: "Egypt",
    ar: "مصر",
    cities: {
      Cairo: { en: "Cairo", ar: "القاهرة" },
      Giza: { en: "Giza", ar: "الجيزة" },
      Alexandria: { en: "Alexandria", ar: "الإسكندرية" },
      Dakahlia: { en: "Dakahlia", ar: "الدقهلية" },
      Sharqia: { en: "Sharqia", ar: "الشرقية" },
      Qalyubia: { en: "Qalyubia", ar: "القليوبية" },
      Monufia: { en: "Monufia", ar: "المنوفية" },
      Gharbia: { en: "Gharbia", ar: "الغربية" },
      Beheira: { en: "Beheira", ar: "البحيرة" },
      Fayoum: { en: "Fayoum", ar: "الفيوم" },
      "Beni Suef": { en: "Beni Suef", ar: "بني سويف" },
      Minya: { en: "Minya", ar: "المنيا" },
      Assiut: { en: "Assiut", ar: "أسيوط" },
      Sohag: { en: "Sohag", ar: "سوهاج" },
      Qena: { en: "Qena", ar: "قنا" },
      Luxor: { en: "Luxor", ar: "الأقصر" },
      Aswan: { en: "Aswan", ar: "أسوان" },
      Ismailia: { en: "Ismailia", ar: "الإسماعيلية" },
      Suez: { en: "Suez", ar: "السويس" },
      "Port Said": { en: "Port Said", ar: "بورسعيد" },
      Damietta: { en: "Damietta", ar: "دمياط" },
      "North Sinai": { en: "North Sinai", ar: "شمال سيناء" },
      "South Sinai": { en: "South Sinai", ar: "جنوب سيناء" },
      "Red Sea": { en: "Red Sea", ar: "البحر الأحمر" },
      Matrouh: { en: "Matrouh", ar: "مطروح" },
      "New Valley": { en: "New Valley", ar: "الوادي الجديد" },
      "Kafr El Sheikh": { en: "Kafr El Sheikh", ar: "كفر الشيخ" },
    },
  },

  "Saudi Arabia": {
    en: "Saudi Arabia",
    ar: "السعودية",
    cities: {
      Riyadh: { en: "Riyadh", ar: "الرياض" },
      Jeddah: { en: "Jeddah", ar: "جدة" },
      Mecca: { en: "Mecca", ar: "مكة المكرمة" },
      Medina: { en: "Medina", ar: "المدينة المنورة" },
      Dammam: { en: "Dammam", ar: "الدمام" },
      Khobar: { en: "Khobar", ar: "الخبر" },
    },
  },

  "United Arab Emirates": {
    en: "United Arab Emirates",
    ar: "الإمارات العربية المتحدة",
    cities: {
      Dubai: { en: "Dubai", ar: "دبي" },
      "Abu Dhabi": { en: "Abu Dhabi", ar: "أبو ظبي" },
      Sharjah: { en: "Sharjah", ar: "الشارقة" },
      Ajman: { en: "Ajman", ar: "عجمان" },
      "Ras Al Khaimah": { en: "Ras Al Khaimah", ar: "رأس الخيمة" },
      Fujairah: { en: "Fujairah", ar: "الفجيرة" },
    },
  },

  Qatar: {
    en: "Qatar",
    ar: "قطر",
    cities: {
      Doha: { en: "Doha", ar: "الدوحة" },
      "Al Rayyan": { en: "Al Rayyan", ar: "الريان" },
      "Al Wakrah": { en: "Al Wakrah", ar: "الوكرة" },
    },
  },

  Kuwait: {
    en: "Kuwait",
    ar: "الكويت",
    cities: {
      "Kuwait City": { en: "Kuwait City", ar: "مدينة الكويت" },
      Hawalli: { en: "Hawalli", ar: "حولي" },
      Farwaniya: { en: "Farwaniya", ar: "الفروانية" },
    },
  },

  Oman: {
    en: "Oman",
    ar: "عُمان",
    cities: {
      Muscat: { en: "Muscat", ar: "مسقط" },
      Salalah: { en: "Salalah", ar: "صلالة" },
      Sohar: { en: "Sohar", ar: "صحار" },
    },
  },

  Bahrain: {
    en: "Bahrain",
    ar: "البحرين",
    cities: {
      Manama: { en: "Manama", ar: "المنامة" },
      Muharraq: { en: "Muharraq", ar: "المحرق" },
    },
  },

  Jordan: {
    en: "Jordan",
    ar: "الأردن",
    cities: {
      Amman: { en: "Amman", ar: "عمّان" },
      Irbid: { en: "Irbid", ar: "إربد" },
      Zarqa: { en: "Zarqa", ar: "الزرقاء" },
    },
  },

  Lebanon: {
    en: "Lebanon",
    ar: "لبنان",
    cities: {
      Beirut: { en: "Beirut", ar: "بيروت" },
      Tripoli: { en: "Tripoli", ar: "طرابلس" },
      Sidon: { en: "Sidon", ar: "صيدا" },
    },
  },

  Iraq: {
    en: "Iraq",
    ar: "العراق",
    cities: {
      Baghdad: { en: "Baghdad", ar: "بغداد" },
      Basra: { en: "Basra", ar: "البصرة" },
      Mosul: { en: "Mosul", ar: "الموصل" },
      Erbil: { en: "Erbil", ar: "أربيل" },
    },
  },

  Morocco: {
    en: "Morocco",
    ar: "المغرب",
    cities: {
      Casablanca: { en: "Casablanca", ar: "الدار البيضاء" },
      Rabat: { en: "Rabat", ar: "الرباط" },
      Marrakesh: { en: "Marrakesh", ar: "مراكش" },
    },
  },

  Tunisia: {
    en: "Tunisia",
    ar: "تونس",
    cities: {
      Tunis: { en: "Tunis", ar: "تونس" },
      Sfax: { en: "Sfax", ar: "صفاقس" },
      Sousse: { en: "Sousse", ar: "سوسة" },
    },
  },

  Algeria: {
    en: "Algeria",
    ar: "الجزائر",
    cities: {
      Algiers: { en: "Algiers", ar: "الجزائر العاصمة" },
      Oran: { en: "Oran", ar: "وهران" },
      Constantine: { en: "Constantine", ar: "قسنطينة" },
    },
  },

  Libya: {
    en: "Libya",
    ar: "ليبيا",
    cities: {
      Tripoli: { en: "Tripoli", ar: "طرابلس" },
      Benghazi: { en: "Benghazi", ar: "بنغازي" },
    },
  },

  Sudan: {
    en: "Sudan",
    ar: "السودان",
    cities: {
      Khartoum: { en: "Khartoum", ar: "الخرطوم" },
      "Port Sudan": { en: "Port Sudan", ar: "بورتسودان" },
    },
  },

  "United States": {
    en: "United States",
    ar: "الولايات المتحدة",
    cities: {
      "New York": { en: "New York", ar: "نيويورك" },
      "Los Angeles": { en: "Los Angeles", ar: "لوس أنجلوس" },
      Chicago: { en: "Chicago", ar: "شيكاغو" },
      Houston: { en: "Houston", ar: "هيوستن" },
      Miami: { en: "Miami", ar: "ميامي" },
    },
  },

  Canada: {
    en: "Canada",
    ar: "كندا",
    cities: {
      Toronto: { en: "Toronto", ar: "تورنتو" },
      Montreal: { en: "Montreal", ar: "مونتريال" },
      Vancouver: { en: "Vancouver", ar: "فانكوفر" },
    },
  },

  "United Kingdom": {
    en: "United Kingdom",
    ar: "المملكة المتحدة",
    cities: {
      London: { en: "London", ar: "لندن" },
      Manchester: { en: "Manchester", ar: "مانشستر" },
      Liverpool: { en: "Liverpool", ar: "ليفربول" },
      Birmingham: { en: "Birmingham", ar: "برمنغهام" },
    },
  },

  Germany: {
    en: "Germany",
    ar: "ألمانيا",
    cities: {
      Berlin: { en: "Berlin", ar: "برلين" },
      Munich: { en: "Munich", ar: "ميونخ" },
      Hamburg: { en: "Hamburg", ar: "هامبورغ" },
    },
  },

  France: {
    en: "France",
    ar: "فرنسا",
    cities: {
      Paris: { en: "Paris", ar: "باريس" },
      Lyon: { en: "Lyon", ar: "ليون" },
      Marseille: { en: "Marseille", ar: "مارسيليا" },
    },
  },

  Italy: {
    en: "Italy",
    ar: "إيطاليا",
    cities: {
      Rome: { en: "Rome", ar: "روما" },
      Milan: { en: "Milan", ar: "ميلانو" },
      Naples: { en: "Naples", ar: "نابولي" },
    },
  },

  Spain: {
    en: "Spain",
    ar: "إسبانيا",
    cities: {
      Madrid: { en: "Madrid", ar: "مدريد" },
      Barcelona: { en: "Barcelona", ar: "برشلونة" },
      Valencia: { en: "Valencia", ar: "فالنسيا" },
    },
  },

  Netherlands: {
    en: "Netherlands",
    ar: "هولندا",
    cities: {
      Amsterdam: { en: "Amsterdam", ar: "أمستردام" },
      Rotterdam: { en: "Rotterdam", ar: "روتردام" },
    },
  },

  Turkey: {
    en: "Turkey",
    ar: "تركيا",
    cities: {
      Istanbul: { en: "Istanbul", ar: "إسطنبول" },
      Ankara: { en: "Ankara", ar: "أنقرة" },
      Izmir: { en: "Izmir", ar: "إزمير" },
    },
  },

  India: {
    en: "India",
    ar: "الهند",
    cities: {
      Mumbai: { en: "Mumbai", ar: "مومباي" },
      Delhi: { en: "Delhi", ar: "دلهي" },
      Bangalore: { en: "Bangalore", ar: "بنغالور" },
    },
  },

  Pakistan: {
    en: "Pakistan",
    ar: "باكستان",
    cities: {
      Karachi: { en: "Karachi", ar: "كراتشي" },
      Lahore: { en: "Lahore", ar: "لاهور" },
      Islamabad: { en: "Islamabad", ar: "إسلام آباد" },
    },
  },

  China: {
    en: "China",
    ar: "الصين",
    cities: {
      Beijing: { en: "Beijing", ar: "بكين" },
      Shanghai: { en: "Shanghai", ar: "شنغهاي" },
      Shenzhen: { en: "Shenzhen", ar: "شنتشن" },
    },
  },

  Japan: {
    en: "Japan",
    ar: "اليابان",
    cities: {
      Tokyo: { en: "Tokyo", ar: "طوكيو" },
      Osaka: { en: "Osaka", ar: "أوساكا" },
      Kyoto: { en: "Kyoto", ar: "كيوتو" },
    },
  },

  "South Korea": {
    en: "South Korea",
    ar: "كوريا الجنوبية",
    cities: {
      Seoul: { en: "Seoul", ar: "سيول" },
      Busan: { en: "Busan", ar: "بوسان" },
      Incheon: { en: "Incheon", ar: "إنتشون" },
    },
  },

  Australia: {
    en: "Australia",
    ar: "أستراليا",
    cities: {
      Sydney: { en: "Sydney", ar: "سيدني" },
      Melbourne: { en: "Melbourne", ar: "ملبورن" },
      Brisbane: { en: "Brisbane", ar: "بريزبن" },
    },
  },
};

export default countries;