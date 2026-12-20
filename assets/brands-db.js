// 100 Real Fragrance & Home-Scent Brands Sold in Thailand (2024–2026)
// Tier rule (by midpoint of priceMin/priceMax): Mass <฿300 · Entry SME ฿300–449 · Mid / Modern Trade ฿450–1,599 · Niche ฿1,600–2,499 · Luxury ≥฿2,500
// Tier counts: Mass 10 · Entry SME 7 · Mid 26 · Niche 8 · Luxury 49
// Origin split: Thai (53) + Asia (6) + Global (41) = 100 brands
// editorial = team-assigned 0-10 subjective design/story score (not measured); use it for relative positioning only
// Provenance counts: Verified 6 · Market Estimate 94 (run `node scripts/check-data.mjs`)
// Optional fields for Verified rows: source (URL), checkedAt (YYYY-MM-DD)
// NOTE: source/checkedAt for the 6 current Verified rows were copied from the original author's notes (survey dated 2026-12-15); they were NOT re-checked in the audit.
// Provenance: "Verified" = prices directly observed on live websites/IG; "Market Estimate" = typical TH retail range
window.TH_BRANDS_DB = [
  // ==================== THAI BRANDS (53) ====================
  { name: 'Soulmet', origin: 'Thai', tier: 'Entry SME', priceMin: 290, priceMax: 390, category: 'Home Fragrance', editorial: 6.8, channels: 'IG (@soulmet.studio), Line OA', signature: 'Warm Editorial + เทียน Good Prayer น้ำอบไทย+กุหลาบ (Target ฿590–890)', provenance: 'Verified', source: 'https://www.instagram.com/soulmet.studio/', checkedAt: '2026-12-15', highlight: true },
  { name: 'Hanky House', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 249, priceMax: 1290, category: 'Home Fragrance', editorial: 5.6, channels: 'Shopee, HomePro, Central, Tops', signature: 'Hotel Collection 6 กลิ่น, ไร้แอลกอฮอล์, บริจาค 1% สุขภาพจิต (ไม่มีเทียน)', provenance: 'Verified', source: 'https://www.hankyhouse.com/product/reed-diffuser/11000314447002477', checkedAt: '2026-12-15' },
  { name: 'Copenn', origin: 'Thai', tier: 'Luxury', priceMin: 1100, priceMax: 4200, category: 'Both', editorial: 9.2, channels: 'Flagship Songwat/Sukhumvit, Web', signature: 'Swiss-brutalist minimalism, ขวดสีชา/สเตนเลส, Refill ฿1,100', provenance: 'Verified', source: 'https://www.copenn.com/products/reed-diffuser', checkedAt: '2026-12-15' },
  { name: 'Karmakamet', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 375, priceMax: 1950, category: 'Both', editorial: 8.4, channels: 'Flagship, Central, Web', signature: 'Heritage Apothecary Est. 1971, ถุงหอม/ก้านไม้/เทียนสเปกครบ', provenance: 'Verified', source: 'https://karmakamet.co.th/en/main/', checkedAt: '2026-12-15' },
  { name: 'PAÑPURI', origin: 'Thai', tier: 'Luxury', priceMin: 2100, priceMax: 4950, category: 'Both', editorial: 9.6, channels: 'Gaysorn, Siam Paragon, Central Embassy', signature: 'Ultra-luxury holistic organic wellness & spa heritage', provenance: 'Verified', source: 'https://panpuri.com/product/ambience-diffuser-30/', checkedAt: '2026-12-15' },
  { name: 'Journal Boutique', origin: 'Thai', tier: 'Niche', priceMin: 1490, priceMax: 1790, category: 'Both', editorial: 7.8, channels: 'Flagship, Central, Web', signature: 'Memory in a Bottle, Oil-based perfume & ขวดลอนดำคอทอง', provenance: 'Verified', source: 'https://journal-boutique.com/products/lom-rai-vine-home-fragrance-diffuser', checkedAt: '2026-12-15' },
  { name: 'HARNN', origin: 'Thai', tier: 'Luxury', priceMin: 1800, priceMax: 3200, category: 'Both', editorial: 8.8, channels: 'Paragon, CentralwOrld, Tourist Hubs', signature: 'สมุนไพรไทยและรำข้าวระดับสปาหรู ยอดนิยมในกลุ่มนักท่องเที่ยวจีน', provenance: 'Market Estimate' },
  { name: 'THANN', origin: 'Thai', tier: 'Niche', priceMin: 1200, priceMax: 2400, category: 'Home Fragrance', editorial: 8.3, channels: 'Gaysorn, Paragon, Central', signature: 'Aromatic Wood (ส้ม+จันทน์หอม) และ Aromatherapy ร่วมสมัย', provenance: 'Market Estimate' },
  { name: 'Erb', origin: 'Thai', tier: 'Niche', priceMin: 1290, priceMax: 2200, category: 'Both', editorial: 8.1, channels: 'Central, Gaysorn, Online', signature: 'เครื่องหอมไทยโมเดิร์นขี้เล่น เด่นคอลเลกชันตามเทศกาลและสเปรย์หมอน', provenance: 'Market Estimate' },
  { name: 'Divana', origin: 'Thai', tier: 'Luxury', priceMin: 1650, priceMax: 3500, category: 'Home Fragrance', editorial: 8.6, channels: 'CentralwOrld, Divana Spa, Online', signature: 'ต่อยอดจากสปา 5 ดาว โทนหรูละมุนและแพ็กเกจของขวัญพรีเมียม', provenance: 'Market Estimate' },
  { name: 'Organika', origin: 'Thai', tier: 'Luxury', priceMin: 1950, priceMax: 3800, category: 'Both', editorial: 8.7, channels: 'Sukhumvit 49 Flagship, Shopee Mall', signature: 'ออร์แกนิกสปาหรู (Memoir Forest) เจาะกลุ่มพรีเมียมไลฟ์สไตล์', provenance: 'Market Estimate' },
  { name: 'Vuudh', origin: 'Thai', tier: 'Niche', priceMin: 1450, priceMax: 2200, category: 'Home Fragrance', editorial: 8.0, channels: 'Harnn Group, Central, Shopee Mall', signature: 'กลิ่นประจำเมืองเอเชีย (Bangkok, Chiang Mai, Tokyo, Shanghai)', provenance: 'Market Estimate' },
  { name: 'Satira', origin: 'Thai', tier: 'Niche', priceMin: 1200, priceMax: 2200, category: 'Home Fragrance', editorial: 7.4, channels: 'Department Stores, Spa', signature: 'อโรมาเธอราพีสมุนไพรไทยและศาสตร์แพทย์แผนไทย', provenance: 'Market Estimate' },
  { name: 'Prann', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 990, priceMax: 2200, category: 'Home Fragrance', editorial: 7.9, channels: 'Luxury Spa, Central, Online', signature: 'เครื่องหอมและสกินแคร์สะท้อนวิถีสปาไทยร่วมสมัย', provenance: 'Market Estimate' },
  { name: 'Karuna Chaya', origin: 'Thai', tier: 'Niche', priceMin: 1490, priceMax: 2900, category: 'Both', editorial: 8.2, channels: 'Boutiques, Online', signature: 'ถ่ายทอดศิลปวัฒนธรรมไทยลงในน้ำหอมและเครื่องหอมเชิงเรื่องราว', provenance: 'Market Estimate' },
  { name: 'Donna Chang', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 490, priceMax: 1290, category: 'Home Fragrance', editorial: 6.5, channels: 'Central, Shopee Mall', signature: 'กลิ่นดอกไม้ไทย-ยุโรป (กุหลาบ มะลิ ลาเวนเดอร์) หาซื้อง่ายในห้าง', provenance: 'Market Estimate' },
  { name: 'BsaB', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 690, priceMax: 1450, category: 'Home Fragrance', editorial: 7.3, channels: 'Central, Eco Stores, Shopee', signature: 'รักษ์โลก 100% ธรรมชาติ Chemical-free และขวดรีฟิลเป็นมิตรสิ่งแวดล้อม', provenance: 'Market Estimate' },
  { name: 'Akaliko', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 490, priceMax: 1190, category: 'Home Fragrance', editorial: 7.0, channels: 'Central, Shopee, Web', signature: 'มินิมอลกลิ่นอายเซน (Zen) หอมสะอาดเหมาะกับห้องนอนและห้องน้ำ', provenance: 'Market Estimate' },
  { name: 'Bath & Bloom', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 550, priceMax: 1250, category: 'Home Fragrance', editorial: 6.8, channels: 'Central, King Power, Shopee Mall', signature: 'กลิ่นไทยร่วมสมัย (Lemongrass Mint, Thai Jasmine, Mango Tangerine)', provenance: 'Market Estimate' },
  { name: 'Mt. Sapola', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 590, priceMax: 1390, category: 'Home Fragrance', editorial: 6.7, channels: 'Central, Shopee Mall, Web', signature: 'แบรนด์สปาโฮมเมดไทย-สิงคโปร์ (ในสิงคโปร์รีแบรนด์เป็น HYSSES) เด่นตะไคร้และลาเวนเดอร์', provenance: 'Market Estimate' },
  { name: 'Sabai Arom', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 390, priceMax: 890, category: 'Home Fragrance', editorial: 6.4, channels: 'Boots, Central, Shopee', signature: 'อโรมาสมุนไพรไทย เด่นสเปรย์ฉีดหมอนช่วยผ่อนคลายและหลับสบาย', provenance: 'Market Estimate' },
  { name: 'Lemongrass House', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 450, priceMax: 1100, category: 'Home Fragrance', editorial: 6.6, channels: 'Phuket/Bangkok Boutiques, Web', signature: 'เครื่องหอมสปาออร์แกนิกกลิ่นตะไคร้และสมุนไพรไทยแท้', provenance: 'Market Estimate' },
  { name: 'VELA (vela.pleasure)', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 490, priceMax: 990, category: 'Home Fragrance', editorial: 7.4, channels: 'IG, Shopee', signature: 'SME ไทยสายเทียนหอมและอโรมา ดีไซน์ฉลากคลาสสิกสำหรับแต่งบ้าน', provenance: 'Market Estimate' },
  { name: 'Khemist', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 450, priceMax: 1190, category: 'Home Fragrance', editorial: 7.1, channels: 'IG, Shopee, Web', signature: 'เน้น Aromatic Science น้ำมันหอมระเหยออร์แกนิกและเครื่องพ่นอโรม่า', provenance: 'Market Estimate' },
  { name: 'Calm Living', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 490, priceMax: 950, category: 'Home Fragrance', editorial: 7.2, channels: 'IG, Shopee, Line Shopping', signature: 'กลิ่นธรรมชาติบำบัดลดความเครียดจากการทำงาน ดีไซน์เรียบสงบ', provenance: 'Market Estimate' },
  { name: 'First Aid Kiss', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 390, priceMax: 990, category: 'Home Fragrance', editorial: 6.9, channels: 'Flagship, IG, Shopee, OEM Network', signature: 'ไลฟ์สไตล์และเครื่องหอมไทยกลิ่นสดใสร่วมสมัย เหมาะเป็นของขวัญ', provenance: 'Market Estimate' },
  { name: 'Bynature', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 290, priceMax: 690, category: 'Home Fragrance', editorial: 6.1, channels: 'Shopee, IG, Eco Stores', signature: 'เครื่องหอมและอโรมาธรรมชาติ เป็นมิตรต่อสุขภาพและสิ่งแวดล้อม', provenance: 'Market Estimate' },
  { name: 'Homm', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 350, priceMax: 890, category: 'Home Fragrance', editorial: 6.5, channels: 'IG, Shopee', signature: 'ก้านไม้หอมและเทียนกลิ่นแนวโรงแรมรีสอร์ต แพ็กเกจมินิมอลเรียบหรู', provenance: 'Market Estimate' },
  { name: 'Klou', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 390, priceMax: 790, category: 'Home Fragrance', editorial: 7.0, channels: 'IG, Shopee', signature: 'เทียนหอมอินดี้ไทย เบลนด์กลิ่นเฉพาะตัวสำหรับแต่งห้องสไตล์โมเดิร์น/ลอฟท์', provenance: 'Market Estimate' },
  { name: 'Senze', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 390, priceMax: 890, category: 'Home Fragrance', editorial: 6.4, channels: 'IG, Shopee', signature: 'อโรมาเธอราพีคลายเครียด ก้านไม้และเทียนกลิ่นกระจายชัด', provenance: 'Market Estimate' },
  { name: 'L\'arome', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 290, priceMax: 690, category: 'Home Fragrance', editorial: 5.9, channels: 'Shopee, Lazada, IG', signature: 'ก้านไม้หอมกลิ่นโรงแรมหรูในราคาจับต้องง่าย', provenance: 'Market Estimate' },
  { name: 'Scent Studio', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 490, priceMax: 1290, category: 'Perfume', editorial: 7.2, channels: 'IG, TikTok Shop, Shopee', signature: 'น้ำหอมไทยรุ่นใหม่ไวรัลออนไลน์ (Matcha 101) กลิ่นสะอาดใช้ง่ายทุกวัน', provenance: 'Market Estimate' },
  { name: 'Summerstuff.marine', origin: 'Thai', tier: 'Entry SME', priceMin: 250, priceMax: 490, category: 'Home Fragrance', editorial: 6.2, channels: 'IG, Shopee, Lazada', signature: 'SME รุ่นใหม่ยอดฮิต แพ็กเกจสดใสมินิมอล ราคาเข้าถึงง่าย', provenance: 'Market Estimate' },
  { name: 'Phutawan', origin: 'Thai', tier: 'Mass', priceMin: 190, priceMax: 390, category: 'Home Fragrance', editorial: 5.2, channels: 'Shopee, Modern Trade, Tourist Shops', signature: 'คุ้มค่าราคาประหยัด กลิ่นหลากหลายมากทั้งสปาและฤดูกาล', provenance: 'Market Estimate' },
  { name: 'Pynk', origin: 'Thai', tier: 'Entry SME', priceMin: 250, priceMax: 490, category: 'Home Fragrance', editorial: 6.0, channels: 'IG, Shopee', signature: 'เครื่องหอมสายคาเฟ่และวัยรุ่น กลิ่นฟรุตตี้-ฟลอรัลหวานสดใส', provenance: 'Market Estimate' },
  { name: 'Mhob Kwan', origin: 'Thai', tier: 'Entry SME', priceMin: 250, priceMax: 590, category: 'Home Fragrance', editorial: 6.3, channels: 'IG, Shopee, Craft Markets', signature: 'เทียนหอมแฮนด์เมดรูปทรงคราฟต์อบอุ่น ถ่ายรูปสวยและรับผลิต SME', provenance: 'Market Estimate' },
  { name: 'CandleLike iDea', origin: 'Thai', tier: 'Entry SME', priceMin: 220, priceMax: 490, category: 'Home Fragrance', editorial: 5.9, channels: 'Shopee, IG, Web', signature: 'เทียนหอมไขถั่วเหลืองไร้ควันดำ ดีไซน์น่ารักสำหรับแต่งห้องนอน', provenance: 'Market Estimate' },
  { name: 'MITH Bangkok', origin: 'Thai', tier: 'Niche', priceMin: 1490, priceMax: 2500, category: 'Perfume', editorial: 8.5, channels: 'CentralwOrld, Flagship, Online', signature: 'Democratic Luxury ร่วมงานกับ Master Perfumers ระดับโลก', provenance: 'Market Estimate' },
  { name: 'Butterfly Thai Perfume', origin: 'Thai', tier: 'Mid / Modern Trade', priceMin: 1195, priceMax: 1595, category: 'Perfume', editorial: 7.9, channels: 'CentralwOrld, JJ Mall, Online', signature: 'ผู้บุกเบิกกลิ่นไทยร่วมสมัย (กฤษณา ควันเทียน พลับพลึงแพร์)', provenance: 'Market Estimate' },
  { name: 'KenGSoHigH', origin: 'Thai', tier: 'Luxury', priceMin: 1800, priceMax: 3500, category: 'Perfume', editorial: 8.4, channels: 'Niche Boutiques, Online', signature: 'น้ำหอมไทยสายครีเอทีฟเล่นวัตถุดิบท้องถิ่น (ลิ้นจี่ ส้มตำ ดอกไม้ไทย)', provenance: 'Market Estimate' },
  { name: 'Voyager', origin: 'Thai', tier: 'Luxury', priceMin: 2200, priceMax: 3800, category: 'Perfume', editorial: 8.6, channels: 'Niche Boutiques, Online', signature: 'น้ำหอมนิชไทยธีมการเดินทางและเรื่องราวกลิ่นซับซ้อนมีมิติ', provenance: 'Market Estimate' },
  { name: 'Siam 1928', origin: 'Thai', tier: 'Luxury', priceMin: 2900, priceMax: 4800, category: 'Perfume', editorial: 9.3, channels: 'Siam Paragon, Niche Boutiques', signature: 'ทายาทรุ่น 4 น้ำอบปรุงเจ้าคุณ ยกระดับภูมิปัญญาไทยสู่นิชระดับโลก', provenance: 'Market Estimate' },
  { name: 'PROAD', origin: 'Thai', tier: 'Luxury', priceMin: 2200, priceMax: 4500, category: 'Perfume', editorial: 8.8, channels: 'Siam Paragon, Central, Web', signature: 'Thai Fine Perfumery คอลเลกชันชาและวัตถุดิบชั้นสูง', provenance: 'Market Estimate' },
  { name: 'Skonx Perfumery', origin: 'Thai', tier: 'Luxury', priceMin: 2500, priceMax: 4200, category: 'Perfume', editorial: 8.7, channels: 'Artisanal Boutiques, Web', signature: 'สุคนธกรไทยอิสระ เน้นเรื่องราวและโครงสร้างกลิ่นเชิงศิลปะ', provenance: 'Market Estimate' },
  { name: 'Strangers Parfumerie', origin: 'Thai', tier: 'Luxury', priceMin: 2800, priceMax: 3900, category: 'Perfume', editorial: 9.0, channels: 'Global Niche Collectors, Online', signature: 'High-Art Indie Perfumery โดยคุณปริญญ์ ดังไกลในตลาดนักสะสมโลก', provenance: 'Market Estimate' },
  { name: 'Prin / Pryn Parfum', origin: 'Thai', tier: 'Luxury', priceMin: 3900, priceMax: 6500, category: 'Perfume', editorial: 9.4, channels: 'Niche Boutiques, Global Collectors', signature: 'สุคนธกรไทยรางวัลระดับโลก ผสานวัฒนธรรม สมุนไพร และความดาร์กอาร์ต', provenance: 'Market Estimate' },
  { name: 'Bortnikoff', origin: 'Thai', tier: 'Luxury', priceMin: 7500, priceMax: 15000, category: 'Perfume', editorial: 9.5, channels: 'Ultra-Niche Luxury Collectors, Web', signature: 'ก่อตั้งในกรุงเทพฯ โดยสุคนธกรชาวรัสเซีย เด่น Oud และวัตถุดิบธรรมชาติหายากระดับโลก', provenance: 'Market Estimate' },
  { name: 'Parfums Dusita', origin: 'Thai', tier: 'Luxury', priceMin: 5500, priceMax: 8500, category: 'Perfume', editorial: 9.7, channels: 'Paris / Siam Paragon Niche', signature: 'แบรนด์ไทย-ปารีส เจ้าของรางวัล Art & Olfaction ระดับโลก', provenance: 'Market Estimate' },
  { name: 'Oriental Princess', origin: 'Thai', tier: 'Entry SME', priceMin: 195, priceMax: 495, category: 'Both', editorial: 5.5, channels: 'Nationwide Retail, Online', signature: 'แมส-บิวตี้ไทยยอดนิยม เด่นสเปรย์ฉีดผ้า โลชั่นน้ำหอม และก้านไม้', provenance: 'Market Estimate' },
  { name: 'Janua', origin: 'Thai', tier: 'Entry SME', priceMin: 290, priceMax: 390, category: 'Perfume', editorial: 5.8, channels: 'TikTok Shop, Shopee, Eveandboy', signature: 'น้ำหอมไวรัลโซเชียลไทย ราคามิตรภาพ ใช้ง่ายหลายสไตล์', provenance: 'Market Estimate' },
  { name: 'Withat', origin: 'Thai', tier: 'Mass', priceMin: 199, priceMax: 350, category: 'Perfume', editorial: 6.0, channels: 'TikTok Shop, Shopee, IG', signature: 'น้ำหอมวัยรุ่นแนวคาเฟ่ ชูจุดขาย Layering ผสมกลิ่นเอง', provenance: 'Market Estimate' },
  { name: 'Cute Press', origin: 'Thai', tier: 'Mass', priceMin: 129, priceMax: 399, category: 'Perfume', editorial: 4.8, channels: 'Watsons, Retail, Shopee', signature: 'Body Mist และน้ำหอมขนาดพกพา กลุ่มนักเรียนนักศึกษา', provenance: 'Market Estimate' },
  { name: 'Moshi Moshi', origin: 'Thai', tier: 'Mass', priceMin: 49, priceMax: 199, category: 'Both', editorial: 4.5, channels: 'Mall Branches Nationwide, Shopee', signature: 'ไลฟ์สไตล์สไตล์ญี่ปุ่น ถุงหอม เจล และน้ำหอมราคาน่ารัก', provenance: 'Market Estimate' },

  // ==================== ASIA (KR / JP / CN) SOLD IN THAILAND (6) ====================
  { name: 'Tamburins', origin: 'Asia', tier: 'Luxury', priceMin: 2200, priceMax: 4900, category: 'Both', editorial: 9.8, channels: 'ICONSIAM (Haus Nowhere Bangkok)', signature: 'แบรนด์เกาหลีในเครือ Gentle Monster เด่นงานศิลปะ เทียน และน้ำหอม', provenance: 'Market Estimate' },
  { name: 'Nonfiction', origin: 'Asia', tier: 'Luxury', priceMin: 2400, priceMax: 4600, category: 'Both', editorial: 9.4, channels: 'Central Embassy, Concept Pop-ups', signature: 'มินิมอลเกาหลีกลิ่นสะอาดหรู โฟกัส Clean Ritual & Packaging', provenance: 'Market Estimate' },
  { name: 'MUJI', origin: 'Asia', tier: 'Mid / Modern Trade', priceMin: 390, priceMax: 1990, category: 'Home Fragrance', editorial: 7.5, channels: 'CentralwOrld, Major Malls', signature: 'เครื่องพ่นไอน้ำ Ultrasonic Diffuser และน้ำมันหอมมินิมอลญี่ปุ่น', provenance: 'Market Estimate' },
  { name: 'Miniso', origin: 'Asia', tier: 'Mass', priceMin: 99, priceMax: 249, category: 'Both', editorial: 4.3, channels: 'Major Malls, Shopee', signature: 'น้ำหอมและเทียนราคาประหยัด แข่งด้วยวอลุ่มหน้าร้าน', provenance: 'Market Estimate' },
  { name: 'Shaldan', origin: 'Asia', tier: 'Mass', priceMin: 69, priceMax: 159, category: 'Home Fragrance', editorial: 3.0, channels: '7-Eleven, Tops, Big C, Lotus\'s', signature: 'เจลปรับอากาศญี่ปุ่นเน้นดับกลิ่นอับและฟังก์ชันใช้งาน', provenance: 'Market Estimate' },
  { name: 'Sawaday', origin: 'Asia', tier: 'Mass', priceMin: 79, priceMax: 179, category: 'Home Fragrance', editorial: 3.5, channels: 'Tops, Big C, Lotus\'s, Shopee', signature: 'ก้านไม้และเจลปรับอากาศญี่ปุ่นระดับซูเปอร์มาร์เก็ต', provenance: 'Market Estimate' },

  // ==================== GLOBAL / WESTERN SOLD IN THAILAND (41) ====================
  { name: 'Diptyque', origin: 'Global', tier: 'Luxury', priceMin: 2950, priceMax: 7500, category: 'Both', editorial: 9.8, channels: 'Siam Paragon, Central Embassy, escentials', signature: 'ไอคอนเทียนหอมฝรั่งเศสฉลากวงรี (Baies, Figuier) และ Hourglass', provenance: 'Market Estimate' },
  { name: 'Jo Malone London', origin: 'Global', tier: 'Luxury', priceMin: 3100, priceMax: 6200, category: 'Both', editorial: 9.5, channels: 'Paragon, CentralwOrld, Chidlom', signature: 'Luxury Gifting กล่องครีมริบบิ้นดำ เทียนและก้านไม้คลาสสิก', provenance: 'Market Estimate' },
  { name: 'Byredo', origin: 'Global', tier: 'Luxury', priceMin: 3200, priceMax: 9500, category: 'Both', editorial: 9.7, channels: 'Siam Paragon, Central Embassy, escentials', signature: 'สวีดิชมินิมอลนิช (Bibliothèque, Blanche) ทรงขวดไอคอนิก', provenance: 'Market Estimate' },
  { name: 'Le Labo', origin: 'Global', tier: 'Luxury', priceMin: 3100, priceMax: 8200, category: 'Both', editorial: 9.6, channels: 'Siam Paragon, Central Embassy', signature: 'Industrial-chic พิมพ์ชื่อบนฉลากสด เทียนคอนกรีตและ Santal 26', provenance: 'Market Estimate' },
  { name: 'Aesop', origin: 'Global', tier: 'Luxury', priceMin: 2100, priceMax: 4500, category: 'Both', editorial: 9.7, channels: 'Paragon, Central Embassy, CentralwOrld', signature: 'Botanical architecture สเปรย์ห้องและเตาเผาน้ำมันทองเหลือง', provenance: 'Market Estimate' },
  { name: 'Trudon', origin: 'Global', tier: 'Luxury', priceMin: 4500, priceMax: 12000, category: 'Home Fragrance', editorial: 9.9, channels: 'escentials Siam Paragon, Emsphere', signature: 'แบรนด์เทียนหอมเก่าแก่ที่สุดในฝรั่งเศส (Est. 1643) ระดับอัลตร้าลักชูรี', provenance: 'Market Estimate' },
  { name: 'Loewe Home Scents', origin: 'Global', tier: 'Luxury', priceMin: 3900, priceMax: 8900, category: 'Both', editorial: 9.8, channels: 'Siam Paragon Flagship', signature: 'เทียนกระถางดินเผากลิ่นพืชผักสวนครัว (Tomato Leaves, Oregano)', provenance: 'Market Estimate' },
  { name: 'Maison Margiela REPLICA', origin: 'Global', tier: 'Luxury', priceMin: 2800, priceMax: 5900, category: 'Both', editorial: 9.2, channels: 'Paragon, Sephora TH, Central', signature: 'กลิ่นจำลองความทรงจำ (Lazy Sunday Morning, By the Fireplace)', provenance: 'Market Estimate' },
  { name: 'Penhaligon\'s', origin: 'Global', tier: 'Luxury', priceMin: 3500, priceMax: 9200, category: 'Both', editorial: 9.4, channels: 'escentials Paragon, EmQuartier', signature: 'นิชเฮอริเทจจากอังกฤษ คาแรกเตอร์กลิ่นและการเล่าเรื่องชัดเจน', provenance: 'Market Estimate' },
  { name: 'Acqua di Parma', origin: 'Global', tier: 'Luxury', priceMin: 3200, priceMax: 7800, category: 'Both', editorial: 9.3, channels: 'Siam Paragon, escentials', signature: 'ความหรูหราแบบอิตาเลียน ซิตรัสเมดิเตอร์เรเนียนและเทียนลูกบาศก์', provenance: 'Market Estimate' },
  { name: 'Santa Maria Novella', origin: 'Global', tier: 'Luxury', priceMin: 2400, priceMax: 6800, category: 'Both', editorial: 9.4, channels: 'escentials Central Chidlom/Embassy', signature: 'ร้านขายยาเก่าแก่จากฟลอเรนซ์ เด่น Potpourri เทียน และน้ำหอมคลาสสิก', provenance: 'Market Estimate' },
  { name: 'Chanel', origin: 'Global', tier: 'Luxury', priceMin: 4200, priceMax: 9500, category: 'Perfume', editorial: 9.7, channels: 'Siam Paragon, Central Embassy/Chidlom', signature: 'ลักชูรีเฮาส์ระดับโลก (No.5, Bleu de Chanel, Les Exclusifs)', provenance: 'Market Estimate' },
  { name: 'Dior', origin: 'Global', tier: 'Luxury', priceMin: 3900, priceMax: 11500, category: 'Both', editorial: 9.6, channels: 'Siam Paragon Luxe Hall, Sephora TH', signature: 'ทั้งน้ำหอมหลัก (Sauvage, Miss Dior) และ La Collection Privée Candles', provenance: 'Market Estimate' },
  { name: 'Yves Saint Laurent (YSL)', origin: 'Global', tier: 'Luxury', priceMin: 3800, priceMax: 7500, category: 'Perfume', editorial: 9.1, channels: 'Siam Paragon, Sephora TH, Eveandboy', signature: 'ดีไซเนอร์ลักชูรียอดนิยมในไทย (Libre, Black Opium, Y)', provenance: 'Market Estimate' },
  { name: 'Tom Ford', origin: 'Global', tier: 'Luxury', priceMin: 5500, priceMax: 14000, category: 'Both', editorial: 9.6, channels: 'Siam Paragon, Sephora TH, Central Embassy', signature: 'Private Blend (Oud Wood, Lost Cherry) และเทียนหอมลักชูรี', provenance: 'Market Estimate' },
  { name: 'Creed', origin: 'Global', tier: 'Luxury', priceMin: 9500, priceMax: 16500, category: 'Perfume', editorial: 9.5, channels: 'Siam Paragon, Emporium, Gaysorn', signature: 'อัลตร้านิชระดับตำนาน (Aventus, Silver Mountain Water)', provenance: 'Market Estimate' },
  { name: 'Maison Francis Kurkdjian', origin: 'Global', tier: 'Luxury', priceMin: 4200, priceMax: 15000, category: 'Both', editorial: 9.8, channels: 'Siam Paragon, escentials', signature: 'Baccarat Rouge 540 และคอลเลกชันเทียนหอมฝรั่งเศสระดับไฮเอนด์', provenance: 'Market Estimate' },
  { name: 'Gucci', origin: 'Global', tier: 'Luxury', priceMin: 3600, priceMax: 12000, category: 'Perfume', editorial: 9.0, channels: 'Sephora TH, Siam Paragon, Eveandboy', signature: 'Flora และ The Alchemist\'s Garden คอลเลกชันขวดลายพฤกษศาสตร์', provenance: 'Market Estimate' },
  { name: 'Hermès', origin: 'Global', tier: 'Luxury', priceMin: 4200, priceMax: 11000, category: 'Both', editorial: 9.7, channels: 'Siam Paragon, Central Embassy', signature: 'Terre d\'Hermès, Un Jardin และเทียนพอร์ซเลนแต่งบ้าน', provenance: 'Market Estimate' },
  { name: 'Chloé', origin: 'Global', tier: 'Luxury', priceMin: 3200, priceMax: 6800, category: 'Perfume', editorial: 8.8, channels: 'Sephora TH, Eveandboy, Central', signature: 'กุหลาบสะอาดยอดฮิตตลอดกาลในกลุ่มผู้หญิงไทย', provenance: 'Market Estimate' },
  { name: 'Narciso Rodriguez', origin: 'Global', tier: 'Luxury', priceMin: 2900, priceMax: 5800, category: 'Perfume', editorial: 8.7, channels: 'Sephora TH, Eveandboy, Central', signature: 'กลิ่นมัสก์สะอาดมินิมอล (For Her, Pure Musc) ขายดีในไทย', provenance: 'Market Estimate' },
  { name: 'Guerlain', origin: 'Global', tier: 'Luxury', priceMin: 3900, priceMax: 13500, category: 'Both', editorial: 9.5, channels: 'Central Chidlom/Ladprao, Siam Paragon', signature: 'Aqua Allegoria และ L\'Art & La Matière พร้อมเทียนหอมหรู', provenance: 'Market Estimate' },
  { name: 'Kilian Paris', origin: 'Global', tier: 'Luxury', priceMin: 8500, priceMax: 14500, category: 'Perfume', editorial: 9.5, channels: 'Central Embassy, Siam Paragon', signature: 'นิชลักชูรีสาย Gourmand/Boozy (Angels\' Share, Good Girl Gone Bad)', provenance: 'Market Estimate' },
  { name: 'Frédéric Malle', origin: 'Global', tier: 'Luxury', priceMin: 4500, priceMax: 13000, category: 'Both', editorial: 9.7, channels: 'Central Embassy, Siam Paragon', signature: 'สำนักพิมพ์น้ำหอม (Portrait of a Lady) และเทียน/Rubber Incense', provenance: 'Market Estimate' },
  { name: 'Initio Parfums Privés', origin: 'Global', tier: 'Luxury', priceMin: 9500, priceMax: 13500, category: 'Perfume', editorial: 9.3, channels: 'Central Online, Luxury Counters', signature: 'นิชกลิ่นเข้มข้นฟุ้งกระจายสูง (Oud for Greatness, Side Effect)', provenance: 'Market Estimate' },
  { name: 'Parfums de Marly', origin: 'Global', tier: 'Luxury', priceMin: 8900, priceMax: 13500, category: 'Perfume', editorial: 9.4, channels: 'Central Online, Luxury Counters', signature: 'นิชฝรั่งเศสขวดไอคอนิก (Delina, Layton) นิยมสูงในตลาดลักชูรีไทย', provenance: 'Market Estimate' },
  { name: 'Nishane', origin: 'Global', tier: 'Luxury', priceMin: 6500, priceMax: 11500, category: 'Perfume', editorial: 9.2, channels: 'Central Online, Niche Counters', signature: 'Extrait de Parfum ความเข้มข้นสูงจากอิสตันบูล (Hacivat, Ani)', provenance: 'Market Estimate' },
  { name: 'Xerjoff', origin: 'Global', tier: 'Luxury', priceMin: 7500, priceMax: 15000, category: 'Perfume', editorial: 9.4, channels: 'EmQuartier, Emporium', signature: 'อัลตร้านิชอิตาลี (Naxos, Erba Pura) กล่องหนังหรูหรา', provenance: 'Market Estimate' },
  { name: 'Matiere Premiere', origin: 'Global', tier: 'Luxury', priceMin: 6800, priceMax: 9800, category: 'Perfume', editorial: 9.3, channels: 'escentials Siam Paragon, Emsphere', signature: 'ชูวัตถุดิบธรรมชาติเดี่ยวความเข้มข้นสูง (Santal Austral, Radical Rose)', provenance: 'Market Estimate' },
  { name: 'Amouage', origin: 'Global', tier: 'Luxury', priceMin: 9800, priceMax: 16000, category: 'Perfume', editorial: 9.6, channels: 'escentials Siam Paragon, EmQuartier', signature: 'อัลตร้าลักชูรีจากโอมาน เด่นกำยาน มดยอบ และความซับซ้อนสูง', provenance: 'Market Estimate' },
  { name: 'Björk and Berries', origin: 'Global', tier: 'Luxury', priceMin: 2200, priceMax: 5400, category: 'Both', editorial: 8.9, channels: 'escentials Siam Paragon', signature: 'นิชออร์แกนิกจากสวีเดน เทียนหอมและน้ำหอมกลิ่นป่าสแกนดิเนเวีย', provenance: 'Market Estimate' },
  { name: 'Van Cleef & Arpels', origin: 'Global', tier: 'Luxury', priceMin: 5800, priceMax: 7900, category: 'Perfume', editorial: 9.1, channels: 'escentials Siam Paragon', signature: 'Collection Extraordinaire (Santal Blanc, Orchidée Vanille)', provenance: 'Market Estimate' },
  { name: 'Kayali', origin: 'Global', tier: 'Luxury', priceMin: 1450, priceMax: 4900, category: 'Perfume', editorial: 8.2, channels: 'Sephora Thailand', signature: 'น้ำหอมแนว Gourmand/Vanilla ที่เน้นการ Layering ยอดฮิตใน Sephora', provenance: 'Market Estimate' },
  { name: 'L\'Occitane en Provence', origin: 'Global', tier: 'Niche', priceMin: 1100, priceMax: 2400, category: 'Both', editorial: 8.1, channels: 'Siam Paragon, Central Embassy, Malls', signature: 'พฤกษชาติจากโพรวองซ์ กลิ่นลาเวนเดอร์และเวอร์บีน่า', provenance: 'Market Estimate' },
  { name: 'Rituals', origin: 'Global', tier: 'Mid / Modern Trade', priceMin: 850, priceMax: 1950, category: 'Home Fragrance', editorial: 8.0, channels: 'CentralwOrld, EmSphere', signature: 'Home Ritual สไตล์ยุโรป-ตะวันออก เด่นก้านไม้หอมและเซตของขวัญ', provenance: 'Market Estimate' },
  { name: 'Zara Home', origin: 'Global', tier: 'Mid / Modern Trade', priceMin: 690, priceMax: 1790, category: 'Home Fragrance', editorial: 7.9, channels: 'Paragon, CentralwOrld, EmQuartier', signature: 'ก้านไม้หอม เทียน และสเปรย์แต่งบ้านดีไซน์ยุโรปร่วมสมัย', provenance: 'Market Estimate' },
  { name: 'Bath & Body Works', origin: 'Global', tier: 'Mid / Modern Trade', priceMin: 550, priceMax: 1490, category: 'Both', editorial: 6.2, channels: 'CentralwOrld, ICONSIAM, Rama IX', signature: 'เทียน 3 ไส้กลิ่นฟุ้งแรงและโปรโมชันลดราคาบ่อย', provenance: 'Market Estimate' },
  { name: 'Yankee Candle', origin: 'Global', tier: 'Mid / Modern Trade', priceMin: 690, priceMax: 1590, category: 'Home Fragrance', editorial: 5.8, channels: 'Central Home, Specialty Shops', signature: 'เทียนหอมโหลแก้วสไตล์อเมริกัน กลิ่นชัดจุดได้นาน', provenance: 'Market Estimate' },
  { name: 'IKEA', origin: 'Global', tier: 'Mass', priceMin: 49, priceMax: 299, category: 'Home Fragrance', editorial: 5.4, channels: 'IKEA Bangna, Bang Yai, Emsphere', signature: 'เทียนหอมสแกนดิเนเวียราคาประหยัด ซื้อพ่วงของแต่งบ้าน', provenance: 'Market Estimate' },
  { name: 'Glade', origin: 'Global', tier: 'Mass', priceMin: 65, priceMax: 189, category: 'Home Fragrance', editorial: 2.8, channels: '7-Eleven, Tops, Big C, Lotus\'s', signature: 'สเปรย์อัตโนมัติ เจล และก้านไม้ระดับแมสซูเปอร์มาร์เก็ต', provenance: 'Market Estimate' },
  { name: 'Ambi Pur', origin: 'Global', tier: 'Mass', priceMin: 79, priceMax: 219, category: 'Home Fragrance', editorial: 2.9, channels: '7-Eleven, Tops, Big C, Lotus\'s', signature: 'เด่นกลุ่มดับกลิ่นและน้ำหอมปรับอากาศรถยนต์ระดับแมส', provenance: 'Market Estimate' },
];

