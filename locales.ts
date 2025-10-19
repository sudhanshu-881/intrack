type AllTranslations = {
  [key: string]: string | ((...args: any[]) => string);
}

interface LanguageTranslations {
  en: AllTranslations,
  hi: AllTranslations
}

export const translations: LanguageTranslations = {
  en: {
    // Onboarding
    welcome: "Welcome to InvenShop!",
    setup: "Let's set up your digital shop in a few seconds.",
    shopNameLabel: "What is your shop's name?",
    shopNamePlaceholder: "e.g., Rajesh Kirana Store",
    shopTypeLabel: "What type of shop do you own?",
    shopTypePlaceholder: "e.g., Grocery, Cosmetics, Pharmacy",
    languageLabel: "Select Language",
    getStarted: "Get Started",

    // General
    dashboard: "Dashboard",
    inventory: "Inventory",
    addProduct: "Add Product",
    cancel: "Cancel",
    all: "All",

    // App Header
    viewTitle: (view: string) => view.toUpperCase(),

    // Dashboard
    totalProducts: "Total Products",
    lowStockItems: "Low Stock Items",
    expiringSoon: "Expiring Soon",
    topSelling: "Top Selling (Est.)",
    notAvailable: "N/A",
    quickActions: "Quick Actions",
    addNewProduct: "Add New Product",
    bulkImport: "Bulk Import",
    lowStockAlerts: "Low Stock Alerts",

    // Inventory
    fullInventory: "Full Inventory",
    searchPlaceholder: "Search for a product...",

    // Product Table
    product: "Product",
    stock: "Stock",
    price: "Price",
    expiryDate: "Expiry Date",
    status: "Status",
    lowStock: "Low Stock",
    expired: "Expired",
    inStock: "In Stock",
    noProducts: "No products to display.",

    // Modals
    // Add Product
    modalAddTitle: "Add New Product",
    productName: "Product Name",
    category: "Category",
    lowStockAt: "Low Stock At",
    supplier: "Supplier",
    variantsLabel: "Variants (e.g., Size, Color)",
    variantsPlaceholder: "e.g., 1kg, Red, Pack of 4",
    add: "Add",

    // Bulk Import
    modalImportTitle: "Bulk Import Products",
    importInfo: "Paste your product data below. Each line should represent one product, with fields separated by commas.",
    importFormat: "Format:",
    importExample: "Example:",
    importPlaceholder: "Paste your product data here...",
    importError: "Please paste some data to import.",
    importButton: "Import Products",
    
    // AI Assistant
    aiTitle: "Smart Assistant",
    aiDescription: "Get AI-powered recommendations to boost your sales and manage your inventory effectively.",
    aiButton: "Analyze Inventory",
    aiButtonGrowth: "Growth Strategies",
    aiGenerating: "Generating...",
    aiRecommendations: "Your AI Recommendations:",

    // Notifications
    lowStockNotification: (name: string) => `Low stock alert for ${name}. An email notification has been sent.`
  },
  hi: {
    // Onboarding
    welcome: "इनवेनशॉप में आपका स्वागत है!",
    setup: "आइए कुछ ही सेकंड में आपकी डिजिटल दुकान स्थापित करें।",
    shopNameLabel: "आपकी दुकान का नाम क्या है?",
    shopNamePlaceholder: "उदा., Rajesh Kirana Store",
    shopTypeLabel: "आप किस प्रकार की दुकान के मालिक हैं?",
    shopTypePlaceholder: "उदा., किराना, सौंदर्य प्रसाधन, फार्मेसी",
    languageLabel: "भाषा चुनें",
    getStarted: "शुरू करें",

    // General
    dashboard: "डैशबोर्ड",
    inventory: "इन्वेंटरी",
    addProduct: "उत्पाद जोड़ें",
    cancel: "रद्द करें",
    all: "सभी",

    // App Header
    viewTitle: (view: string) => view === 'dashboard' ? 'डैशबोर्ड' : 'इन्वेंटरी',

    // Dashboard
    totalProducts: "कुल उत्पाद",
    lowStockItems: "कम स्टॉक वाले आइटम",
    expiringSoon: "जल्द ही समाप्त हो रहा है",
    topSelling: "टॉप सेलिंग (अनुमानित)",
    notAvailable: "N/A",
    quickActions: "त्वरित कार्रवाइयां",
    addNewProduct: "नया उत्पाद जोड़ें",
    bulkImport: "थोक आयात",
    lowStockAlerts: "कम स्टॉक अलर्ट",

    // Inventory
    fullInventory: "पूरी इन्वेंटरी",
    searchPlaceholder: "किसी उत्पाद के लिए खोजें...",

    // Product Table
    product: "उत्पाद",
    stock: "स्टॉक",
    price: "कीमत",
    expiryDate: "समाप्ति तिथि",
    status: "स्थिति",
    lowStock: "कम स्टॉक",
    expired: "म्याद पूरी",
    inStock: "स्टॉक में",
    noProducts: "प्रदर्शित करने के लिए कोई उत्पाद नहीं।",

    // Modals
    // Add Product
    modalAddTitle: "नया उत्पाद जोड़ें",
    productName: "उत्पाद का नाम",
    category: "श्रेणी",
    lowStockAt: "कम स्टॉक पर",
    supplier: "प्रदायक",
    variantsLabel: "वेरिएंट (जैसे, आकार, रंग)",
    variantsPlaceholder: "उदा., 1 किलो, लाल, 4 का पैक",
    add: "जोड़ें",

    // Bulk Import
    modalImportTitle: "थोक में उत्पाद आयात करें",
    importInfo: "अपना उत्पाद डेटा नीचे पेस्ट करें। प्रत्येक पंक्ति में एक उत्पाद होना चाहिए, जिसमें फ़ील्ड अल्पविराम से अलग हों।",
    importFormat: "प्रारूप:",
    importExample: "उदाहरण:",
    importPlaceholder: "अपना उत्पाद डेटा यहाँ पेस्ट करें...",
    importError: "कृपया आयात करने के लिए कुछ डेटा पेस्ट करें।",
    importButton: "उत्पाद आयात करें",

    // AI Assistant
    aiTitle: "स्मार्ट सहायक",
    aiDescription: "अपनी बिक्री बढ़ाने और अपनी इन्वेंट्री को प्रभावी ढंग से प्रबंधित करने के लिए AI-संचालित सिफारिशें प्राप्त करें।",
    aiButton: "इन्वेंटरी का विश्लेषण करें",
    aiButtonGrowth: "विकास रणनीतियाँ",
    aiGenerating: "उत्पन्न हो रहा है...",
    aiRecommendations: "आपकी AI सिफारिशें:",
    
    // Notifications
    lowStockNotification: (name: string) => `${name} के लिए कम स्टॉक की चेतावनी। एक ईमेल सूचना भेज दी गई है।`
  },
};