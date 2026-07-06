
const API_BASE = '/api';
const TOKEN_KEY = 'adminToken';

export const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error || 'Login failed' };
    localStorage.setItem(TOKEN_KEY, data.token);
    return { success: true };
  } catch {
    return { success: false, error: 'Network error. Please try again.' };
  }
};

export const logout = () => localStorage.removeItem(TOKEN_KEY);

export const isLoggedIn = (): boolean => !!localStorage.getItem(TOKEN_KEY);

export const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const defaultContent = {
  header: {
    logo: "/futurenet-logo.png",
    logoAlt: "Future Net Logistics Logo",
    logo2: "/1GlobalEnterprises.png",
    logo2Alt: "1 Global Enterprises Logo",
    navLinks: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Global Presence", path: "/global-presence" },
    ],
    ctaLabel: "Contact Us",
    ctaLink: "/contact",
  },
  footer: {
    logo: "/futurenet-logo.png",
    tagline: "Future Net Logistics LLC is an international freight forwarder headquartered in Dubai with branches in Jebel Ali and Abu Dhabi, providing comprehensive logistics solutions worldwide.",
    tariffLabel: "DMA Tariff",
    tariffUrl: "/documents/DMA_Tariff.pdf",
    copyright: "© Future Net Logistics LLC. All Rights Reserved.",
    offices: [
      {
        city: "Dubai Office",
        address: ["Office # 509, Al Nazar Plaza", "Oud Metha, Dubai, U.A.E"],
        phone: "+971 52 4436740",
        mobile: "",
      },
      {
        city: "Jebel Ali Office",
        address: ["Warehouse# Zg06, Near Roundabout 13", "North Zone, Jebel Ali, Dubai, U.A.E"],
        phone: "+971 4 8819787",
        mobile: "+971 50 5075187",
      },
      {
        city: "Abu Dhabi Office",
        address: ["Office 3-1, Unit 101, 1st Floor", "Al Jaber Jewellery Building, Al Khalidiya"],
        phone: "+971 2 8867676",
        mobile: "+971 50 4337214",
      },
    ],
    services: [
      { title: "Ocean Freight", link: "/services/ocean-freight", icon: "Ship" },
      { title: "Air Freight", link: "/services/air-freight", icon: "Plane" },
      { title: "Customs Clearance", link: "/services/customs-clearance", icon: "FileCheck" },
      { title: "Transportation", link: "/services/transportation", icon: "Truck" },
      { title: "Warehousing", link: "/services/warehousing", icon: "Warehouse" },
      { title: "Project Cargo", link: "/services/project-cargo", icon: "Package" },
      { title: "3PL Services", link: "/services/3pl", icon: "Boxes" },
      { title: "Liquid Transportation", link: "/services/liquid-transportation", icon: "Droplets" },
    ],
  },
  countrySelector: {
    buttonLabel: "Switch Country",
    items: [
      { country: "SINGAPORE", company: "OECL", website: "https://www.oecl.sg/home", priority: 1, flag: "/sg.svg", slug: "" },
      { country: "MALAYSIA", company: "OECL", website: "https://www.oecl.sg/malaysia/home", priority: 2, flag: "/my.svg", slug: "malaysia" },
      { country: "INDONESIA", company: "OECL", website: "https://www.oecl.sg/indonesia/home", priority: 3, flag: "/id.svg", slug: "indonesia" },
      { country: "THAILAND", company: "OECL", website: "https://www.oecl.sg/thailand/home", priority: 4, flag: "/th.svg", slug: "thailand" },
      { country: "MYANMAR", company: "GC", website: "https://www.globalconsol.com", priority: 5, flag: "/mm.svg", slug: "myanmar" },
      { country: "CHINA", company: "Haixun", website: "https://www.haixun.co/", priority: 6, flag: "/cn.svg", slug: "china" },
      { country: "AUSTRALIA", company: "GGL", website: "https://www.gglaustralia.com/", priority: 7, flag: "/au.svg", slug: "australia" },
      { country: "INDIA", company: "OECL", website: "https://www.oecl.sg/india/home", priority: 8, flag: "/in.svg", slug: "india" },
      { country: "BANGLADESH", company: "GC", website: "https://www.globalconsol.com/sri-lanka", priority: 9, flag: "/lk.svg", slug: "sri-lanka" },
      { country: "SRI LANKA", company: "GC", website: "https://www.globalconsol.com/bangladesh", priority: 9, flag: "/bd.svg", slug: "bangladesh" },
      { country: "PAKISTAN", company: "GC", website: "https://www.globalconsol.com/pakistan", priority: 10, flag: "/pk.svg", slug: "pakistan" },
      { country: "UAE", company: "FNL", website: "https://https://www.futurenetlogistics.com/", priority: 13, flag: "/ae.svg", slug: "uae" },
      { country: "SAUDI ARABIA", company: "AFNL", website: "https://arabianfuturenet.com/", priority: 12, flag: "/sa.svg", slug: "saudi-arabia" },
      { country: "USA", company: "GGL", website: "https://gglusa.us/", priority: 14, flag: "/us.svg", slug: "usa" },
      { country: "UK", company: "GGL", website: "https://ggl.sg/uk", priority: 15, flag: "/gb.svg", slug: "uk" },
    ],
  },
  home: {
    seo: {
      title: "Future Net Logistics - Global Logistics Solutions",
      description: "Future Net Logistics LLC is an international freight forwarder and logistics provider headquartered in Dubai, UAE with branches in Jebel Ali and Abu Dhabi.",
      keywords: "Future Net Logistics, logistics, freight forwarding, UAE, Dubai, Jebel Ali, Abu Dhabi",
    },
    hero: {
      slides: [
        { image: "/containership.jpg", title: "Ocean Freight", desc: "Reliable global sea transportation solutions" },
        { image: "/liquid.png", title: "Transportation", desc: "Safe and compliant bulk liquid transportation" },
        { image: "/warehousing.png", title: "Warehousing", desc: "Secure storage and distribution facilities" },
        { image: "/customclearance.png", title: "Customs Clearance", desc: "Smooth and compliant border clearance services" },
        { image: "/projectcargo1.png", title: "Project Cargo", desc: "End-to-end handling of oversized shipments" },
      ],
      portalLinks: [
        { icon: "Users", title: "Customer Portal", url: "https://consolmate.com/auth/login/7", external: true },
        { icon: "UserCircle", title: "Partner Portal", url: "https://pp.onlinetracking.co/auth/login/7", external: true },
        { icon: "SearchCode", title: "Tracking", url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:102:::::P0_GROUP_RID:193", external: true },
        { icon: "Ship", title: "Sailing Schedule", url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:104:::::P0_GROUP_RID:193", external: true },
        { icon: "Calendar", title: "Get Quote", url: "/contact", external: false },
      ],
    },
    aboutUs: {
      title: "About Us",
      description1: "Future Net Logistics LLC is an international freight forwarder and logistics provider with headquarter in Dubai & branch offices in Jebel Ali & Abu Dhabi (UAE). We offer premium logistics services to businesses worldwide, and a wide range of international and domestic transportation and logistics services. Our personal service and expert knowledge of freight forwarding is unrivaled.",
      description2: "We provide seamless integration of various transportation modes such as sea freight, air freight and road freight, as well as diversified logistics services in warehousing, and material handling. Future Net Logistics is well equipped to handle worldwide door-to-door delivery, custom clearance, dangerous or perishable goods, break bulk/project cargos, etc.",
      image: "/about2.png",
      imageAlt: "About Future Net Logistics LLC",
      ctaLabel: "Learn More",
      ctaLink: "/about",
    },
    visionMission: {
      visionTitle: "Vision",
      vision: "FUTURE NET, to be the leading global logistics solution provider thru our most advanced systems combined with well experienced logistics professionals.",
      missionTitle: "Mission",
      mission: "FUTURE NET, to be customers first choice for following services: Customised logistics solutions with integrated processes with clients thru our most advanced WMS & distribution module with e-commerce capability. FCL, LCL, Air Freight & Freight Management, Liquid Transportation solutions Projects & Break Bulk.",
    },
    excellentSolution: {
      title: "Excellent Solution For Your Business",
      description: "We believe in establishing strong partnerships and close working relationships with our customers to produce a comprehensive total supply chain management service. We continuously provide cost-effective transportation and logistics solutions to our broad and varied customer base. Through our customer portal and partner portal, we are able to provide integrated processes with our clients systems which ensures total visibility and transparency.",
      image: "/lovable-uploads/gp.jpg",
      imageAlt: "Global Logistics Solutions",
      badgeYear: "2018",
      badgeText: "UAE Operations Started",
      features: [
        { icon: "Handshake", title: "Strong Partnerships", description: "Close working relationships with customers for comprehensive supply chain management" },
        { icon: "Eye", title: "Total Visibility", description: "Customer and partner portals providing integrated processes and transparency" },
        { icon: "Shield", title: "Cost-Effective", description: "Continuously providing cost-effective transportation and logistics solutions" },
        { icon: "Globe", title: "Global Network", description: "Extensive network of carefully selected business partners worldwide" },
      ],
    },
    memberships: {
      title: "Memberships & Certifications",
      subtitle: "Trusted globally with industry-leading certifications and partnerships",
      certifications: [
        { src: "/certifications/wca.png", alt: "WCA World - Leading the World in Logistics Partnering" },
        { src: "/certifications/fiata.png", alt: "FIATA - International Federation of Freight Forwarders Associations" },
        { src: "/certifications/iso.png", alt: "ISO 9001:2015 Certified" },
        { src: "/certifications/iaf.png", alt: "IAF - Member of Multilateral Recognition Arrangement" },
        { src: "/certifications/sck.png", alt: "SCK Certifications" },
      ],
    },
    services: {
      title: "Our Core Services",
      subtitle: "Comprehensive logistics solutions designed to support global trade with reliability, efficiency, and scale.",
      ctaLabel: "Explore All Services",
      items: [
        { image: "/1.png", title: "Ocean Freight", description: "Complete FCL and LCL services with flexible sailings, transparent pricing, and a reliable global partner network.", icon: "Anchor", link: "/services/ocean-freight" },
        { image: "/2.png", title: "Air Freight", description: "Time-critical air freight solutions with global reach, priority handling, and optimized carrier selection.", icon: "Plane", link: "/services/air-freight" },
        { image: "/3.png", title: "Customs Clearance", description: "End-to-end customs brokerage ensuring smooth clearance, regulatory compliance, and on-time delivery.", icon: "FileCheck", link: "/services/customs-clearance" },
        { image: "/truck12.png", title: "Transportation", description: "Dedicated domestic transportation fleet enabling fast, reliable, and scalable distribution operations.", icon: "Truck", link: "/services/transportation" },
        { image: "/5.png", title: "Warehousing", description: "Secure storage, inventory management, and value-added warehousing solutions for modern supply chains.", icon: "Warehouse", link: "/services/warehousing" },
        { image: "/4.png", title: "Project Cargo", description: "Expert handling of oversized, heavy-lift, and complex cargo for infrastructure and industrial projects.", icon: "Package", link: "/services/project-cargo" },
        { image: "/6.png", title: "3PL Services", description: "End-to-end third-party logistics solutions including warehousing, distribution, and supply chain management.", icon: "Warehouse", link: "/services/3pl" },
        { image: "/lovable-uploads/liquid.jpg", title: "Liquid Transportation", description: "Specialized transportation solutions for liquid cargo including ISO tanks, flexi-bags, and bulk liquid logistics.", icon: "Package", link: "/services/liquid-transportation" },
      ],
    },
    globalPresenceSection: {
      title: "Global Presence",
      subtitle: "Our logistics network spans across continents, enabling seamless global shipping solutions.",
      ctaLabel: "Explore Our Global Network",
    },
    quickEnquiry: {
      title: "Quick Enquiry",
      subtitle: "Have a question? Fill out the form below and we'll get back to you shortly.",
      formEmail: "info@futurenetlogistics.com",
      formSubject: "New Quick Enquiry Submission",
      submitLabel: "Submit Enquiry",
    },
  },
  about: {
    seo: {
      title: "About Us | Future Net Logistics",
      description: "Learn about Future Net Logistics LLC, an international freight forwarder and logistics provider headquartered in Dubai, UAE.",
      keywords: "about Future Net Logistics, freight forwarder Dubai, logistics UAE",
    },
    hero: {
      title: "About",
      titleHighlight: "Us",
      subtitle: "International freight forwarder and logistics provider headquartered in Dubai, UAE",
    },
    paragraphs: [
      "Future Net Logistics LLC is an international freight forwarder and logistics provider with headquarter in Dubai & branch offices in Jebel Ali & Abu Dhabi (UAE). We offer premium logistics services to businesses worldwide, and a wide range of international and domestic transportation and logistics services. Our personal service and expert knowledge of freight forwarding is unrivaled.",
      "We provide seamless integration of various transportation modes such as sea freight, air freight and road freight, as well as diversified logistics services in warehousing, and material handling. Future Net Logistics is well equipped to handle worldwide door-to-door delivery, custom clearance, dangerous or perishable goods, break bulk/project cargos, etc.",
      "Our organizational structure is simple which makes the communication process very effective and much satisfactory for our clients. We also have our Dubai office with our own warehouse facility inside JAFZA. We are providing total logistics solutions to many customers. Our extensive network of carefully selected business partners and the committed workforce have taken us far ahead, combining all the benefits of in-depth local knowledge with truly global expertise.",
      "Future Net Logistics is part of the world's largest network 'World Cargo Alliance (WCA) and is able to handle shipments to and from any part of the world using our own offices & agents worldwide.",
      "Futurenet started UAE operations in 2018. We have direct import LCL consolidation services from all major ports covering CHINA, SOUTH EAST ASIA, EUROPE, USA, and INDIAN subcontinents with the shortest transit days.",
      "With the support of our global partners, Futurenet is successfully delivering the commitment of offering the best possible rates in the market along with excellent services to the customers.",
    ],
    image: "/lovable-uploads/a16f8678-cd09-4b89-9bfe-86efd56cf0f4.jpg",
    imageAlt: "Future Net Logistics LLC",
    visionTitle: "Vision",
    vision: "FUTURE NET, to be the leading global logistics solution provider thru our most advanced systems combined with well experienced logistics professionals.",
    missionTitle: "Mission",
    mission: "FUTURE NET, to be customers first choice for following services: Customised logistics solutions with integrated processes with clients thru our most advanced WMS & distribution module with e-commerce capability. FCL, LCL, Air Freight & Freight Management, Liquid Transportation solutions Projects & Break Bulk.",
  },
  services: {
    seo: {
      title: "Our Services | Future Net Logistics",
      description: "From air and ocean freight to specialized transportation solutions, Future Net Logistics delivers end-to-end logistics excellence.",
      keywords: "logistics services, ocean freight, air freight, customs clearance, warehousing, 3PL, UAE",
    },
    hero: {
      title: "Our Logistics Services",
      subtitle: "From air and ocean freight to specialized transportation solutions, we deliver end-to-end logistics excellence.",
      image: "/lovable-uploads/gp.jpg.tf",
    },
    items: [
      { image: "/1.png", title: "Ocean Freight", description: "Complete FCL and LCL services with flexible sailings, transparent pricing, and a reliable global partner network.", icon: "Anchor", link: "/services/ocean-freight" },
      { image: "/2.png", title: "Air Freight", description: "Time-critical air freight solutions with global reach, priority handling, and optimized carrier selection.", icon: "Plane", link: "/services/air-freight" },
      { image: "/3.png", title: "Customs Clearance", description: "End-to-end customs brokerage ensuring smooth clearance, regulatory compliance, and on-time delivery.", icon: "FileCheck", link: "/services/customs-clearance" },
      { image: "/truck12.png", title: "Transportation", description: "Dedicated domestic transportation fleet enabling fast, reliable, and scalable distribution operations.", icon: "Truck", link: "/services/transportation" },
      { image: "/5.png", title: "Warehousing", description: "Secure storage, inventory management, and value-added warehousing solutions for modern supply chains.", icon: "Warehouse", link: "/services/warehousing" },
      { image: "/4.png", title: "Project Cargo", description: "Expert handling of oversized, heavy-lift, and complex cargo for infrastructure and industrial projects.", icon: "Package", link: "/services/project-cargo" },
      { image: "/6.png", title: "3PL Services", description: "End-to-end third-party logistics solutions including warehousing, distribution, and supply chain management.", icon: "Warehouse", link: "/services/3pl" },
      { image: "/lovable-uploads/liquid.jpg", title: "Liquid Transportation", description: "Specialized transportation solutions for liquid cargo including ISO tanks, flexi-bags, and bulk liquid logistics.", icon: "Package", link: "/services/liquid-transportation" },
    ],
  },
  contact: {
    seo: {
      title: "Contact Us | Future Net Logistics",
      description: "Reach out or visit any of our Future Net Logistics offices in Dubai, Jebel Ali, and Abu Dhabi, UAE.",
      keywords: "contact Future Net Logistics, Dubai office, Jebel Ali office, Abu Dhabi office",
    },
    hero: {
      title: "Contact Us",
      subtitle: "Reach out or visit any of our offices across Saudi Arabia",
    },
    offices: [
      {
        city: "Dubai Office",
        address: "Office # 509, Al Nazar Plaza, Oud Metha, Dubai, U.A.E",
        phone: "+971 4 3433338",
        mobile: "+971 52 4436740",
        email: "info@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1D4N0vC2-Se7EH9iVJi2cp5_EeVqEH40&ehbc=2E312F&noprof=1",
      },
      {
        city: "Jebel Ali Office",
        address: "Warehouse# Zg06, Near Roundabout 13, North Zone, P.B No: 30821, Jebel Ali, Dubai, U.A.E",
        phone: "+971 4 8819787",
        mobile: "+971 50 5075187 / +971 55 3877366",
        email: "info@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1k7Ufg8mYdAYhS3Oue398UVcgRDq2LMI&ehbc=2E312F&noprof=1",
      },
      {
        city: "Abu Dhabi Office",
        address: "PB No: 30500, Office 3-1, Unit 101, 1st Floor, Al Jaber Jewellery Building, Al Khalidiya, Abu Dhabi, U.A.E.",
        phone: "+971 2 8867676",
        mobile: "+971 50 4337214",
        email: "info@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1D0XIvUvTkX_zFe-9J-Rm-4jdUrQXMbM&ehbc=2E312F&noprof=1",
      },
    ],
  },
  careers: {
    seo: {
      title: "Careers | Future Net Logistics",
      description: "Build your career with Future Net Logistics. Explore opportunities to join our global logistics team.",
      keywords: "careers, jobs, logistics careers, Future Net Logistics",
    },
    hero: {
      title: "Join Our Global Team",
      subtitle: "Build your career with one of Singapore's leading logistics companies. We're looking for passionate individuals to join our mission of connecting the world through exceptional logistics solutions.",
      ctaLabel: "View Open Positions",
    },
    whyChoose: {
      title: "Why Choose GGL?",
      subtitle: "At GGL, we believe our people are our greatest asset. We foster an environment where talent thrives and careers flourish.",
    },
    benefits: [
      { icon: "Users", title: "Collaborative Culture", description: "Work with passionate professionals in a supportive environment that values teamwork and innovation." },
      { icon: "TrendingUp", title: "Career Growth", description: "Advance your career with continuous learning opportunities and clear progression paths." },
      { icon: "Heart", title: "Work-Life Balance", description: "Enjoy flexible working arrangements and comprehensive benefits that support your well-being." },
      { icon: "Globe", title: "Global Opportunities", description: "Be part of an international network with opportunities to work across different markets." },
      { icon: "Award", title: "Recognition", description: "Your contributions are valued and recognized through various reward and recognition programs." },
      { icon: "Target", title: "Meaningful Impact", description: "Make a real difference in global trade and logistics, connecting businesses worldwide." },
    ],
    opportunities: {
      title: "Current Opportunities",
      subtitle: "Explore exciting career opportunities across our various departments and locations.",
      message: "Career opportunities coming soon. Stay tuned!",
    },
    cta: {
      title: "Ready to Start Your Journey?",
      subtitle: "Don't see the right position? Send us your resume and we'll keep you in mind for future opportunities.",
      primaryLabel: "Submit Your Resume",
      secondaryLabel: "Contact HR",
    },
  },
  globalPresence: {
    seo: {
      title: "Global Presence | Future Net Logistics",
      description: "Explore Future Net Logistics' global network of offices and partners spanning continents.",
      keywords: "global presence, logistics network, worldwide offices",
    },
    mobileTitle: "Global Presence",
    mapUrl: "https://www.google.com/maps/d/u/0/embed?mid=1d5jZQlEjnKqnsGHvdJWR5wB_-fcQ_Zk&z=10&ll=12.9716,77.5946&hl=en&ehbc=2E312F&output=embed",
    mapTitle: "Interactive Global Presence Map",
    mapTitleShort: "Global Map",
    mapFooter: "Global Presence Map | Data updated quarterly",
    sidebarTitle: "Global Locations",
    countries: [
      {
        code: "in", name: "India", lat: 19.1061, lng: 72.8830,
        cities: [
          { name: "Mumbai", lat: 19.1061, lng: 72.8830, address: "Town Center - 2,Office No.607,6th Floor, Marol,Andheri Kurla Road,Andheri East, Mumbai - 400059.", contacts: ["+91 8879756838, 022-35131688 / 35113475 / 35082586"], email: "info@oecl.sg" },
          { name: "Delhi", lat: 28.5894, lng: 77.0318, address: "Plot No. 15, 1st Floor,Block C, Pocket 8, Sector 17, Dwarka,New Delhi 110075", contacts: ["+91 11 41088871"], email: "info@oecl.sg" },
          { name: "Chennai Warehouse", lat: 13.0231, lng: 79.9632, address: "Survey No.209/6A(Part)209/6B(Part), Mannur & Valarpuram Village, Perambakkam Road, Sriperumbudur Taluk, Kanchipuram District-602105", contacts: ["+91 9994355523"], email: "info@oecl.sg" },
          { name: "Chennai", lat: 13.0068, lng: 80.2048, address: "Roma Building, Door No. 10, 3rd Floor, G.S.T. Road, Alandur, Chennai-600 016", contacts: ["044 4689 4646"], email: "info@oecl.sg" },
          { name: "Kerala", lat: 9.9323, lng: 76.2996, address: "CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013 , Kerala.", contacts: ["+91 484 4019192 / 93"], email: "info@oecl.sg" },
          { name: "Hyderabad", lat: 17.4425, lng: 78.4735, address: "H.No. 1-8-450/1/A-7 Indian Airlines colony ,Opp Police Lines, BegumpetHyderabad-500016,Telangana", contacts: ["040-49559704"], email: "info@oecl.sg" },
          { name: "Bangalore", lat: 13.0185, lng: 77.6419, address: "3C-964 IIIrd Cross Street,HRBR LAYOUT 1st Block,Kalayan Nagar Bannaswadi,Bengaluru - 560043.", contacts: ["+91 9841676259"], email: "info@oecl.sg" },
          { name: "Kolkata", lat: 22.5745, lng: 88.4353, address: "Imagine Techpark, Unit No. 10,19th. Floor, Block DN 6, Sector - VSalt Lake City, Kolkata,West Bengal, India - 700091", contacts: ["+91 33 4814 9162 / 63"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "my", name: "Malaysia", lat: 1.4842, lng: 103.7629,
        cities: [
          { name: "PASIRGUDANG", lat: 1.4842, lng: 103.7629, address: "Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru", contacts: ["+603-3319 2778 / 74 / 75, 79"], email: "info@oecl.sg" },
          { name: "PORTKLANG", lat: 2.9982, lng: 101.3831, address: "MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E", contacts: ["+603 - 3319 2778 / 74 / 75"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "cn", name: "China", lat: 22.54262, lng: 114.11696,
        cities: [
          { name: "China", lat: 22.54262, lng: 114.11696, address: "13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.", contacts: ["+86 75582222447"], email: "helen@haixun.co" },
        ],
      },
      {
        code: "sa", name: "Saudi Arabia", lat: 26.4207, lng: 50.0888,
        cities: [
          { name: "Dammam", lat: 26.4207, lng: 50.0888, address: "Building No.2817, Secondary No9403, King Faisal Road, Al Tubebayshi Dist, Dammam, KSA 32233", contacts: ["+966 13 343 0003"], email: "" },
          { name: "Riyadh", lat: 24.7136, lng: 46.6753, address: "Room No. T18, Rail Business Centre, Bldg No. 3823, Omar Aimukhtar St, Thulaim, Riyadh 11332", contacts: ["+966 11295 0020"], email: "" },
          { name: "Jeddah", lat: 21.4858, lng: 39.1925, address: "Al-Madinah Al-Munawarah Road, Al Sharafeyah, Jeddah 4542 -22234, Kingdom of Saudi Arabia", contacts: ["+966 12 578 0874"], email: "" },
        ],
      },
      {
        code: "sg", name: "Singapore", lat: 1.3521, lng: 103.8198,
        cities: [
          { name: "Singapore", lat: 1.3521, lng: 103.8198, address: "Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447", contacts: ["+ 65 69080838"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "id", name: "Indonesia", lat: -6.2088, lng: 106.8456,
        cities: [
          { name: "Jakarta", lat: -6.2088, lng: 106.8456, address: "408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta", contacts: ["+62 21 529 20292, 522 4887"], email: "logistics.jkt@oecl.sg" },
          { name: "Surabaya", lat: -7.2575, lng: 112.7521, address: "Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271", contacts: ["+62 21 529 20292, 522 4887"], email: "logistics.jkt@oecl.sg" },
        ],
      },
      {
        code: "bd", name: "Bangladesh", lat: 23.8103, lng: 90.4125,
        cities: [
          { name: "Dhaka", lat: 23.8103, lng: 90.4125, address: "ID #9-N (New), 9-M(Old-N), 9th floor, Tower 1, Police Plaza Concord No.2, Road # 144, Gulshan Model Town, Dhaka 1215, Bangladesh", contacts: ["+880 1716 620989"], email: "info@globalconsol.com" },
        ],
      },
      {
        code: "lk", name: "Sri Lanka", lat: 6.9271, lng: 79.8612,
        cities: [
          { name: "Colombo", lat: 6.9271, lng: 79.8612, address: "Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka", contacts: ["+94 114477499", "+94 114477494 / 98"], email: "info.cmb@globalconsol.com" },
        ],
      },
      {
        code: "th", name: "Thailand", lat: 13.72957, lng: 100.53095,
        cities: [
          { name: "Bangkok", lat: 13.72957, lng: 100.53095, address: "109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500 109", contacts: ["+662-634-3240", "+662-634-3942"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "mm", name: "Myanmar", lat: 16.8409, lng: 96.1735,
        cities: [
          { name: "Yangon", lat: 16.8409, lng: 96.1735, address: "No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar", contacts: ["+951 243158", "+951 377985, 243101"], email: "info@globalconsol.com" },
        ],
      },
      {
        code: "pk", name: "Pakistan", lat: 24.8608, lng: 67.0097,
        cities: [
          { name: "Karachi", lat: 24.8608, lng: 67.0097, address: "Suite No. 507 & 508, 5th Floor Fortune Center, Block-6, P.E.C.H.S, Shahrah-e-Faisal, Karachi, Pakistan", contacts: ["+92 21 34542881/ +92 21 34542882/ +92 21 34542883/ +92 21 34542884"], email: "info.pk@ggl.sg" },
          { name: "Lahore", lat: 31.5204, lng: 74.3487, address: "Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan", contacts: ["+92 42-35782306/07/08"], email: "info.pk@globalconsol.com" },
        ],
      },
      {
        code: "us", name: "United States (USA)", lat: 41.8622, lng: -87.7209,
        cities: [
          { name: "Chicago", lat: 41.8622, lng: -87.7209, address: "939 W. North Avenue, Suite 750, Chicago, IL 60642", contacts: ["+1 847 254 7320"], email: "info@gglusa.us" },
          { name: "New York", lat: 37.4545, lng: -122.1818, address: "New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830", contacts: ["+1 732 456 6780"], email: "info@gglusa.us" },
          { name: "Los Angeles", lat: 40.5330, lng: -74.3481, address: "2250 South Central Avenue Compton, CA 90220", contacts: ["+1 310 928 3903"], email: "info@gglusa.us" },
        ],
      },
      {
        code: "gb", name: "United Kingdom (UK)", lat: 51.5074, lng: -0.1278,
        cities: [
          { name: "London", lat: 51.5074, lng: -0.1278, address: "167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom", contacts: ["+44 (0) 203 393 9508"], email: "" },
        ],
      },
      {
        code: "au", name: "Australia", lat: -37.7064, lng: 144.8503,
        cities: [
          { name: "Melbourne", lat: -37.7064, lng: 144.8503, address: "Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043", contacts: ["Mob: +61 432254969", "Tel: +61 388205157"], email: "info@gglaustralia.com" },
        ],
      },
    ],
  },
  airFreight: {
    seo: {
      title: "Air Freight | Future Net Logistics",
      description: "Tailored air freight solutions with global reach, priority handling, and optimized carrier selection.",
      keywords: "air freight, air cargo, freight forwarding, UAE",
    },
    hero: {
      title: "Air Freight Solutions",
      subtitle: "Tailored air freight solutions to meet your unique requirements",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/dee91447-9c78-494b-b9f1-b5bb211850fd.png",
      imageAlt: "Air Freight Service",
    },
    main: {
      title: "Comprehensive Air Freight Services",
      paragraphs: [
        "As one of the leading independent airfreight company, we provide more flexibility, choice worldwide by working in partnership with an extensive range of specialist carriers who provide customized schedules and solutions. Our Directors and Managers are hands-on and work closely with our staff to provide an integrated highly professional service to our clients.",
        "The company through its extensive worldwide network have established a fast and efficient airfreight product which translates into a cost-efficient and fast movement of cargo to and from worldwide markets.",
        "Future Net Logistics LLC can provide customized sea-air & air-sea options to meet customer's deadline/timeliness and achieve cost savings. The company handles the airfreight consolidation on many major routes through its efficient worldwide network.",
      ],
    },
    cta: {
      title: "Ready to Ship with Us?",
      description: "Contact our team today for tailored air freight solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  oceanFreight: {
    seo: {
      title: "Ocean Freight | Future Net Logistics",
      description: "Comprehensive FCL and LCL ocean freight services connecting you globally.",
      keywords: "ocean freight, sea freight, FCL, LCL, UAE",
    },
    hero: {
      title: "Ocean Freight Solutions",
      subtitle: "Connecting you globally with comprehensive ocean freight services",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/017c0382-1cde-4d08-9edf-c97fb93d7812.png",
      imageAlt: "Ocean Freight Service",
    },
    fcl: {
      title: "FCL Services",
      paragraphs: [
        "FCL is the most optimized container shipping way regarding cost, volume and weight of the cargo. We take special care at each step of the process which involves fixing contract pricing with carriers, reserving space, make booking, picking up empty container at the container depot, loading at shipper facility, transporting by truck / rail to the port and vessel loading, monitor vessel schedule till final delivery to consignee. For import bookings we engage our overseas partners in the absence of our own network and monitor each steps and keep our customers / consignees informed at all stages.",
      ],
    },
    lcl: {
      title: "LCL Services",
      paragraphs: [
        "Future Net Logistics LLC operate own consolidation service on many trade routes. With its vast network of consolidators, the company is able to provide competitive price with multiple options of sailing. With regular consolidation boxes to important trade lanes, the company has the advantage of accommodating cargo which requires timely deliveries.",
        "Future Net Logistics LLC Provide complete transparency of all the pricing at the origin, destination and ocean freight charges.",
      ],
    },
    cta: {
      title: "Ready to Ship Your Cargo?",
      description: "Contact our team today for tailored ocean freight solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  customsClearance: {
    seo: {
      title: "Customs Clearance | Future Net Logistics",
      description: "Expert customs clearance solutions for seamless border crossings and trade compliance.",
      keywords: "customs clearance, customs brokerage, trade compliance, UAE",
    },
    hero: {
      title: "Customs Clearance Services",
      subtitle: "Expert solutions for seamless border crossings",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/69e62ea0-d95b-4595-bc19-74a30fa4d4a3.png",
      imageAlt: "Customs Clearance Service",
    },
    main: {
      title: "Seamless Customs Clearance Solutions",
      paragraphs: [
        "As one of the leading custom clearing agents, we ensure that all clearance formalities are done in a smooth and easy manner so that all our customers receive their goods on time. Our customs brokers help ease import and export regulations and all paperwork related to trade compliances and procedures to ensure that your consignments via sea and air leave on time.",
        "It is our well-experienced team that makes us the best and leading customs clearing agents as our professionals carry out a complete study of all the local rules and regulations to help our clients overcome the complex matters of trade compliances. It is our ability in identifying demand and changing challenges in business that makes us the best to help you take care of all your paper works thereby ensuring the smooth flow of your business operations.",
        "With all the required documents in place, our professionals also ensure end-to-end solutions for both Import and Export Customs Clearance.",
      ],
    },
    cta: {
      title: "Need Customs Clearance Services?",
      description: "Contact our customs experts today for seamless border crossings.",
      buttonLabel: "Get a Quote",
    },
  },
  transportation: {
    seo: {
      title: "Transportation | Future Net Logistics",
      description: "Reliable domestic and international transportation services with a dedicated fleet.",
      keywords: "transportation, trucking, distribution, UAE",
    },
    hero: {
      title: "Transportation",
      subtitle: "Reliable domestic and international transportation services",
      ctaLabel: "Get a Quote",
      image: "/trucks.png",
      imageAlt: "Transportation Service",
    },
    main: {
      title: "Comprehensive Transportation Services",
      paragraphs: [
        "Future Net proudly operates a dedicated fleet of vehicles designed to guarantee timely and efficient domestic distribution and delivery services. Our modern and well- maintained fleet, combined with advanced route planning and real-time tracking technologies, ensures that your shipments reach their destinations promptly and securely.",
        "Supported by a robust operational infrastructure, we provide our clients with high productivity, frequent service schedules, and fast, reliable distribution across Singapore and beyond. Whether it's last-mile delivery or bulk transportation, our team of experienced logistics professionals is committed to optimizing every stage of the distribution process.",
        "At Future Net, we understand that dependable transportation is critical to your supply chain's success. That's why we focus on flexibility, scalability, and transparency—offering tailored solutions to meet the unique demands of each client. Our proactive approach to managing shipments minimizes delays and disruptions, helping you maintain smooth operations and satisfy your customers.",
        "From time-sensitive deliveries to complex distribution requirements, Future Net stands as a trusted partner, dedicated to delivering excellence in every aspect of transportation and distribution. Choose Future Net for logistics solutions that combine speed, reliability, and exceptional service to drive your business forward.",
      ],
    },
    cta: {
      title: "Ready to Transport Your Cargo?",
      description: "Contact our team today for reliable transportation solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  warehousing: {
    seo: {
      title: "Warehousing | Future Net Logistics",
      description: "Secure storage, inventory management, and value-added warehousing solutions.",
      keywords: "warehousing, storage, inventory management, distribution, UAE",
    },
    hero: {
      title: "Warehousing Solutions",
      subtitle: "Premier supply chain solutions for efficient storage and distribution",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/f1470500-0713-40b7-85ec-9de41b116f2f.png",
      imageAlt: "Warehousing Service",
    },
    main: {
      title: "Warehousing & Logistics",
      paragraphs: [
        "Future Net Logistics LLC is well equipped to handle the warehousing of various commodities.",
        "Warehouse management is a key part of the supply chain and primarily aims to control the movement and storage of materials within a warehouse and process the associated transactions including shipping, receiving, put away and picking. With visibility in to processes that proceed and follow the supply chain link, your warehouse will become an accelerator and not a road block to drive greater profitability and customer satisfaction.",
        "The objective of WM is to handle the receipts of stock and manage supplies. WM today is part of supply chain management and also demand management. It also covers the container storage, loading and unloading.",
        "An efficient WM gives a cutting edge to retail chain distribution.",
        "The company identifies the customer needs and assist to handle in the best possible manner.",
        "The company has expertise in handling vanning and devanning of consolidation cargo and arranges to distribute/deliver to respective parties from the warehouse which delivers full satisfaction to its customers.",
      ],
    },
    cta: {
      title: "Ready to Optimize Your Storage?",
      description: "Contact our team today for tailored warehousing solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  projectCargo: {
    seo: {
      title: "Project Cargo | Future Net Logistics",
      description: "Expert handling of oversized, heavy-lift, and complex project cargo shipments.",
      keywords: "project cargo, heavy lift, oversized cargo, breakbulk, UAE",
    },
    hero: {
      title: "Project Cargo Services",
      subtitle: "At Future Net, we specialize in managing project cargo—the transportation of large, heavy, high-value, or complex pieces of equipment and materials essential to major infrastructure, engineering, or industrial projects.Our expertise ensures that these shipments receive the customized handling, multimodal transport solutions, and precise coordination needed to meet strict timelines and safety standards.",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/4352121a-5a9c-4997-9683-5b5422daf721.png",
      imageAlt: "Project Cargo Service",
    },
    characteristics: {
      title: "Key Characteristics of Project Cargo",
      items: [
        { icon: "Package", title: "Oversized & Heavy Lift", description: "We handle cargo that exceeds standard shipping dimensions, such as turbines, generators, construction machinery, oil rigs, and windmill components." },
        { icon: "Settings", title: "Customized Handling", description: "Our services include specialized equipment like cranes, flat racks, heavy-duty trailers, and rigging systems to ensure safe and efficient transport." },
        { icon: "Truck", title: "Multimodal Transport", description: "We coordinate multiple modes of transport—sea, air, road, and rail—to move cargo from the origin to often remote or underdeveloped project sites." },
        { icon: "Shield", title: "Regulatory Complexity", description: "Future Net manages permits, route surveys, customs clearance, and coordination with local authorities to navigate the complexities of international logistics." },
      ],
    },
    cta: {
      title: "LET US MOVE YOUR PROJECT FORWARD",
      description: "From the first mile to the final lift, Future Net is your strategic partner in project cargo and international logistics. Our team of project specialists will work closely with you to plan every detail, ensure compliance, and execute a seamless delivery.",
      buttonLabel: "Get a Quote",
    },
  },
  threePL: {
    seo: {
      title: "3PL Services | Future Net Logistics",
      description: "End-to-end third-party logistics solutions including warehousing, distribution, and supply chain management.",
      keywords: "3PL, third-party logistics, order fulfillment, distribution, UAE",
    },
    hero: {
      title: "3PL Services",
      subtitle: "End-to-end third-party logistics solutions for your business",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/87babf2e-79e2-4897-8d89-8208959c366f.png",
      imageAlt: "3PL Services",
    },
    main: {
      title: "Comprehensive 3PL Solutions",
      paragraphs: [
        "Future Net offers complete third-party logistics (3PL) services designed to streamline your supply chain operations. We manage the entire logistics process from warehousing and inventory management to order fulfillment and distribution.",
        "Our 3PL solutions are tailored to meet the unique needs of each client, providing flexibility, scalability, and cost-effectiveness. We leverage advanced technology and industry expertise to optimize your logistics operations.",
        "With our 3PL services, you can focus on your core business while we handle the complexities of logistics, warehousing, and distribution with precision and reliability.",
      ],
    },
    features: [
      { icon: "Warehouse", title: "Warehousing & Storage", description: "Secure storage facilities with advanced inventory management" },
      { icon: "Package", title: "Order Fulfillment", description: "Efficient pick, pack, and ship services for timely delivery" },
      { icon: "Truck", title: "Distribution Management", description: "Optimized distribution networks for cost-effective delivery" },
      { icon: "BarChart3", title: "Inventory Control", description: "Real-time inventory tracking and automated reordering" },
      { icon: "Globe", title: "Global Reach", description: "International logistics support across multiple markets" },
      { icon: "Settings", title: "Returns Management", description: "Streamlined reverse logistics and returns processing" },
      { icon: "Shield", title: "Quality Assurance", description: "Rigorous quality control at every stage of the process" },
      { icon: "Timer", title: "Fast Turnaround", description: "Quick processing times to meet your delivery deadlines" },
    ],
    cta: {
      title: "Ready to Optimize Your Logistics?",
      description: "Contact our team today for tailored 3PL solutions that drive efficiency and growth.",
      buttonLabel: "Get a Quote",
    },
  },
  lclConsolidation: {
    seo: {
      title: "LCL Consolidation | Future Net Logistics",
      description: "Cost-effective LCL consolidation solutions for your smaller shipments across key trade lanes.",
      keywords: "LCL consolidation, groupage, less than container load, UAE",
    },
    hero: {
      title: "LCL Consolidation Services",
      subtitle: "Cost-effective consolidation solutions for your smaller shipments",
      ctaLabel: "Get a Quote",
      image: "/lovable-uploads/lcl.png",
      imageAlt: "LCL Consolidation Service",
    },
    main: {
      title: "Professional LCL Consolidation Services",
      paragraphs: [
        "GGL is a leading LCL consolidator with a strong global footprint, offering reliable groupage services across key trade lanes—including North America, the UK, the Middle East, the Indian Subcontinent, Southeast Asia, and the Far East. Our LCL services are supported by responsive customer service teams and delivered at highly competitive rates, ensuring efficiency and peace of mind for our clients.",
        "Strategically positioned in major transshipment hubs—Singapore, Malaysia, Sri Lanka, and Dubai—GGL offers direct, weekly sailings to major global destinations. These prime locations enhance our ability to provide fast, flexible, and cost-effective consolidation services across continents.",
        "We are excited to announce the launch of GGL's operations in India, starting with our first office in Mumbai. Expansion plans are already underway with upcoming offices in Chennai and key Inland Container Depots (ICDs) such as New Delhi, Pune, and Bangalore. This move marks a major milestone in our growth and strengthens our regional service capabilities.",
      ],
    },
    role: {
      title: "GGL's Role in LCL Consolidation:",
      items: [
        "Collecting smaller shipments from multiple clients",
        "Combining them into a single container at origin",
        "Managing customs clearance and documentation",
        "Ensuring secure and timely deconsolidation and final delivery",
        "Real-time tracking and shipment visibility",
        "Competitive pricing for cost-effective solutions",
      ],
      closing: "With our strategic global hub network and advanced tracking systems, we provide reliable, transparent, and economical LCL solutions tailored to your supply chain needs.",
      tagline: "At GGL, we don't just move freight — we move businesses forward.",
    },
    hubs: {
      title: "Global Hub Network",
      items: ["Singapore", "Malaysia", "Sri Lanka", "Dubai", "Mumbai (India)", "Chennai (India)"],
    },
    cta: {
      title: "Ready to Consolidate Your Shipments?",
      description: "Contact our team today for tailored LCL consolidation solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  liquidTransportation: {
    seo: {
      title: "Liquid Transportation | Future Net Logistics",
      description: "Specialized solutions for the safe and efficient delivery of liquid cargo with ISO tanks and flexitanks.",
      keywords: "liquid transportation, ISO tanks, flexitanks, bulk liquid, UAE",
    },
    hero: {
      title: "Liquid Transportation",
      subtitle: "Specialized solutions for the safe and efficient delivery of liquid cargo",
      ctaLabel: "Get in Touch",
      image: "/lovable-uploads/526674ab-51fe-479c-bfa6-fa5a667a3d27.png",
      imageAlt: "Liquid Transportation Service",
    },
    main: {
      title: "Specialized Expertise in Liquid Transportation",
      paragraphs: [
        "Transporting liquid cargo demands specialized expertise, and we provide comprehensive solutions ensuring the safe and efficient delivery of your valuable cargo. Understanding the unique challenges of liquid transport, whether chemicals, food-grade products, or other bulk items, we utilize a specialized fleet and equipment, including ISO tanks, flexitanks, and specialized tankers, managed by a team trained in strict safety protocols.",
        "We offer end-to-end logistics, encompassing pre-shipment planning, route optimization, regulatory compliance, temperature-controlled transportation for sensitive cargo, secure loading/unloading, and real-time tracking. Our commitment to safety and reliability guarantees your cargo arrives in perfect condition and on time, making us a trusted partner for both domestic and international transportation needs.",
      ],
    },
    features: [
      { icon: "Droplets", title: "Specialized Equipment", description: "ISO tanks, flexitanks, and specialized tankers for all cargo types" },
      { icon: "Truck", title: "End-to-End Logistics", description: "Complete solutions from planning to delivery" },
      { icon: "BarChart", title: "Temperature Control", description: "Maintain optimal conditions for sensitive cargo" },
      { icon: "ShieldCheck", title: "Safety First", description: "Strict protocols and trained personnel handle your cargo" },
    ],
    cta: {
      title: "Ready to Transport Your Liquid Cargo?",
      description: "Contact our specialists today for tailored transportation solutions.",
      buttonLabel: "Get a Quote",
    },
  },
  terms: {
    seo: {
      title: "Terms of Use | Future Net Logistics",
      description: "Read the Terms of Use for the Future Net Logistics website.",
      keywords: "terms of use, legal, website terms",
    },
    title: "Terms of Use Agreement for the Website",
    intro: "Welcome to the GGL (Singapore) Pte Ltd. website (hereinafter referred to as the \"Website\"). Please review these terms of use carefully before engaging with the Website. Your access and utilization of the Website are governed by these terms of use (hereinafter referred to as the \"Terms of Use\"). By accessing or using the Website, you agree to be legally bound by these Terms of Use, representing both yourself and the entity you are authorized to act on behalf of (hereinafter referred to as \"you\" or \"your\"). If you do not accept all the Terms of Use, refrain from accessing or utilizing the Website.",
    sections: [
      {
        title: "User Eligibility",
        paragraphs: ["GGL (Singapore) provides the Website exclusively to entities and individuals who have reached the legal age of majority and have the legal capacity to enter into binding agreements under the applicable law in Singapore. If you do not meet these criteria, you are not authorized to use the Website."],
        list: [],
      },
      {
        title: "Scope of Terms of Use",
        paragraphs: ["These Terms of Use govern your use of the Website and all related applications, software, and services, collectively referred to as \"Services,\" except where a separate agreement applies. Specific terms or agreements, known as \"Service Agreements,\" may apply to certain Services or items provided through the Website. These Service Agreements will either accompany the relevant Services or be accessible via an associated hyperlink."],
        list: [],
      },
      {
        title: "Modifications",
        paragraphs: ["GGL (Singapore) reserves the right to modify these Terms of Use at any time. Your continued use of the Website after any changes signifies your acceptance of such modifications. GGL (Singapore) may alter, supplement, delete, or update any aspect of the Website without notice and may adjust or introduce fees for products and services at its sole discretion. General practices and restrictions regarding other GGL (Singapore) products and services may also be established or modified at any time, based on GGL (Singapore)'s sole discretion."],
        list: [],
      },
      {
        title: "GGL (Singapore) Privacy Notice",
        paragraphs: ["By providing any individual's personal information to GGL (Singapore), you affirm that you have obtained all necessary consents for the processing of such personal information as required by the Services."],
        list: [],
      },
      {
        title: "License and Ownership",
        paragraphs: [
          "All intellectual property rights (\"Intellectual Property\") related to the Website and its contents (the \"Content\") are the exclusive property of GGL (Singapore), its affiliates, or third parties, and are protected by intellectual property laws in Singapore and globally. Various elements of the Website are also protected by trade name, trade secret, unfair competition, and other laws, prohibiting any copying or imitation. All custom graphics, icons, and other items on the Website, referred to as trademarks, service marks, or trade names (\"Marks\"), are the property of GGL (Singapore), its affiliates, or entities granting GGL (Singapore) the right to use these Marks. Unauthorized use or interference with these Marks is strictly prohibited without express written consent from GGL (Singapore). Unless expressly authorized by these Terms of Use, you may not copy, reproduce, modify, lease, loan, sell, create derivative works from, upload, transmit, or distribute GGL (Singapore)'s Intellectual Property without prior written permission from GGL (Singapore) or the appropriate third party.",
          "GGL (Singapore) grants you a limited, personal, non-transferable, non-sublicensable, and revocable license to access and use the Website, Content, and Services (\"GGL (Singapore) Systems\") as presented by GGL (Singapore) and only as expressly permitted. Apart from this limited license, GGL (Singapore) does not transfer any interest in the GGL (Singapore) Systems, information or data available via the GGL (Singapore) Systems (the \"Information\"), Content, Services, Website, or any other GGL (Singapore) property by allowing access to the Website. Except where required by law or as expressly provided herein, none of the Content or Information may be reverse-engineered, modified, reproduced, republished, translated, retransmitted, resold, or redistributed without prior written consent from GGL (Singapore). Unauthorized actions such as making, selling, offering for sale, modifying, reproducing, displaying, publicly performing, importing, distributing, retransmitting, or otherwise using the Content are strictly prohibited unless expressly permitted by GGL (Singapore).",
        ],
        list: [],
      },
      {
        title: "Restrictions on Website Use",
        paragraphs: ["In addition to the limitations outlined in these Terms of Use, you agree to the following:"],
        list: [
          "You must not conceal the origin of information transmitted through the Website.",
          "You shall refrain from placing false or misleading information on the Website.",
          "Usage or access of any service, information, application, or software available via the Website is restricted to methods expressly permitted by GGL (Singapore).",
          "Uploading information to the Website containing viruses, Trojan horses, worms, time bombs, or other computer programming routines intended to damage, interfere with, intercept, or expropriate any system, the Website, or Information, or that infringes on the Intellectual Property rights of others, is strictly prohibited.",
          "Specific sections of the Website are exclusive to GGL (Singapore) customers.",
          "Using or accessing the Website, GGL (Singapore) Systems, or Services in a manner that, in GGL (Singapore)'s judgment, adversely affects performance or function, or interferes with authorized parties' access to the GGL (Singapore) Systems, Services, or the Website, is not allowed.",
          "Framing or employing framing techniques to enclose any portion or aspect of the Content or Information without the express written consent of GGL (Singapore) is prohibited.",
        ],
      },
      {
        title: "Outbound Links",
        paragraphs: ["The Website may contain links to third-party websites and resources (\"Linked Sites\"). These links are provided for your convenience and do not signify GGL (Singapore)'s endorsement of their content. GGL (Singapore) does not guarantee the accuracy, reliability, performance, or quality of any content, software, service, or application found on Linked Sites. GGL (Singapore) is not responsible for the availability of Linked Sites or their content and activities. Access to Linked Sites is at your own risk and is governed by the terms, conditions, and privacy policies of those sites."],
        list: [],
      },
      {
        title: "Inbound Links",
        paragraphs: ["Linking to any page of the Website other than the homepage through a plain text link is strictly prohibited without a separate linkage agreement with GGL (Singapore). Websites or other entities linking to the homepage or any of its pages are prohibited from:"],
        list: [
          "Duplicating Content.",
          "Using a frame or border around the Content.",
          "Implying endorsement by GGL (Singapore) or its affiliates.",
          "Misrepresenting any facts about the relationship with GGL (Singapore) or its affiliates.",
          "Providing false information about GGL (Singapore) products or services.",
          "Using any logo or mark of GGL (Singapore) or its affiliates without express written permission from GGL (Singapore).",
        ],
      },
      {
        title: "Termination",
        paragraphs: [
          "GGL (Singapore) reserves the right to terminate or suspend your use of the Website, GGL (Singapore) Systems, Information, Services, and Content at its sole discretion, without prior notice or reason. Even if access remains available to others, GGL (Singapore) may suspend or terminate your access at any time. Upon termination or suspension, you must:",
        ],
        list: [
          "Immediately cease using the Website.",
          "Destroy any copies of the Content you have made.",
        ],
        paragraphsAfter: [
          "Continuing to access the Website, GGL (Singapore) Systems, Information, or Services after termination, suspension, or discontinuation will be considered trespassing.",
          "GGL (Singapore) is not liable to you or any third party for terminating or suspending your access to the Website, GGL (Singapore) Systems, Information, and/or Services.",
        ],
      },
      {
        title: "Disclaimer of Warranties",
        paragraphs: ["GGL (Singapore) makes no guarantees regarding the results you may achieve by using the Website, GGL (Singapore) Systems, Services, Information, or Content. You use these elements at your own risk, and they are provided \"as is.\" To the fullest extent permitted by law, GGL (Singapore), along with its licensors and suppliers, disclaims all warranties, whether express, implied, statutory, or otherwise. This includes, but is not limited to, warranties of merchantability, non-infringement, and fitness for a particular purpose. GGL (Singapore) and its affiliates, licensors, and suppliers do not guarantee the accuracy, completeness, security, or timeliness of the Content, Information, or Services provided on the Website or GGL (Singapore) Systems. No information obtained from the Website creates any warranty that is not expressly stated in these Terms of Use."],
        list: [],
      },
      {
        title: "Limitation of Liability",
        paragraphs: ["To the extent permitted by law, GGL (Singapore), its affiliates, licensors, suppliers, or any third parties mentioned on the Website are not liable for any incidental, direct, indirect, exemplary, punitive, and/or consequential damages, lost profits, or damages resulting from lost data or business interruption caused by the use or inability to use the Website, GGL (Singapore) Systems, Information, Services, or Content. This limitation applies regardless of the legal theory on which the claim is based, whether warranty, contract, tort, delict, or any other, and even if GGL (Singapore) has been advised of the possibility of such damages. To the extent allowed by law, the remedies provided to you in these Terms of Use are exclusive and limited to those expressly stated herein."],
        list: [],
      },
      {
        title: "Compliance with Laws, Including Export Control",
        paragraphs: [
          "You agree to use the GGL (Singapore) Website in full compliance with all applicable laws, regulations, and rules. Your actions should not, as determined solely by GGL (Singapore), harm GGL (Singapore)'s goodwill or reputation. Additionally, you must not engage in any activities that could cause GGL (Singapore) to violate any relevant laws, rules, or regulations applicable to GGL (Singapore).",
          "GGL (Singapore) operates from Singapore and manages the export of products and information. You agree to comply with all applicable restrictions and refrain from exporting or re-exporting any Content (including software or Services) to countries or individuals prohibited under Singapore or other relevant export control laws or regulations. By accessing and downloading any Content (including software or Services) or Information, you confirm that you are not located in a country where such export is prohibited and are not a person or entity to whom such export is restricted. You are solely responsible for complying with the laws of your local jurisdiction and any other applicable laws concerning the import, export, or re-export of the Content (including software or Services).",
        ],
        list: [],
      },
      {
        title: "Governing Law and Jurisdiction",
        paragraphs: ["To the maximum extent permitted by law, these Terms of Use are governed by the internal laws of Singapore, and the courts in Singapore shall have sole and exclusive jurisdiction over any disputes arising from or related to these Terms of Use."],
        list: [],
      },
      {
        title: "General",
        paragraphs: ["You may not transfer these Terms of Use or any of your rights, interests, or obligations under these Terms of Use. If any provision of these Terms of Use is found invalid by a court of competent jurisdiction, the invalidity of that provision shall not affect the validity of the remaining provisions, which shall remain in full force and effect. No waiver of any of these Terms of Use shall be considered a continuing waiver of that term or condition or any other term or condition. You may retain a written copy of these Terms of Use by printing them for your records, waiving any other requirement for these Terms of Use to be evidenced by a written document."],
        list: [],
      },
    ],
    closing: "We strive to respond to all inquiries promptly and provide you with the assistance you need. Thank you for choosing GGL (Singapore) Pte Ltd.",
  },
  privacy: {
    seo: {
      title: "Privacy Policy | Future Net Logistics",
      description: "Learn about how Future Net Logistics handles and protects your data.",
      keywords: "privacy policy, data protection, user privacy",
    },
    title: "Privacy Policy",
    subtitle: "We are committed to protecting your privacy and ensuring transparent data practices.",
    lastUpdated: "June 20, 2025",
    sections: [
      {
        title: "Introduction",
        content: "Welcome to GGL (Singapore) Ltd [“GGL (Singapore)”, “we”, “our”, “us”]. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.We urge you to carefully read the following to comprehend how we collect, utilize, and safeguard your personal information. The policy also outlines your options concerning the use, accessibility, and correction of your personal information.",
        subsections: [],
      },
      {
        title: "Our Commitment to Privacy",
        content: "",
        subsections: [
          { title: "Limited Data Collection", content: "At GGL (Singapore), we adhere to strict privacy principles by collecting only the essential information necessary for efficient communication. This streamlined approach simplifies user interactions and minimizes the exposure of personal details. Our commitment to minimal data collection reflects our dedication to user privacy and ensures robust security measures." },
          { title: "Voluntary Disclosure", content: "Users at GGL (Singapore) have full control over the information they choose to share. Our policy emphasizes voluntary data submission, empowering users to determine the extent of their engagement. We respect individual privacy preferences, acknowledging that each user may have distinct comfort levels regarding information disclosure." },
          { title: "Purposeful Communication", content: "The information we collect serves a specific and essential purpose—facilitating effective communication. Whether responding to inquiries, providing relevant updates, or maintaining ongoing connections, user data is used exclusively for communication-related activities. This targeted approach ensures that personal information remains dedicated to its intended use, reinforcing our commitment to transparent and purpose-driven data management." },
          { title: "User Empowerment", content: "At GGL (Singapore), we prioritize user control over their personal information. Beyond allowing users to choose what information to share, we empower them to manage their privacy settings and preferences. This approach enables individuals to tailor their interactions with GGL (Singapore) according to their preferences, fostering trust and transparency in digital interactions." },
        ],
      },
      {
        title: "What Constitutes Personal Information?",
        content: "",
        subsections: [
          { title: "Personal Information", content: "At GGL (Singapore), \"Personal Information\" refers to any data related to an identified or identifiable natural person. This includes details that can directly or indirectly identify an individual, such as their name, address, contact information (telephone number, mobile number, email address), identification numbers, location data, online identifiers, and specific characteristics related to their physical, physiological, genetic, mental, economic, cultural, or social identity. Additionally, this encompasses any information collected through our services, such as user preferences and behavioural data, that can be linked to an individual." },
          { title: "Other Information", content: "In contrast, \"Other Information\" encompasses data that does not fall within the scope of Personal Information. This includes anonymized or aggregated data that cannot be used to identify an individual and publicly available information that has not been combined with Personal Information. Examples of Other Information include statistical data on website usage, product performance metrics, and general market trends, which are used to improve our services without compromising individual privacy." },
        ],
      },
      {
        title: "What Data Do We Gather and When?",
        content: "At GGL (Singapore), we prioritize minimal data collection to optimize user interactions and facilitate effective communication. The information we collect includes:",
        subsections: [
          { title: "Name", content: "Users can voluntarily provide their names when they contact us through our website's contact form or other communication channels. This helps us personalize interactions, address individuals by their preferred titles, and enhance the quality of communication for a more customized user experience." },
          { title: "Email Address", content: "Users provide their email addresses when they contact us or subscribe to our services. We use email addresses to establish efficient communication, allowing us to respond to inquiries promptly, provide updates, and share relevant information about our services. This also facilitates the delivery of subscription-related details." },
          { title: "Phone Number", content: "Users have the option to provide their phone numbers to enable direct communication or to receive service-related updates via SMS or voice calls. This allows us to enhance customer support and provide timely assistance. Phone numbers are kept confidential and are only used for communication purposes related to our services." },
          { title: "Location", content: "Users may provide location information, such as their address or geographic location, when interacting with our services. This information helps us offer location-specific services, tailor our offerings, and improve the user experience by providing relevant updates and support based on the user's geographic location." },
        ],
      },
      {
        title: "User Choice and Control",
        content: "",
        subsections: [
          { title: "Opt-In Engagement:", content: "At GGL (Singapore), we emphasize user consent through active opt-in processes, where users provide their names and email addresses. This ensures that all interactions with us are consensual and align with user preferences." },
          { title: "Communication Preferences:", content: "Users at GGL (Singapore) have complete control over their communication preferences. They can manage the frequency and type of messages they receive, allowing them to tailor their interactions according to their needs and preferences." },
          { title: "Data Collection Practices:", content: "GGL (Singapore) is committed to respecting user privacy while enabling effective communication. We implement strict security measures to protect the limited information we collect, ensuring a secure and positive user experience." },
        ],
      },
      {
        title: "Other Information Collection",
        content: "When using our services, GGL (Singapore) collects various types of Other Information about user activities and usage patterns, including",
        subsections: [
          { title: "Logs:", content: "We track user interactions within our services, capturing details such as visited pages, features used, activity timestamps, URLs of previous and subsequent websites visited, device attributes, browser type and version, and approximate geographic location derived from IP addresses. This information, when combined with Personal Information, is treated confidentially and helps us enhance the user experience." },
          { title: "Cookies:", content: "GGL (Singapore) uses cookies to identify users' login status and recognize repeat visitors. These cookies are essential for improving service quality. We utilize session cookies (which expire when the browser is closed) and persistent cookies (which remain until deleted). Users can manage or disable cookies through their browser settings, although this may affect certain service functionalities" },
          { title: "Web Beacons:", content: "In our services and emails, we may employ web beacons (clear gifs or pixel tags) to track user engagement, such as email open rates, and to deliver personalized content. These electronic files help us understand user behavior and optimize service delivery." },
          { title: "Local Storage:", content: "GGL (Singapore) may store information locally on user devices, including Personal Information, using mechanisms like browser web storage and application data caches. This enhances the user experience by storing preferences and settings locally." },
        ],
      },
      {
        title: "How We Utilize the Collected Information",
        content: "At GGL (Singapore), we are committed to ensuring that the information we collect is used responsibly and transparently. The collected information is utilized in the following ways:",
        subsections: [
          { title: "Personalizing User Experience", content: "We use the information to personalize interactions and tailor our services to meet individual user preferences. This includes addressing users by name and providing customized content and recommendations based on their interests and past interactions." },
          { title: "Enhancing Communication", content: "User contact information, such as email addresses and phone numbers, is used to establish efficient communication channels. This allows us to respond promptly to inquiries, provide updates on our services, and deliver relevant information that users have opted to receive." },
          { title: "Improving Our Services", content: "Data about user activities, preferences, and usage patterns helps us analyze and enhance the functionality and performance of our services. This includes identifying popular features, areas for improvement, and opportunities for developing new features to enhance the user experience." },
          { title: "Facilitating Transactions", content: "Information such as user location, preferences, and contact details is used to process orders and transactions efficiently. This ensures accurate and timely delivery of our products and services." },
          { title: "Ensuring Security", content: "We monitor and enhance the security of our website and services using the collected data. This involves detecting and preventing fraudulent activities, unauthorized access, and other potential security threats." },
          { title: "Marketing and Promotions", content: "With user consent, we may use contact information to send promotional materials, newsletters, and marketing communications about our products and services. Users can manage their communication preferences and opt out at any time." },
          { title: "Compliance with Legal Obligations", content: "We may use or disclose user information when required to comply with legal obligations, such as responding to lawful requests from public authorities or adhering to applicable laws and regulations." },
          { title: "Aggregated Data Analysis", content: "Anonymized and aggregated data may be used for internal analysis, research, and reporting. This helps us understand trends, evaluate service effectiveness, and make informed business decisions—without identifying individual users." },
        ],
      },
      {
        title: "How We Share Information with Third Parties",
        content: "We may share your information with third parties under specific circumstances and with appropriate safeguards to protect your privacy:",
        subsections: [
          { title: "Service Providers", content: "We may share your information with trusted third-party service providers who perform functions on our behalf. These services include:\n\n• Payment Processing: Managing transactions and payment-related activities.\n• Shipping and Delivery: Facilitating the shipment and delivery of products.\n• Marketing Services: Conducting marketing campaigns and communications.\n• Customer Support: Providing customer service and support.\n• IT and Security Services: Ensuring the security and maintenance of our systems.\n\nThese providers are contractually obligated to use the information only for the purpose of providing services to GGL (Singapore) and are required to maintain the confidentiality and security of your information." },
          { title: "Business Partners", content: "We may share information with our business partners to offer co-branded products, services, or promotions. These partners are required to adhere to privacy and data protection standards that are at least as stringent as our own." },
          { title: "Legal Compliance", content: "We may disclose your information to third parties if we believe such action is necessary to:\n\n• Comply with applicable laws, regulations, legal processes, or governmental requests.\n• Enforce our Terms of Use or other agreements and policies.\n• Protect the rights, property, or safety of GGL (Singapore), our users, or others. This includes exchanging information with other companies and organizations for fraud protection and credit risk reduction." },
          { title: "Corporate Transactions", content: "In the event of a merger, acquisition, reorganization, sale of assets, or bankruptcy, your information may be transferred as part of the transaction. We will ensure the acquiring entity follows this Privacy Policy or provides notice of any material changes." },
          { title: "Consent", content: "We may share your information with third parties when you provide your explicit consent. This includes situations where you agree to share your information with a third-party application or service." },
          { title: "Aggregated and Anonymized Data", content: "We may share aggregated and anonymized data that cannot be used to identify you with third parties for research, analytics, and other purposes. This helps us understand usage patterns, improve our services, and contribute to industry knowledge without compromising your privacy." },
          { title: "Social Media and Online Platforms", content: "If you interact with us on social media or other online platforms, information you share may be viewable by other users of these platforms and may be shared according to their privacy policies." },
          { title: "Third-Party Advertising", content: "We may share information with third-party advertising partners to deliver targeted advertisements. These partners may use cookies, web beacons, and similar technologies to collect information about your activities on our website and other websites to provide you with personalized advertising. You can manage your advertising preferences through your browser settings or other available tools." },
          { title: "Research and Development", content: "We may share information with research institutions or other entities for the purpose of research and development, provided that such sharing is done in a manner that protects your privacy and data security." },
        ],
      },
      {
        title: "What Steps Do We Take to Protect Your Information?",
        content: "At GGL (Singapore), the security and confidentiality of your information are our highest priorities. We implement comprehensive measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction. Here are the steps we take to safeguard your information:",
        subsections: [
          { title: "Data Encryption", content: "We use advanced encryption technologies to protect your data during transmission and storage. This ensures that your information is secure and confidential both when it is being sent to our servers and when it is stored on our systems." },
          { title: "Secure Access Controls", content: "We implement strict access controls to ensure that only authorized personnel have access to your personal information. This includes using multi-factor authentication, role-based access controls, and regular access reviews to prevent unauthorized access." },
          { title: "Regular Security Audits", content: "We conduct regular security audits and assessments to identify and address potential vulnerabilities in our systems. These audits are performed by internal and external experts to ensure the highest level of security standards." },
          { title: "Firewall and Intrusion Detection Systems", content: "Our systems are protected by robust firewall and intrusion detection systems that monitor and block unauthorized access attempts. These systems are continually updated to respond to new threats." },
          { title: "Data Anonymization and Minimization", content: "Where possible, we anonymize or pseudonymize personal data to reduce the risk of exposure. We also follow the principle of data minimization, collecting only the information necessary for specific purposes." },
          { title: "Regular Software Updates", content: "We ensure that all our software and systems are up-to-date with the latest security patches and updates. This helps protect against known vulnerabilities and emerging threats." },
          { title: "Employee Training and Awareness", content: "Our employees receive regular training on data protection and privacy best practices. This includes training on recognizing phishing attempts, securing sensitive information, and responding to potential data breaches." },
          { title: "Physical Security Measures", content: "We implement physical security measures to protect our data centers and offices, including access controls, surveillance, and secure storage for sensitive documents." },
          { title: "Incident Response Plan", content: "We have a comprehensive incident response plan in place to quickly address and mitigate any data breaches or security incidents. This plan includes procedures for identifying, containing, and resolving incidents, as well as notifying affected users and relevant authorities as required by law." },
          { title: "Vendor and Partner Security", content: "We carefully vet and select third-party vendors and partners to ensure they meet our stringent security standards. We require them to implement appropriate security measures to protect any information we share with them." },
          { title: "User Controls and Preferences", content: "We provide users with tools to manage their privacy settings and control how their information is used and shared. This includes options to opt-out of certain data collection practices and communications." },
          { title: "Continuous Monitoring and Improvement", content: "We continuously monitor our security practices and implement improvements as needed to adapt to evolving threats and best practices in data protection." },
        ],
      },
      {
        title: "What Choices Do You Have Regarding the Use of Your Information?",
        content: "We believe in giving you control over your personal information. You have various choices and rights regarding how your information is collected, used, and shared:",
        subsections: [
          { title: "Managing Communication Preferences", content: "Opt-In/Opt-Out: You have the choice to opt-in or opt-out of receiving communications from us. You can manage your preferences through your account settings or by following the instructions provided in our communications.\n\nEmail Subscriptions: You can subscribe or unsubscribe from our marketing emails, newsletters, and other promotional communications at any time. Each email we send includes an unsubscribe link for your convenience." },
          { title: "Accessing and Updating Your Information", content: "Account Information: You can access, review, and update your account information, such as your name, email address, and contact details, by logging into your account on our website.\n\nCorrection Requests: If you believe any information we hold about you is inaccurate or incomplete, you have the right to request corrections. Please contact our support team to make such requests." },
          { title: "Data Portability", content: "Exporting Data: You have the right to request a copy of your personal data in a structured, commonly used, and machine-readable format. This allows you to transfer your data to another service provider if you choose." },
          { title: "Deleting Your Information", content: "Account Deletion: You can request the deletion of your account and associated personal information. Please note that certain information may be retained for legal or legitimate business purposes.\n\nService-Specific Deletions: For specific services or features, you may have the option to delete individual pieces of information without affecting your entire account." },
          { title: "Cookie Preferences", content: "Managing Cookies: You can manage your cookie preferences through your browser settings. This includes accepting, rejecting, or deleting cookies. Please note that disabling cookies may affect the functionality of our services.\n\nOpting Out of Tracking: Some browsers and third-party services offer tools to disable tracking technologies. You can use these tools to control how your information is collected and used." },
          { title: "Interest-Based Advertising", content: "Ad Preferences: You can manage your preferences for interest-based advertising through your account settings or by using the opt-out mechanisms provided by advertising networks. This includes adjusting your preferences for targeted ads.\n\nDo Not Track: Some browsers offer a \"Do Not Track\" feature that lets you signal to websites that you do not want your online activities tracked. While we honour such signals, not all tracking technologies may be fully controlled by this feature." },
          { title: "Third-Party Data Sharing", content: "Consent-Based Sharing: We will only share your information with third parties for purposes other than those outlined in our policy with your explicit consent. You have the right to withdraw this consent at any time.\n\nReview and Consent: For any new or significant changes to our data sharing practices, we will provide you with notice and obtain your consent as required." },
          { title: "Restricting Processing", content: "Processing Requests: You have the right to request that we restrict the processing of your personal data under certain circumstances, such as when you contest the accuracy of the data or object to its processing.\n\nRight to Object: You can object to the processing of your personal data for direct marketing purposes or other uses based on legitimate interests. We will comply with your request unless there are compelling legitimate grounds for the processing." },
          { title: "Withdrawal of Consent", content: "Changing Your Mind: If you have previously given consent for any specific use of your personal data, you can withdraw that consent at any time. This will not affect the lawfulness of processing based on consent before its withdrawal." },
          { title: "Exercising Your Rights", content: "Contacting Us: To exercise any of your rights, please contact our privacy team using the contact details provided in this policy. We will respond to your requests within the timeframes required by applicable law.\n\nVerification: For security reasons, we may need to verify your identity before processing your requests. This helps us protect your information from unauthorized access." },
        ],
      },
    ],
    contactCta: {
      title: "Questions About This Privacy Policy?",
      text: "If you have any questions about this Privacy Policy or our data practices, please don't hesitate to contact us.",
      buttonLabel: "Get a Quote",
    },
  },
};

export type SiteContent = typeof defaultContent;

const deepMerge = (target: any, source: any): any => {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (Array.isArray(target[key]) && !Array.isArray(source[key])) {
      output[key] = target[key];
    } else if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] ?? {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
};

export const getSiteContent = async (): Promise<SiteContent> => {
  try {
    const res = await fetch(`${API_BASE}/content`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent, data);
    }
  } catch (err) {
    console.error('Failed to load content from API:', err);
  }
  return defaultContent;
};

export const updateSiteContent = async (content: SiteContent): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error('Failed to save content:', err);
    return { success: false };
  }
};

export const getPageContent = async <T extends keyof SiteContent>(page: T): Promise<SiteContent[T]> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent[page], data);
    }
  } catch (err) {
    console.error(`Failed to load content for page "${String(page)}":`, err);
  }
  return defaultContent[page];
};

export const updatePageContent = async <T extends keyof SiteContent>(
  page: T,
  content: SiteContent[T]
): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error(`Failed to save content for page "${String(page)}":`, err);
    return { success: false };
  }
};

export const resetToDefaults = async (): Promise<void> => {
  await updateSiteContent(defaultContent);
};

export { defaultContent };