// Shared summary helper so Page 1 (Frameworks) and Page 3 (Comparison) stay 100% in sync
window.getBrandsSummary = function () {
  const db = window.TH_BRANDS_DB || [];
  const byOrigin = { Thai: 0, Asia: 0, Global: 0 };
  const byTier = { Mass: 0, 'Entry SME': 0, 'Mid / Modern Trade': 0, Niche: 0, Luxury: 0 };
  const byCategory = { 'Home Fragrance': 0, Perfume: 0, Both: 0 };
  for (const b of db) {
    if (byOrigin[b.origin] !== undefined) byOrigin[b.origin]++;
    if (byTier[b.tier] !== undefined) byTier[b.tier]++;
    if (byCategory[b.category] !== undefined) byCategory[b.category]++;
  }
  return { total: db.length, byOrigin, byTier, byCategory };
};

// Render 100-Brand Charts & Interactive Explorer (when present on comparison.html)
(function initBrandsExplorer() {
  const db = window.TH_BRANDS_DB || [];
  const tbody = document.getElementById('brandsDbBody');
  if (!tbody || !db.length) return;

  const TIERS = ['Mass', 'Entry SME', 'Mid / Modern Trade', 'Niche', 'Luxury'];

  // 1. Stacked Bar Chart: Brand Count by Tier x Origin
  const tierEl = document.getElementById('brandTierOriginChart');
  if (tierEl && typeof Chart !== 'undefined') {
    const countBy = (origin) => TIERS.map((t) => db.filter((b) => b.tier === t && b.origin === origin).length);
    new Chart(tierEl.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Mass (<฿300)', 'Entry SME (฿300–449)', 'Mid / Modern (฿450–1,599)', 'Niche (฿1.6k–2.5k)', 'Luxury (฿2.5k+)'],
        datasets: [
          { label: `Thai Brands (${db.filter(b => b.origin === 'Thai').length})`, data: countBy('Thai'), backgroundColor: '#059669', borderRadius: 4 },
          { label: `Asia KR/JP (${db.filter(b => b.origin === 'Asia').length})`, data: countBy('Asia'), backgroundColor: '#f472b6', borderRadius: 4 },
          { label: `Global / Western (${db.filter(b => b.origin === 'Global').length})`, data: countBy('Global'), backgroundColor: '#1e1b4b', borderRadius: 4 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } } },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, beginAtZero: true, grid: { color: 'rgba(30, 27, 75, 0.08)' }, title: { display: true, text: 'จำนวนแบรนด์ (จาก 100)' } },
        },
      },
    });
  }

  // 2. Full 100-Brand Landscape Scatter Plot
  const scatterEl = document.getElementById('allBrandsScatterChart');
  if (scatterEl && typeof Chart !== 'undefined') {
    const toPoint = (b) => ({
      x: Math.min(8000, Math.round((b.priceMin + b.priceMax) / 2)),
      y: b.editorial,
      raw: b,
    });
    new Chart(scatterEl.getContext('2d'), {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Soulmet (Now & Target ฿690)',
            data: [
              { x: 340, y: 6.8, raw: { name: 'Soulmet (ปัจจุบัน)', priceMin: 290, priceMax: 390, tier: 'Entry SME' } },
              { x: 690, y: 8.2, raw: { name: 'Soulmet (Target White Space)', priceMin: 590, priceMax: 890, tier: 'Target Mid-SME' } },
            ],
            backgroundColor: '#f59e0b',
            borderColor: '#1e1b4b',
            borderWidth: 2,
            pointRadius: 9,
          },
          {
            label: `Thai Brands อื่นๆ (${db.filter(b => b.origin === 'Thai' && !b.highlight).length})`,
            data: db.filter((b) => b.origin === 'Thai' && !b.highlight).map(toPoint),
            backgroundColor: 'rgba(14, 165, 233, 0.75)',
            pointRadius: 5.5,
          },
          {
            label: `Asia KR/JP (${db.filter(b => b.origin === 'Asia').length})`,
            data: db.filter((b) => b.origin === 'Asia').map(toPoint),
            backgroundColor: 'rgba(244, 114, 182, 0.92)',
            pointRadius: 5.5,
          },
          {
            label: `Global / Western (${db.filter(b => b.origin === 'Global').length})`,
            data: db.filter((b) => b.origin === 'Global').map(toPoint),
            backgroundColor: 'rgba(30, 27, 75, 0.70)',
            pointRadius: 5.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: 10 } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const b = ctx.raw.raw;
                return `${b.name} (${b.tier}) · ฿${b.priceMin.toLocaleString()}–฿${b.priceMax.toLocaleString()} · Editorial ${ctx.parsed.y}/10`;
              },
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: 8200,
            grid: { color: 'rgba(30, 27, 75, 0.08)' },
            title: { display: true, text: 'ราคาเฉลี่ยโดยประมาณ (THB — Capped ที่ ฿8,000 เพื่อให้อ่านง่าย)' },
            ticks: { callback: (v) => `฿${v}` },
          },
          y: {
            min: 2,
            max: 10.4,
            grid: { color: 'rgba(30, 27, 75, 0.08)' },
            title: { display: true, text: 'Functional (2) → Design / Luxury Editorial (10)' },
          },
        },
      },
    });
  }

  // 3. Interactive Filterable & Searchable Table
  let activeOrigin = 'All';
  let activeTier = 'All';
  let activeCat = 'All';
  let sortMode = 'price_asc';
  const searchEl = document.getElementById('brandSearch');
  const sortEl = document.getElementById('brandSort');
  const countEl = document.getElementById('brandCountLabel');

  function renderRows() {
    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
    let list = db.filter((b) => {
      if (activeOrigin !== 'All' && b.origin !== activeOrigin) return false;
      if (activeTier !== 'All' && b.tier !== activeTier) return false;
      if (activeCat !== 'All' && b.category !== activeCat) return false;
      if (q) {
        const hay = `${b.name} ${b.origin} ${b.tier} ${b.category} ${b.channels} ${b.signature}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'price_asc') list.sort((a, b) => a.priceMin - b.priceMin);
    if (sortMode === 'price_desc') list.sort((a, b) => b.priceMax - a.priceMax);
    if (sortMode === 'editorial_desc') list.sort((a, b) => b.editorial - a.editorial);

    if (countEl) countEl.textContent = `แสดง ${list.length} จาก ${db.length} แบรนด์`;

    tbody.innerHTML = list.map((b, idx) => `
      <tr class="${b.highlight ? 'bg-[#059669]/12 font-medium' : 'hover:bg-[#fff6ec]/80'}">
        <td class="p-3.5 text-[var(--muted)]">${idx + 1}</td>
        <td class="p-3.5 font-semibold ${b.highlight ? 'text-[#059669]' : 'text-[#1e1b4b]'}">${b.name}</td>
        <td class="p-3.5">${b.origin}</td>
        <td class="p-3.5"><span class="px-2 py-0.5 rounded-full bg-[#f5ecff] text-[#1e1b4b]">${b.tier}</span></td>
        <td class="p-3.5 tabular-nums font-medium text-[#1e1b4b]">฿${b.priceMin.toLocaleString()}–฿${b.priceMax.toLocaleString()}</td>
        <td class="p-3.5">${b.category}</td>
        <td class="p-3.5">${b.channels}</td>
        <td class="p-3.5 text-[var(--muted)]">${b.signature}</td>
        <td class="p-3.5"><span class="px-2 py-0.5 rounded-full ${b.provenance === 'Verified' ? 'badge-verified' : 'badge-assumption'}">${b.provenance}</span>${b.source ? `<div class="mt-1 text-[11px]"><a href="${b.source}" target="_blank" rel="noopener noreferrer" class="underline text-[#7c3aed]" aria-label="แหล่งอ้างอิงของ ${b.name}">แหล่งที่มา ↗</a>${b.checkedAt ? ` · ${b.checkedAt}` : ''}</div>` : ''}</td>
      </tr>
    `).join('');
  }

  function bindPills(selector, setter) {
    const btns = Array.from(document.querySelectorAll(selector));
    btns.forEach((btn) => btn.addEventListener('click', () => {
      setter(btn.dataset.val);
      btns.forEach((x) => {
        x.className = x === btn
          ? `${selector.slice(1)} px-3 py-1 rounded-full bg-[#1e1b4b] text-[#fff6ec] font-medium`
          : `${selector.slice(1)} px-3 py-1 rounded-full border border-[var(--border)] bg-[#ffffff] text-[var(--muted)] hover:text-[#1e1b4b]`;
      });
      renderRows();
    }));
  }

  bindPills('.origin-pill', (v) => { activeOrigin = v; });
  bindPills('.tier-pill', (v) => { activeTier = v; });
  bindPills('.cat-pill', (v) => { activeCat = v; });
  if (searchEl) searchEl.addEventListener('input', renderRows);
  if (sortEl) sortEl.addEventListener('change', () => { sortMode = sortEl.value; renderRows(); });

  renderRows();
})();
