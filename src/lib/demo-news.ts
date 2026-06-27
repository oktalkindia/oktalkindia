import { resolveCityName } from "@/lib/constants";
import { NewsItem } from "@/lib/types";

function iso(value: string): string {
  return new Date(value).toISOString();
}

export const DEMO_NEWS: NewsItem[] = [
  {
    id: 9015,
    title: "बडनी में जनसभा: सिद्धार्थनगर के विकास कार्यों पर चर्चा",
    title_en: "Public meeting in Badni discusses Siddharthnagar development projects",
    slug: "demo-badni-siddharthnagar-development-meeting",
    content:
      "<p>सिद्धार्थनगर जिले के बडनी क्षेत्र में जनप्रतिनिधियों और स्थानीय नागरिकों की बैठक हुई।</p><p>सड़क, स्वास्थ्य केंद्र और सिंचाई परियोजनाओं की प्रगति की समीक्षा की गई।</p><p>प्रशासन ने कहा कि बडनी सहित पूरे जिले में विकास कार्य तेज किए जाएंगे।</p>",
    content_en:
      "<p>Local leaders and residents met in Badni, Siddharthnagar, to review development progress.</p><p>Discussions covered roads, health centers, and irrigation projects.</p><p>Officials promised faster execution across the district including Badni.</p>",
    short_desc: "बडनी में विकास परियोजनाओं की समीक्षा, जनप्रतिनिधियों ने दी जानकारी।",
    short_desc_en: "Development projects reviewed at a public meeting in Badni.",
    category: "उत्तर प्रदेश",
    city: "सिद्धार्थनगर",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    author: "Local Desk",
    publish_date: iso("2026-03-15T10:30:00+05:30"),
    is_breaking: true,
    is_featured: true,
    views: 1260,
    status: "published",
    created_at: iso("2026-03-15T10:00:00+05:30"),
  },
  {
    id: 9016,
    title: "महाराजगंज में खरीद केंद्रों पर किसान हेल्पडेस्क शुरू",
    title_en: "Farmer helpdesk launched at procurement centers in Maharajganj",
    slug: "demo-maharajganj-farmer-helpdesk",
    content:
      "<p>महाराजगंज जिले में खरीद केंद्रों पर किसान हेल्पडेस्क शुरू किए गए हैं।</p><p>किसानों को टोकन, तौल और भुगतान संबंधी जानकारी एक ही स्थान पर मिलेगी।</p><p>जिला प्रशासन ने कहा कि सिद्धार्थनगर सहित पूर्वी क्षेत्र में भी इसी मॉडल को अपनाया जाएगा।</p>",
    content_en:
      "<p>Maharajganj district has launched farmer helpdesks at procurement centers.</p><p>Farmers can get token, weighing, and payment support at one desk.</p><p>The model may expand to Siddharthnagar and nearby eastern districts.</p>",
    short_desc: "खरीद केंद्रों पर एकल विंडो से किसानों को त्वरित सहायता।",
    short_desc_en: "Single-window support introduced for farmers at procurement centers.",
    category: "बिजनेस",
    city: "महाराजगंज",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80",
    author: "Rural Desk",
    publish_date: iso("2026-03-14T09:15:00+05:30"),
    is_breaking: false,
    is_featured: true,
    views: 640,
    status: "published",
    created_at: iso("2026-03-14T09:00:00+05:30"),
  },
  {
    id: 9017,
    title: "श्रावस्ती में स्वास्थ्य शिविर: मुफ्त जांच और दवा वितरण",
    title_en: "Free health camp organized in Shravasti",
    slug: "demo-shravasti-health-camp",
    content:
      "<p>श्रावस्ती जिले में सामुदायिक स्वास्थ्य शिविर लगाया गया, जहां मुफ्त जांच और दवा वितरण किया गया।</p><p>महिला एवं बाल स्वास्थ्य पर विशेष फोकस रहा।</p><p>स्वास्थ्य विभाग ने बताया कि आसपास के ग्रामीण क्षेत्रों में भी शिविर चलाए जाएंगे।</p>",
    content_en:
      "<p>A community health camp in Shravasti offered free checkups and medicines.</p><p>Special focus was placed on women and child health.</p><p>Health teams will run similar camps in nearby rural blocks.</p>",
    short_desc: "श्रावस्ती में मुफ्त स्वास्थ्य शिविर, हजारों लाभार्थी।",
    short_desc_en: "Free health camp benefits thousands in Shravasti.",
    category: "ताजा खबरें",
    city: "श्रावस्ती",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    author: "Health Desk",
    publish_date: iso("2026-03-13T11:00:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 410,
    status: "published",
    created_at: iso("2026-03-13T10:30:00+05:30"),
  },
  {
    id: 9001,
    title: "लखनऊ में स्मार्ट ट्रैफिक कंट्रोल योजना का ट्रायल शुरू",
    title_en: "Lucknow launches smart traffic control trial",
    slug: "demo-lucknow-smart-traffic-trial",
    content:
      "<p>लखनऊ नगर निगम और ट्रैफिक पुलिस ने मिलकर प्रमुख चौराहों पर स्मार्ट सिग्नल सिस्टम का ट्रायल शुरू किया है।</p><p>प्रशासन का दावा है कि पीक आवर में जाम कम होगा और एम्बुलेंस को प्राथमिकता कॉरिडोर मिलेगा।</p><p>अगले चरण में डेटा के आधार पर सिग्नल टाइमिंग अपडेट की जाएगी।</p>",
    content_en:
      "<p>Lucknow civic authorities have started a smart signal trial at major intersections.</p><p>The plan prioritizes emergency vehicles and aims to reduce congestion during peak hours.</p><p>Signal timing will be optimized further based on live traffic data.</p>",
    short_desc: "मुख्य चौराहों पर स्मार्ट सिग्नल सिस्टम से जाम कम करने की पहल।",
    short_desc_en: "Smart signals rolled out at key junctions to reduce traffic congestion.",
    category: "उत्तर प्रदेश",
    city: "लखनऊ",
    image: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1200&q=80",
    author: "News Desk",
    publish_date: iso("2026-03-11T09:30:00+05:30"),
    is_breaking: true,
    is_featured: true,
    views: 842,
    status: "published",
    created_at: iso("2026-03-11T09:00:00+05:30"),
  },
  {
    id: 9002,
    title: "कानपुर में नदी किनारे सफाई अभियान का तीसरा चरण",
    title_en: "Phase 3 of riverfront cleanup begins in Kanpur",
    slug: "demo-kanpur-riverfront-cleanup-phase-3",
    content:
      "<p>कानपुर में नदी किनारे सफाई अभियान के तीसरे चरण में स्थानीय स्वयंसेवी समूहों को शामिल किया गया है।</p><p>अधिकारियों ने बताया कि कचरा पृथक्करण के लिए नए प्वाइंट बनाए गए हैं।</p><p>अभियान के बाद जल गुणवत्ता रिपोर्ट सार्वजनिक की जाएगी।</p>",
    content_en:
      "<p>Kanpur has launched phase three of its riverfront cleanup drive with local volunteer groups.</p><p>New waste segregation points have been introduced across the stretch.</p><p>Officials will publish a post-cleanup water quality report.</p>",
    short_desc: "स्वयंसेवी समूहों के साथ नदी किनारे सफाई अभियान तेज।",
    short_desc_en: "Riverfront cleanup gains momentum with volunteer participation.",
    category: "ताजा खबरें",
    city: "कानपुर",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    author: "City Reporter",
    publish_date: iso("2026-03-11T08:15:00+05:30"),
    is_breaking: true,
    is_featured: false,
    views: 530,
    status: "published",
    created_at: iso("2026-03-11T08:00:00+05:30"),
  },
  {
    id: 9003,
    title: "मेरठ मंडल में गेहूं खरीद केंद्रों की ऑनलाइन मॉनिटरिंग",
    title_en: "Meerut division starts online monitoring of wheat procurement",
    slug: "demo-meerut-wheat-procurement-monitoring",
    content:
      "<p>मेरठ मंडल में गेहूं खरीद केंद्रों की निगरानी के लिए ऑनलाइन डैशबोर्ड शुरू किया गया है।</p><p>किसानों को एसएमएस के जरिए टोकन स्लॉट और भुगतान स्थिति की जानकारी मिलेगी।</p><p>प्रशासन का कहना है कि इससे भुगतान में देरी कम होगी।</p>",
    content_en:
      "<p>An online dashboard now tracks wheat procurement centers in Meerut division.</p><p>Farmers receive token slots and payment updates over SMS.</p><p>The administration expects faster and more transparent payments.</p>",
    short_desc: "खरीद केंद्रों की रीयल-टाइम ट्रैकिंग से भुगतान प्रक्रिया तेज होगी।",
    short_desc_en: "Real-time tracking introduced to speed up farmer payments.",
    category: "बिजनेस",
    city: "मेरठ",
    image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=1200&q=80",
    author: "Bureau",
    publish_date: iso("2026-03-11T07:30:00+05:30"),
    is_breaking: false,
    is_featured: true,
    views: 311,
    status: "published",
    created_at: iso("2026-03-11T07:00:00+05:30"),
  },
  {
    id: 9004,
    title: "वाराणसी में घाट सुरक्षा के लिए नई रेस्क्यू टीम तैनात",
    title_en: "New rescue teams deployed for ghat safety in Varanasi",
    slug: "demo-varanasi-ghat-rescue-team",
    content:
      "<p>वाराणसी में घाटों पर दुर्घटना रोकथाम के लिए प्रशिक्षित रेस्क्यू टीम तैनात की गई है।</p><p>टीम को मोटरबोट, लाइफ जैकेट और ड्रोन मॉनिटरिंग सहायता दी गई है।</p><p>त्योहारी सीजन में निगरानी और बढ़ाई जाएगी।</p>",
    content_en:
      "<p>Varanasi has deployed trained rescue teams across busy ghats for public safety.</p><p>The teams are equipped with motorboats, life jackets, and drone support.</p><p>Monitoring will intensify further during festive periods.</p>",
    short_desc: "त्योहारी सीजन से पहले घाटों पर सुरक्षा इंतजाम मजबूत।",
    short_desc_en: "Safety measures upgraded at ghats ahead of festival season.",
    category: "देश",
    city: "वाराणसी",
    image: "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1200&q=80",
    author: "Special Correspondent",
    publish_date: iso("2026-03-10T20:10:00+05:30"),
    is_breaking: false,
    is_featured: true,
    views: 689,
    status: "published",
    created_at: iso("2026-03-10T19:30:00+05:30"),
  },
  {
    id: 9005,
    title: "प्रयागराज में परीक्षा सीजन के लिए ट्रैफिक डायवर्जन प्लान जारी",
    title_en: "Prayagraj announces traffic diversion plan for exam season",
    slug: "demo-prayagraj-exam-traffic-diversion",
    content:
      "<p>प्रयागराज प्रशासन ने परीक्षा केंद्रों के आसपास ट्रैफिक डायवर्जन प्लान जारी किया है।</p><p>सुबह और दोपहर के स्लॉट में पुलिसकर्मी अतिरिक्त ड्यूटी पर रहेंगे।</p><p>छात्रों के लिए हेल्पलाइन नंबर भी जारी किया गया है।</p>",
    content_en:
      "<p>Prayagraj has issued a traffic diversion plan around major exam centers.</p><p>Additional police deployment is planned in morning and afternoon slots.</p><p>A dedicated helpline has also been launched for students.</p>",
    short_desc: "परीक्षा केंद्रों के आसपास सुगम यातायात के लिए नई व्यवस्था।",
    short_desc_en: "New diversion routes announced to ensure smooth exam-day traffic.",
    category: "उत्तर प्रदेश",
    city: "प्रयागराज",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    author: "Education Desk",
    publish_date: iso("2026-03-10T18:00:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 275,
    status: "published",
    created_at: iso("2026-03-10T17:30:00+05:30"),
  },
  {
    id: 9006,
    title: "गोरखपुर में जिला अस्पताल में ई-ओपीडी सेवा विस्तारित",
    title_en: "E-OPD service expanded at Gorakhpur district hospital",
    slug: "demo-gorakhpur-eopd-expansion",
    content:
      "<p>गोरखपुर जिला अस्पताल में ई-ओपीडी सेवा का विस्तार किया गया है, जिससे मरीज ऑनलाइन अपॉइंटमेंट ले सकेंगे।</p><p>वरिष्ठ चिकित्सकों की स्लॉट-वार उपलब्धता ऐप पर दिखाई जाएगी।</p><p>अस्पताल प्रशासन का लक्ष्य कतार समय कम करना है।</p>",
    content_en:
      "<p>Gorakhpur district hospital has expanded e-OPD services for online appointments.</p><p>Doctor slot availability will now be visible in-app.</p><p>The administration aims to reduce waiting times for patients.</p>",
    short_desc: "ऑनलाइन अपॉइंटमेंट से मरीजों की लंबी कतार में कमी का लक्ष्य।",
    short_desc_en: "Expanded e-OPD expected to reduce long patient queues.",
    category: "ताजा खबरें",
    city: "गोरखपुर",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    author: "Health Desk",
    publish_date: iso("2026-03-10T16:20:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 198,
    status: "published",
    created_at: iso("2026-03-10T16:00:00+05:30"),
  },
  {
    id: 9007,
    title: "आगरा में पर्यटन सीजन से पहले स्मारक क्षेत्र में सफाई ड्राइव",
    title_en: "Monument zone cleanup drive launched in Agra",
    slug: "demo-agra-monument-cleanup-drive",
    content:
      "<p>आगरा में पर्यटन सीजन से पहले स्मारक क्षेत्र में विशेष सफाई अभियान चलाया गया।</p><p>नगर निगम ने सार्वजनिक सुविधाओं की त्वरित मरम्मत भी शुरू की है।</p><p>स्थानीय व्यापारियों ने इस पहल का समर्थन किया है।</p>",
    content_en:
      "<p>Agra has started a cleanup drive around major monument zones ahead of tourist season.</p><p>Quick repairs of public amenities are also underway.</p><p>Local traders have welcomed the move.</p>",
    short_desc: "पर्यटन सीजन से पहले सफाई और सुविधाओं की मरम्मत तेज।",
    short_desc_en: "Cleanup and infrastructure repairs accelerated before tourist rush.",
    category: "मनोरंजन",
    city: "आगरा",
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
    author: "Travel Desk",
    publish_date: iso("2026-03-10T14:50:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 404,
    status: "published",
    created_at: iso("2026-03-10T14:20:00+05:30"),
  },
  {
    id: 9008,
    title: "अलीगढ़ में युवा क्रिकेट लीग के लिए ट्रायल डेट घोषित",
    title_en: "Youth cricket league trial dates announced in Aligarh",
    slug: "demo-aligarh-youth-cricket-league-trials",
    content:
      "<p>अलीगढ़ क्रिकेट एसोसिएशन ने युवा लीग के ट्रायल की तारीखें घोषित कर दी हैं।</p><p>अंडर-16 और अंडर-19 खिलाड़ियों के लिए अलग स्लॉट तय किए गए हैं।</p><p>चयन प्रक्रिया पूरी तरह पारदर्शी रखने का दावा किया गया है।</p>",
    content_en:
      "<p>The Aligarh cricket association has announced trial dates for its youth league.</p><p>Separate slots have been planned for U-16 and U-19 categories.</p><p>Officials say the selection process will be fully transparent.</p>",
    short_desc: "अंडर-16 और अंडर-19 खिलाड़ियों के लिए ट्रायल शेड्यूल जारी।",
    short_desc_en: "Trial schedule out for U-16 and U-19 youth players.",
    category: "खेल",
    city: "अलीगढ़",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
    author: "Sports Desk",
    publish_date: iso("2026-03-10T13:00:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 617,
    status: "published",
    created_at: iso("2026-03-10T12:30:00+05:30"),
  },
  {
    id: 9009,
    title: "नई दिल्ली में ऊर्जा नीति पर राज्यों की समन्वय बैठक",
    title_en: "State coordination meeting on energy policy held in New Delhi",
    slug: "demo-national-energy-policy-coordination",
    content:
      "<p>ऊर्जा नीति के मसौदे पर चर्चा के लिए राज्यों के प्रतिनिधियों की बैठक नई दिल्ली में हुई।</p><p>बैठक में वितरण सुधार और नवीकरणीय ऊर्जा लक्ष्यों पर जोर रहा।</p><p>अगली समीक्षा बैठक अप्रैल में प्रस्तावित है।</p>",
    content_en:
      "<p>State representatives met in New Delhi to discuss the draft energy policy.</p><p>Power distribution reforms and renewable targets were key topics.</p><p>The next review meeting is proposed for April.</p>",
    short_desc: "राज्यों के साथ ऊर्जा सुधार एजेंडा पर केंद्र की बैठक।",
    short_desc_en: "Centre and states discussed the next phase of energy reforms.",
    category: "देश",
    city: "लखनऊ",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    author: "National Desk",
    publish_date: iso("2026-03-09T21:30:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 227,
    status: "published",
    created_at: iso("2026-03-09T21:00:00+05:30"),
  },
  {
    id: 9010,
    title: "एशिया कप तैयारी: भारतीय टीम का फिटनेस कैंप अगले सप्ताह",
    title_en: "India fitness camp ahead of Asia Cup starts next week",
    slug: "demo-india-asia-cup-fitness-camp",
    content:
      "<p>क्रिकेट बोर्ड ने बताया कि एशिया कप की तैयारी के लिए फिटनेस कैंप अगले सप्ताह से शुरू होगा।</p><p>कैंप में फील्डिंग और डेथ ओवर रणनीति पर अलग सत्र होंगे।</p><p>प्रारंभिक टीम सूची जल्द जारी की जा सकती है।</p>",
    content_en:
      "<p>The cricket board confirmed a fitness camp next week ahead of the Asia Cup.</p><p>Dedicated sessions are planned for fielding and death-over plans.</p><p>An initial squad list may be announced soon.</p>",
    short_desc: "एशिया कप से पहले फिटनेस और रणनीति पर फोकस।",
    short_desc_en: "Fitness and tactical sessions planned ahead of Asia Cup.",
    category: "खेल",
    city: "कानपुर",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
    author: "Sports Desk",
    publish_date: iso("2026-03-09T18:00:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 940,
    status: "published",
    created_at: iso("2026-03-09T17:30:00+05:30"),
  },
  {
    id: 9011,
    title: "ग्लोबल मार्केट संकेत: आईटी शेयरों में स्थिरता के संकेत",
    title_en: "Global cues indicate stability in IT stocks",
    slug: "demo-global-market-it-stability",
    content:
      "<p>वैश्विक बाजार संकेतों के बीच आईटी शेयरों में स्थिरता के संकेत दिखे हैं।</p><p>विश्लेषकों के अनुसार नतीजों के मौसम में चुनिंदा कंपनियां बेहतर प्रदर्शन कर सकती हैं।</p><p>निवेशकों को चरणबद्ध रणनीति अपनाने की सलाह दी गई है।</p>",
    content_en:
      "<p>IT stocks showed signs of stability amid mixed global market cues.</p><p>Analysts expect selective companies to perform better this earnings season.</p><p>Investors are advised to follow a staggered strategy.</p>",
    short_desc: "नतीजों के मौसम में चुनिंदा आईटी शेयरों पर नजर।",
    short_desc_en: "Selective IT names may outperform in the earnings season.",
    category: "बिजनेस",
    city: "लखनऊ",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    author: "Business Desk",
    publish_date: iso("2026-03-09T15:40:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 352,
    status: "published",
    created_at: iso("2026-03-09T15:20:00+05:30"),
  },
  {
    id: 9012,
    title: "संपादकीय: शहर नियोजन में डेटा आधारित फैसलों की जरूरत",
    title_en: "Editorial: Why data-driven decisions are vital for urban planning",
    slug: "demo-editorial-data-driven-urban-planning",
    content:
      "<p>तेजी से बढ़ते शहरों में योजनाएं तभी सफल होंगी जब फैसले वास्तविक डेटा पर आधारित हों।</p><p>यातायात, जल निकासी, स्वास्थ्य और शिक्षा ढांचे के लिए अलग-अलग डेटा लेयर जरूरी हैं।</p><p>नागरिक सहभागिता के बिना दीर्घकालिक सुधार संभव नहीं है।</p>",
    content_en:
      "<p>Fast-growing cities need planning decisions grounded in real-world data.</p><p>Transport, drainage, health, and education systems require separate data layers.</p><p>Long-term urban reform is difficult without citizen participation.</p>",
    short_desc: "बेहतर शहरों के लिए पारदर्शी और डेटा-आधारित नीतियां जरूरी।",
    short_desc_en: "Transparent, data-backed policy is key to better cities.",
    category: "संपादकीय",
    city: "लखनऊ",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=80",
    author: "Editorial Board",
    publish_date: iso("2026-03-09T10:15:00+05:30"),
    is_breaking: false,
    is_featured: false,
    views: 141,
    status: "published",
    created_at: iso("2026-03-09T09:50:00+05:30"),
  },
];

function byDateDesc(a: NewsItem, b: NewsItem): number {
  const aTime = a.publish_date ? new Date(a.publish_date).getTime() : 0;
  const bTime = b.publish_date ? new Date(b.publish_date).getTime() : 0;
  return bTime - aTime;
}

interface DemoFilter {
  category?: string;
  city?: string;
  onlyBreaking?: boolean;
  onlyFeatured?: boolean;
  excludeId?: number;
}

function filterDemoNews(filter?: DemoFilter): NewsItem[] {
  return DEMO_NEWS.filter((item) => {
    if (filter?.excludeId && item.id === filter.excludeId) {
      return false;
    }
    if (filter?.onlyBreaking && !item.is_breaking) {
      return false;
    }
    if (filter?.onlyFeatured && !item.is_featured) {
      return false;
    }
    if (filter?.category && item.category !== filter.category) {
      return false;
    }
    if (filter?.city && resolveCityName(item.city) !== resolveCityName(filter.city)) {
      return false;
    }
    return true;
  }).sort(byDateDesc);
}

export function withDemoNews(items: NewsItem[], limit: number, filter?: DemoFilter): NewsItem[] {
  const initial = items
    .filter((item) => !filter?.excludeId || item.id !== filter.excludeId)
    .sort(byDateDesc);

  const seen = new Set(initial.map((item) => item.slug));
  const demoFill = filterDemoNews(filter).filter((item) => !seen.has(item.slug));
  return [...initial, ...demoFill].slice(0, limit);
}

export function getDemoNewsBySlug(slug: string): NewsItem | null {
  return DEMO_NEWS.find((item) => item.slug === slug) || null;
}

export function searchDemoNews(query: string, limit = 50): NewsItem[] {
  const term = query.toLowerCase().trim();
  if (!term) {
    return DEMO_NEWS.slice(0, limit);
  }

  return DEMO_NEWS.filter((item) => {
    const fields = [
      item.title,
      item.title_en || "",
      item.short_desc,
      item.short_desc_en || "",
      item.content,
      item.content_en || "",
      item.category,
      item.city,
      item.author,
    ].join(" ").toLowerCase();

    return fields.includes(term);
  })
    .sort(byDateDesc)
    .slice(0, limit);
}
