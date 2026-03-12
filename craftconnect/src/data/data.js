export const artisans = [
  {
    id: 1,
    name: "Meera Devi",
    location: "Madhubani, Bihar",
    specialty: "Madhubani Painting",
    experience: 28,
    story: "Born into a family of Madhubani artists, Meera learned the ancient art form at age 7 from her grandmother. Her intricate paintings narrate tales from the Ramayana and nature's cycles, using natural pigments she prepares herself.",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=400&fit=crop",
    rating: 4.9,
    reviews: 124,
    tags: ["Madhubani", "Bihar", "Traditional", "Painting"],
    craftStory: "Madhubani art originates from the Mithila region of Bihar and has been practiced for over 2,500 years. Traditionally painted by women on the walls of homes during festivals and ceremonies, it uses natural dyes and depicts scenes from Hindu mythology, nature, and daily life.",
    artworks: [1, 2, 3]
  },
  {
    id: 2,
    name: "Ramesh Kumawat",
    location: "Jaipur, Rajasthan",
    specialty: "Blue Pottery",
    experience: 22,
    story: "A third-generation blue pottery artisan from Jaipur, Ramesh has modernized the ancient craft while keeping its Turko-Persian roots alive. His workshop trains young artisans from rural communities.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&h=400&fit=crop",
    rating: 4.8,
    reviews: 98,
    tags: ["Blue Pottery", "Rajasthan", "Ceramic", "Jaipur"],
    craftStory: "Jaipur Blue Pottery is a distinctive craft form that originated in Persia and was brought to India by Mughal artisans. The unique quartz-based clay and cobalt-blue glaze create the characteristic vivid blue patterns. The craft was revived in the 19th century under Maharaja Ram Singh II.",
    artworks: [4, 5, 6]
  },
  {
    id: 3,
    name: "Fatima Sultan",
    location: "Srinagar, Kashmir",
    specialty: "Pashmina Weaving",
    experience: 35,
    story: "Fatima is one of the few remaining master weavers who still makes traditional Kani shawls using century-old wooden looms. Each shawl takes 6–18 months to complete and carries patterns passed through generations.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=400&fit=crop",
    rating: 5.0,
    reviews: 67,
    tags: ["Pashmina", "Kashmir", "Weaving", "Handloom"],
    craftStory: "Kashmiri Pashmina, often called the 'Soft Gold of High Asia', is woven from the fine undercoat of the Changthangi goat native to the high Himalayan plateaus. The Kani weaving technique, using special wooden spools called kani, dates back to the 15th century during the reign of Sultan Zain-ul-Abidin.",
    artworks: [7, 8, 9]
  },
  {
    id: 4,
    name: "Thangal Raju",
    location: "Manipur, Northeast India",
    specialty: "Bamboo & Cane Craft",
    experience: 18,
    story: "Thangal weaves stories of the Northeast into every basket and furniture piece he creates. He runs a collective of 15 artisans from his village, introducing traditional patterns to contemporary home décor.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=400&fit=crop",
    rating: 4.7,
    reviews: 43,
    tags: ["Bamboo", "Northeast", "Cane", "Sustainable"],
    craftStory: "Northeast India's bamboo and cane crafts are deeply intertwined with the region's culture and ecosystem. The craft serves both functional and ceremonial purposes, with each community having distinct weaving patterns that represent their identity, nature, and mythology. Manipur's Longpi pottery and bamboo weaving are UNESCO-recognized heritage crafts.",
    artworks: [10, 11, 12]
  },
  {
    id: 5,
    name: "Anandi Bai",
    location: "Bastar, Chhattisgarh",
    specialty: "Dhokra Metal Casting",
    experience: 30,
    story: "Anandi practices the 4,000-year-old lost-wax casting technique that her ancestors perfected. Her tribal figurines have been exhibited in Paris and New York, bringing global attention to Bastar's metal craft heritage.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1608501947097-86951ad73fea?w=800&h=400&fit=crop",
    rating: 4.9,
    reviews: 89,
    tags: ["Dhokra", "Metal Cast", "Tribal", "Chhattisgarh"],
    craftStory: "Dhokra is one of the earliest known metal casting methods in the world, dating back to the Indus Valley Civilization. The lost-wax technique creates objects that can never be exactly replicated. Practiced by the Dhokra Damar tribes of Chhattisgarh and Jharkhand, each piece embeds tribal mythology and forest spirits.",
    artworks: [13, 14, 15]
  },
  {
    id: 6,
    name: "Suresh Prajapati",
    location: "Kutch, Gujarat",
    specialty: "Kutchi Embroidery",
    experience: 25,
    story: "Suresh and his family practice the ancient Kutchi embroidery tradition, known for its dazzling mirror work and geometric patterns. His workshop provides livelihood to 30+ women artisans from his community.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
    rating: 4.8,
    reviews: 156,
    tags: ["Embroidery", "Gujarat", "Kutch", "Mirror Work"],
    craftStory: "Kutchi embroidery from the Rann of Kutch in Gujarat is a vibrant tapestry art form with over 1,000 years of history. Distinguished by its use of shisha (mirror) work, colorful silk threads, and geometric patterns, each sub-style like Rabari, Ahir, and Mutwa carries the cultural identity of different nomadic communities.",
    artworks: [16, 17, 18]
  }
];

export const artworks = [
  { id: 1, artisanId: 1, title: "Krishna's Dance", price: 8500, image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&h=600&fit=crop", description: "A vibrant Madhubani painting depicting Lord Krishna's Raas Leela", category: "Painting", region: "Bihar", available: true },
  { id: 2, artisanId: 1, title: "Fish & Lotus", price: 4500, image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop", description: "Traditional fish motif with lotus flowers, symbol of prosperity", category: "Painting", region: "Bihar", available: true },
  { id: 3, artisanId: 1, title: "Wedding Scene", price: 12000, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop", description: "Detailed wedding ceremony scene with 50+ figures", category: "Painting", region: "Bihar", available: false },
  { id: 4, artisanId: 2, title: "Garden Vase Set", price: 3200, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&h=600&fit=crop", description: "Set of 3 hand-painted blue pottery vases with floral motifs", category: "Pottery", region: "Rajasthan", available: true },
  { id: 5, artisanId: 2, title: "Peacock Platter", price: 2800, image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop", description: "Large decorative platter with elaborate peacock design", category: "Pottery", region: "Rajasthan", available: true },
  { id: 6, artisanId: 2, title: "Temple Lamp Set", price: 1800, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop", description: "Set of 4 hand-painted oil lamps, perfect for festive décor", category: "Pottery", region: "Rajasthan", available: true },
  { id: 7, artisanId: 3, title: "Kani Shawl – Autumn", price: 45000, image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&h=600&fit=crop", description: "Handwoven Kani Pashmina shawl in autumn tones, 8 months work", category: "Handloom", region: "Kashmir", available: true },
  { id: 8, artisanId: 3, title: "Pure Pashmina Stole", price: 18000, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=600&fit=crop", description: "Pure Pashmina stole with delicate embroidered border", category: "Handloom", region: "Kashmir", available: true },
  { id: 9, artisanId: 3, title: "Jamawar Shawl", price: 65000, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=600&fit=crop", description: "Antique-style Jamawar pattern Pashmina, 14 months of weaving", category: "Handloom", region: "Kashmir", available: true },
  { id: 10, artisanId: 4, title: "Bamboo Shelf Unit", price: 6500, image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=600&fit=crop", description: "Handwoven bamboo wall shelf with traditional Manipuri patterns", category: "Bamboo Craft", region: "Northeast", available: true },
  { id: 11, artisanId: 4, title: "Cane Fruit Basket Set", price: 2200, image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=600&fit=crop", description: "Set of 3 nesting cane baskets with geometric weave", category: "Bamboo Craft", region: "Northeast", available: true },
  { id: 12, artisanId: 4, title: "Bamboo Lamp Shade", price: 3800, image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=600&h=600&fit=crop", description: "Handcrafted bamboo lamp shade with cut-out pattern work", category: "Bamboo Craft", region: "Northeast", available: true },
  { id: 13, artisanId: 5, title: "Tribal Goddess Figure", price: 9500, image: "https://images.unsplash.com/photo-1608501947097-86951ad73fea?w=600&h=600&fit=crop", description: "Dhokra cast forest goddess, lost-wax technique, unique piece", category: "Metal Craft", region: "Chhattisgarh", available: true },
  { id: 14, artisanId: 5, title: "Elephant Pair", price: 7200, image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&h=600&fit=crop", description: "Matching elephant figurines with tribal motifs, Dhokra brass", category: "Metal Craft", region: "Chhattisgarh", available: true },
  { id: 15, artisanId: 5, title: "Tree of Life Panel", price: 22000, image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&h=600&fit=crop", description: "Large wall panel depicting the Bastar Tree of Life mythology", category: "Metal Craft", region: "Chhattisgarh", available: false },
  { id: 16, artisanId: 6, title: "Rabari Mirror Cushion", price: 3500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop", description: "Kutchi embroidery cushion cover with dense mirror work", category: "Embroidery", region: "Gujarat", available: true },
  { id: 17, artisanId: 6, title: "Wall Hanging – Peacock", price: 8800, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop", description: "Large Kutchi embroidered wall hanging with peacock centerpiece", category: "Embroidery", region: "Gujarat", available: true },
  { id: 18, artisanId: 6, title: "Embroidered Tote Bag", price: 2200, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop", description: "Canvas tote with handworked Kutchi embroidery front panel", category: "Embroidery", region: "Gujarat", available: true },
];

export const categories = [
  { id: "painting", label: "Paintings", icon: "🎨", description: "Folk art, tribal paintings, miniatures" },
  { id: "pottery", label: "Pottery", icon: "🏺", description: "Blue pottery, terracotta, ceramic" },
  { id: "handloom", label: "Handloom", icon: "🧵", description: "Silk, cotton, pashmina weaving" },
  { id: "embroidery", label: "Embroidery", icon: "🪡", description: "Mirror work, zardozi, kantha" },
  { id: "metal", label: "Metal Craft", icon: "⚱️", description: "Dhokra, bell metal, brassware" },
  { id: "bamboo", label: "Bamboo Craft", icon: "🎋", description: "Bamboo, cane, wood work" },
];

export const regions = [
  { id: "rajasthan", label: "Rajasthan", artisans: 2, image: "https://images.unsplash.com/photo-1603792907191-89e55f70099a?w=400&h=300&fit=crop" },
  { id: "kashmir", label: "Kashmir", artisans: 1, image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=400&h=300&fit=crop" },
  { id: "bihar", label: "Bihar", artisans: 1, image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400&h=300&fit=crop" },
  { id: "northeast", label: "Northeast India", artisans: 1, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
  { id: "gujarat", label: "Gujarat", artisans: 1, image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop" },
  { id: "chhattisgarh", label: "Chhattisgarh", artisans: 1, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop" },
];

export const craftOfTheDay = artworks[6]; // Kani Shawl
export const trendingArtworks = [artworks[0], artworks[3], artworks[12], artworks[15], artworks[8], artworks[10]];
export const featuredArtisans = artisans.slice(0, 4);
