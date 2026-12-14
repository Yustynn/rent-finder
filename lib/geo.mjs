import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GEO_CACHE_PATH = path.join(ROOT, 'data', 'geo_cache.json');

// Multi-city landmarks & map defaults
export const CITY_META = {
  'chiang-mai': {
    name: 'Chiang Mai, TH',
    center: [18.795, 98.985],
    zoom: 12,
    defaultCurrency: 'THB',
    defaultLandmark: '4seas',
    nominatimQuerySuffix: 'Chiang Mai, Thailand',
    bbox: { minLat: 18.55, maxLat: 19.05, minLng: 98.80, maxLng: 99.20 }
  },
  'da-nang': {
    name: 'Da Nang, VN',
    center: [16.052, 108.238],
    zoom: 13,
    defaultCurrency: 'VND',
    defaultLandmark: 'ace-coworking',
    nominatimQuerySuffix: 'Da Nang, Vietnam',
    bbox: { minLat: 15.90, maxLat: 16.22, minLng: 108.05, maxLng: 108.35 }
  },
  'bali': {
    name: 'Bali, ID',
    center: [-8.650, 115.175],
    zoom: 11,
    defaultCurrency: 'IDR',
    defaultLandmark: 'canggu',
    nominatimQuerySuffix: 'Bali, Indonesia',
    bbox: { minLat: -8.86, maxLat: -8.06, minLng: 114.43, maxLng: 115.72 }
  },
  'osaka': {
    name: 'Osaka, JP',
    center: [34.682, 135.502],
    zoom: 13,
    defaultCurrency: 'JPY',
    defaultLandmark: 'namba',
    nominatimQuerySuffix: 'Osaka, Japan',
    bbox: { minLat: 34.45, maxLat: 34.90, minLng: 135.30, maxLng: 135.75 }
  }
};

export const CITY_LANDMARKS = {
  'chiang-mai': [
    { id: '4seas', name: '4Seas (Nimman)', lat: 18.7988, lng: 98.9672, default: true },
    { id: 'maya', name: 'Maya Mall', lat: 18.8025, lng: 98.9675 },
    { id: 'oldcity', name: 'Old City (Center)', lat: 18.7883, lng: 98.9853 },
    { id: 'cmu', name: 'CMU Front Gate', lat: 18.8074, lng: 98.9548 }
  ],
  'da-nang': [
    { id: 'ace-coworking', name: 'ACE Coworking (My An)', lat: 16.0404, lng: 108.2429, default: true },
    { id: 'an-thuong', name: 'An Thuong / My Khe Beach', lat: 16.0528, lng: 108.2454 },
    { id: 'dragon-bridge', name: 'Dragon Bridge / Han River', lat: 16.0611, lng: 108.2275 },
    { id: 'son-tra', name: 'Son Tra / Pham Van Dong', lat: 16.0715, lng: 108.2450 },
    { id: 'hai-chau', name: 'Hai Chau (City Center)', lat: 16.0678, lng: 108.2208 }
  ],
  'bali': [
    { id: 'canggu', name: 'Canggu (Batu Bolong)', lat: -8.6536, lng: 115.1333, default: true },
    { id: 'ubud', name: 'Ubud Center', lat: -8.5069, lng: 115.2625 },
    { id: 'seminyak', name: 'Seminyak / Petitenget', lat: -8.6852, lng: 115.1585 },
    { id: 'uluwatu', name: 'Uluwatu / Bingin', lat: -8.8115, lng: 115.1155 }
  ],
  'osaka': [
    { id: 'namba', name: 'Namba / Dotonbori', lat: 34.6669, lng: 135.5013, default: true },
    { id: 'umeda', name: 'Umeda / Osaka Station', lat: 34.7025, lng: 135.4959 },
    { id: 'shinsaibashi', name: 'Shinsaibashi / Horie', lat: 34.6751, lng: 135.5001 },
    { id: 'honmachi', name: 'Honmachi / Nakanoshima', lat: 34.6820, lng: 135.5008 },
    { id: 'tennoji', name: 'Tennoji / Abeno', lat: 34.6475, lng: 135.5133 }
  ]
};

const KNOWN_PLACES = {
  'chiang-mai': [
    { keys: ['one plus suandok', 'one plus suan dok', 'วันพลัส สวนดอก'], lat: 18.7907, lng: 98.9722, precision: 'exact', area: 'Suandok / Nimman South' },
    { keys: ['the canale condo', 'canale condo', 'คาแนล คอนโด'], lat: 18.8260, lng: 99.0108, precision: 'exact', area: 'Ruamchok / Meechok' },
    { keys: ['thanawal village', 'thanawan village', 'ธนาวัลย์'], lat: 18.8228, lng: 99.0132, precision: 'exact', area: 'Meechok Intersection' },
    { keys: ['sinvatin', 'tonpao', 'ต้นเปา'], lat: 18.7795, lng: 99.0645, precision: 'approx', radiusM: 1200, area: 'Ton Pao / San Kamphaeng' },
    { keys: ['cm garden condo', 'ซีเอ็ม การ์เด้น'], lat: 18.7545, lng: 98.9585, precision: 'exact', area: 'Mae Hia / Hang Dong' },
    { keys: ['the nimmana', 'นิมมานา'], lat: 18.7985, lng: 98.9668, precision: 'exact', area: 'Nimman' },
    { keys: ['nakorn ping condo', 'nakornping condo', 'นครพิงค์ คอนโด'], lat: 18.8035, lng: 98.9735, precision: 'exact', area: 'Huay Kaew / Santitham' },
    { keys: ['the base height', 'base height chiangmai', 'เดอะ เบส ไฮท์'], lat: 18.7964, lng: 99.0085, precision: 'exact', area: 'Kaew Nawarat / Wat Ket' },
    { keys: ['punna oasis 2', 'punna oasis', 'ปันนา โอเอซิส'], lat: 18.8002, lng: 99.0205, precision: 'exact', area: 'Nong Pa Khrang / Central Festival' },
    { keys: ['the astra sky river', 'astra sky river', 'ดิ แอสตร้า สกาย ริเวอร์'], lat: 18.7805, lng: 99.0005, precision: 'exact', area: 'Chang Klan / Night Bazaar' },
    { keys: ['the astra', 'astra condo', 'ดิ แอสตร้า'], lat: 18.7825, lng: 99.0001, precision: 'exact', area: 'Chang Klan / Night Bazaar' },
    { keys: ['dcondo ping', 'ดีคอนโด ปิง'], lat: 18.8087, lng: 99.0185, precision: 'exact', area: 'Fa Ham / Central Festival' },
    { keys: ['dcondo sign', 'd condo sign', 'ดีคอนโด ซายน์'], lat: 18.8077, lng: 99.0180, precision: 'exact', area: 'Fa Ham / Central Festival' },
    { keys: ['dcondo nim', 'ดีคอนโด นิม'], lat: 18.8065, lng: 99.0176, precision: 'exact', area: 'Fa Ham / Central Festival' },
    { keys: ['play condo', 'play condominium', 'เพลย์ คอนโด'], lat: 18.8034, lng: 98.9679, precision: 'exact', area: 'Huay Kaew / Maya' },
    { keys: ['hillside 4', 'hillside condo 4', 'ฮิลล์ไซด์ 4'], lat: 18.8012, lng: 98.9702, precision: 'exact', area: 'Huay Kaew / Nimman' },
    { keys: ['hillside 3', 'hillside condo 3'], lat: 18.7982, lng: 98.9676, precision: 'exact', area: 'Nimman' },
    { keys: ['hillside 2', 'hillside condo 2'], lat: 18.7975, lng: 98.9690, precision: 'exact', area: 'Nimman / Huay Kaew' },
    { keys: ['srithana 2', 'srithana condo 2'], lat: 18.7995, lng: 98.9725, precision: 'exact', area: 'Sirimangkalajarn / Nimman' },
    { keys: ['srithana 1', 'srithana condo 1'], lat: 18.8002, lng: 98.9720, precision: 'exact', area: 'Huay Kaew / Nimman' },
    { keys: ['pansook', 'pan sook'], lat: 18.7990, lng: 98.9735, precision: 'exact', area: 'Huay Kaew / Nimman' },
    { keys: ['viang ping mansion'], lat: 18.8018, lng: 98.9718, precision: 'exact', area: 'Huay Kaew / Santitham' },
    { keys: ['the unique nimman', 'unique condo'], lat: 18.7966, lng: 98.9685, precision: 'exact', area: 'Nimman' },
    { keys: ['liv@nimman', 'liv at nimman'], lat: 18.7979, lng: 98.9688, precision: 'exact', area: 'Nimman' },
    { keys: ['pt residence', 'พีที เรสซิเดนซ์'], lat: 18.7896, lng: 98.9571, precision: 'exact', area: 'Suthep / CMU' },
    { keys: ['golden town ruamchok', 'โกลเด้น ทาวน์ รวมโชค'], lat: 18.8245, lng: 99.0125, precision: 'exact', area: 'Ruamchok / Meechok' },
    { keys: ['the celio', 'เดอะ ซีลิโอ'], lat: 18.7225, lng: 98.9625, precision: 'exact', area: 'Hang Dong / San Phak Wan' },
    { keys: ['the furesto', 'ฟูเรสโต้'], lat: 18.7652, lng: 99.0785, precision: 'exact', area: 'San Kamphaeng' },
    { keys: ['don kaew village', 'ดอนแก้ว', 'mae sa, mae rim'], lat: 18.8755, lng: 98.9655, precision: 'exact', area: 'Mae Rim / Don Kaew' },
    { keys: ['supalai monte', 'ศุภาลัย มอนเต้'], lat: 18.8030, lng: 99.0155, precision: 'exact', area: 'Wat Ket / Central Festival' },
    { keys: ['escent', 'escent ville', 'escent parkville', 'escent chiangmai'], lat: 18.8058, lng: 99.0195, precision: 'exact', area: 'Central Festival' },
    { keys: ['the next jedyod', 'next jedyod'], lat: 18.8115, lng: 98.9720, precision: 'exact', area: 'Jed Yod' },
    { keys: ['chomdoi condo', 'chom doi condo'], lat: 18.8045, lng: 98.9585, precision: 'exact', area: 'Canal Rd / Suthep' },
    { keys: ['my hip condo', 'มายฮิป คอนโด'], lat: 18.8038, lng: 99.0202, precision: 'exact', area: 'Chiang Mai Business Park' },
    { keys: ['nimman', 'nimmanhaemin', 'นิมมาน', 'sirimangkalajarn'], lat: 18.7980, lng: 98.9685, precision: 'approx', radiusM: 650, area: 'Nimman' },
    { keys: ['santitham', 'สันติธรรม'], lat: 18.8035, lng: 98.9795, precision: 'approx', radiusM: 750, area: 'Santitham' },
    { keys: ['jed yod', 'jedyod', 'เจ็ดยอด'], lat: 18.8125, lng: 98.9725, precision: 'approx', radiusM: 900, area: 'Jed Yod' },
    { keys: ['suandok', 'suan dok', 'สวนดอก'], lat: 18.7895, lng: 98.9735, precision: 'approx', radiusM: 650, area: 'Suandok' },
    { keys: ['suthep', 'wat umong', 'หลังมช', 'cmu', 'สุเทพ'], lat: 18.7910, lng: 98.9545, precision: 'approx', radiusM: 1100, area: 'Suthep / Behind CMU' },
    { keys: ['old city', 'old town', 'คูเมือง', 'tha phae', 'wat phra singh'], lat: 18.7883, lng: 98.9853, precision: 'approx', radiusM: 900, area: 'Old City' },
    { keys: ['chang phueak', 'ช้างเผือก'], lat: 18.8145, lng: 98.9835, precision: 'approx', radiusM: 1200, area: 'Chang Phueak' },
    { keys: ['chang klan', 'night bazaar', 'ช้างคลาน'], lat: 18.7825, lng: 98.9995, precision: 'approx', radiusM: 900, area: 'Chang Klan' },
    { keys: ['wat ket', 'วัดเกต', 'riverside'], lat: 18.7935, lng: 99.0055, precision: 'approx', radiusM: 950, area: 'Wat Ket / Riverside' },
    { keys: ['central festival', 'fa ham', 'ฟ้าฮ่าม', 'เซ็นทรัลเฟส'], lat: 18.8070, lng: 99.0180, precision: 'approx', radiusM: 1000, area: 'Central Festival / Fa Ham' },
    { keys: ['ruamchok', 'meechok', 'รวมโชค', 'มีโชค'], lat: 18.8235, lng: 99.0115, precision: 'approx', radiusM: 1200, area: 'Ruamchok / Meechok' },
    { keys: ['hang dong', 'หางดง', 'san phak wan', 'สันผักหวาน'], lat: 18.7185, lng: 98.9565, precision: 'approx', radiusM: 2200, area: 'Hang Dong' },
    { keys: ['san kamphaeng', 'sankhumpang', 'สันกำแพง'], lat: 18.7650, lng: 99.0750, precision: 'approx', radiusM: 2500, area: 'San Kamphaeng' },
    { keys: ['mae rim', 'แม่ริม'], lat: 18.9050, lng: 98.9480, precision: 'approx', radiusM: 2800, area: 'Mae Rim' },
    { keys: ['sansai', 'san sai', 'สันทราย'], lat: 18.8420, lng: 99.0420, precision: 'approx', radiusM: 2500, area: 'San Sai' },
    { keys: ['saraphi', 'สารภี'], lat: 18.7250, lng: 99.0350, precision: 'approx', radiusM: 2200, area: 'Saraphi' },
    { keys: ['nong hoi', 'หนองหอย'], lat: 18.7600, lng: 99.0050, precision: 'approx', radiusM: 1200, area: 'Nong Hoi' },
    { keys: ['hai ya', 'หายยา', 'wua lai'], lat: 18.7770, lng: 98.9830, precision: 'approx', radiusM: 800, area: 'Hai Ya' },
    { keys: ['pa daet', 'ป่าแดด'], lat: 18.7580, lng: 98.9780, precision: 'approx', radiusM: 1300, area: 'Pa Daet' },
    { keys: ['mae hia', 'แม่เหียะ'], lat: 18.7540, lng: 98.9480, precision: 'approx', radiusM: 1500, area: 'Mae Hia' }
  ],
  'da-nang': [
    // Exact well-known Da Nang apartment buildings / complexes
    { keys: ['monarchy', 'the monarchy'], lat: 16.0583, lng: 108.2345, precision: 'exact', area: 'An Hai Tay / Han River' },
    { keys: ['hiyori', 'hiyori garden'], lat: 16.0628, lng: 108.2368, precision: 'exact', area: 'Son Tra / Vo Van Kiet' },
    { keys: ['azura', 'azura danang'], lat: 16.0717, lng: 108.2314, precision: 'exact', area: 'An Hai Bac / Han River Bridge' },
    { keys: ['altara', 'altara suites'], lat: 16.0725, lng: 108.2458, precision: 'exact', area: 'Phuoc My / My Khe Beach' },
    { keys: ['four points', 'wyndham soleil', 'soleil'], lat: 16.0695, lng: 108.2454, precision: 'exact', area: 'Pham Van Dong / My Khe Beach' },
    { keys: ['the sang', 'the sang residence'], lat: 16.0405, lng: 108.2498, precision: 'exact', area: 'Khue My / My Khe South' },
    { keys: ['the filmore', 'filmore'], lat: 16.0548, lng: 108.2255, precision: 'exact', area: 'Hai Chau / Bach Dang' },
    { keys: ['f-home', 'fhome', 'f home'], lat: 16.0772, lng: 108.2212, precision: 'exact', area: 'Hai Chau / Ly Thuong Kiet' },
    { keys: ['indochina riverside', 'indochina tower'], lat: 16.0706, lng: 108.2248, precision: 'exact', area: 'Hai Chau / Bach Dang' },
    { keys: ['blooming tower'], lat: 16.0885, lng: 108.2218, precision: 'exact', area: 'Thuan Phuoc / Hai Chau' },
    { keys: ['risemount', 'risemount apartment'], lat: 16.0845, lng: 108.2238, precision: 'exact', area: 'Hai Chau / Han River' },
    { keys: ['homer', 'sun symphony', 'sun cosmo', 'cosmo'], lat: 16.0492, lng: 108.2328, precision: 'exact', area: 'Tran Thi Ly / My An' },
    { keys: ['euro village', 'làng châu âu'], lat: 16.0535, lng: 108.2325, precision: 'exact', area: 'An Hai Tay / Han River' },
    { keys: ['fpt plaza', 'fpt city'], lat: 15.9785, lng: 108.2615, precision: 'exact', area: 'Hoa Hai / FPT City' },
    { keys: ['muong thanh', 'mường thanh'], lat: 16.0530, lng: 108.2470, precision: 'exact', area: 'My An / My Khe Beach' },
    { keys: ['peninsula danang', 'peninsula da nang'], lat: 16.0910, lng: 108.2345, precision: 'exact', area: 'Son Tra / Han River' },
    { keys: ['ori garden', 'the ori garden'], lat: 16.1045, lng: 108.1355, precision: 'exact', area: 'Lien Chieu' },
    { keys: ['son tra ocean view'], lat: 16.0948, lng: 108.2415, precision: 'exact', area: 'Son Tra / Man Thai' },
    { keys: ['sam towers', 'sam tower'], lat: 16.0775, lng: 108.2242, precision: 'exact', area: 'Hai Chau / Nhu Nguyet' },
    { keys: ['sun ponte'], lat: 16.0598, lng: 108.2325, precision: 'exact', area: 'Son Tra / Dragon Bridge' },
    { keys: ['ace coworking'], lat: 16.0404, lng: 108.2429, precision: 'exact', area: 'My An / 12 Tran Van Du' },
    { keys: ['masterise rivera', 'masteri rivera', 'masteri residence', 'masteri'], lat: 16.0398, lng: 108.2255, precision: 'approx', radiusM: 450, area: 'Hai Chau / Quy My (Masteri)' },
    { keys: ['panoma', 'sun cosmo'], lat: 16.0492, lng: 108.2328, precision: 'exact', area: 'Tran Thi Ly / My An' },
    { keys: ['sun symphony'], lat: 16.0825, lng: 108.2305, precision: 'exact', area: 'Son Tra / Tran Hung Dao' },

    // Specific My An / An Thuong / Bac My An streets near ACE Coworking
    { keys: ['tran van du'], lat: 16.0412, lng: 108.2442, precision: 'approx', radiusM: 450, area: 'My An / Tran Van Du' },
    { keys: ['nguyen van thoai'], lat: 16.0558, lng: 108.2425, precision: 'approx', radiusM: 650, area: 'My An / Nguyen Van Thoai' },
    { keys: ['phan tu'], lat: 16.0488, lng: 108.2448, precision: 'approx', radiusM: 450, area: 'An Thuong / Phan Tu' },
    { keys: ['ba huyen thanh quan'], lat: 16.0472, lng: 108.2452, precision: 'approx', radiusM: 450, area: 'My An / Ba Huyen Thanh Quan' },
    { keys: ['che lan vien'], lat: 16.0458, lng: 108.2455, precision: 'approx', radiusM: 450, area: 'My An / Che Lan Vien' },
    { keys: ['chau thi vinh te'], lat: 16.0502, lng: 108.2422, precision: 'approx', radiusM: 450, area: 'My An / Chau Thi Vinh Te' },
    { keys: ['mai thuc lan'], lat: 16.0532, lng: 108.2442, precision: 'approx', radiusM: 450, area: 'An Thuong / Mai Thuc Lan' },
    { keys: ['do ba'], lat: 16.0512, lng: 108.2455, precision: 'approx', radiusM: 450, area: 'An Thuong / Do Ba' },
    { keys: ['le quang dao'], lat: 16.0528, lng: 108.2462, precision: 'approx', radiusM: 450, area: 'An Thuong / Le Quang Dao' },
    { keys: ['my da dong'], lat: 16.0462, lng: 108.2428, precision: 'approx', radiusM: 550, area: 'My An / My Da Dong' },
    { keys: ['le van huu'], lat: 16.0435, lng: 108.2435, precision: 'approx', radiusM: 600, area: 'My An / Le Van Huu' },
    { keys: ['nam viet a', 'doan khue', 'nghiem xuan yem'], lat: 16.0338, lng: 108.2438, precision: 'approx', radiusM: 850, area: 'Khue My / Nam Viet A' },
    { keys: ['ho nghinh'], lat: 16.0665, lng: 108.2442, precision: 'approx', radiusM: 650, area: 'Phuoc My / Ho Nghinh' },
    { keys: ['ha bong'], lat: 16.0652, lng: 108.2452, precision: 'approx', radiusM: 500, area: 'Phuoc My / Ha Bong' },
    { keys: ['duong dinh nghe'], lat: 16.0695, lng: 108.2412, precision: 'approx', radiusM: 650, area: 'Phuoc My / Duong Dinh Nghe' },
    { keys: ['le thuoc'], lat: 16.0642, lng: 108.2445, precision: 'approx', radiusM: 500, area: 'Phuoc My / Le Thuoc' },
    { keys: ['binh minh', 'dong da', 'trung nu vuong'], lat: 16.0635, lng: 108.2215, precision: 'approx', radiusM: 900, area: 'Hai Chau Center' },
    { keys: ['hoa minh', 'hoa khanh', 'nguyen tat thanh'], lat: 16.0715, lng: 108.1655, precision: 'approx', radiusM: 1600, area: 'Lien Chieu / Hoa Minh' },

    // Approximate neighborhoods / streets / districts in Da Nang
    { keys: ['an thuong', 'an thượng', 'anthuong'], lat: 16.0522, lng: 108.2452, precision: 'approx', radiusM: 550, area: 'An Thuong (Beach Nomad Hub)' },
    { keys: ['my an', 'mỹ an', 'ngu hanh son', 'ngũ hành sơn'], lat: 16.0475, lng: 108.2435, precision: 'approx', radiusM: 950, area: 'My An / Ngu Hanh Son' },
    { keys: ['my khe', 'mỹ khê', 'vo nguyen giap', 'võ nguyên giáp'], lat: 16.0595, lng: 108.2465, precision: 'approx', radiusM: 850, area: 'My Khe Beachfront' },
    { keys: ['khue my', 'khuê mỹ', 'ho xuan huong', 'hồ xuân hương'], lat: 16.0385, lng: 108.2465, precision: 'approx', radiusM: 900, area: 'Khue My / South My Khe' },
    { keys: ['pham van dong', 'phạm văn đồng', 'phuoc my', 'phước mỹ'], lat: 16.0705, lng: 108.2425, precision: 'approx', radiusM: 850, area: 'Phuoc My / Pham Van Dong' },
    { keys: ['an hai bac', 'an hải bắc'], lat: 16.0735, lng: 108.2355, precision: 'approx', radiusM: 850, area: 'An Hai Bac / Son Tra' },
    { keys: ['an hai dong', 'an hải đông', 'an hai tay', 'an hải tây', 'vo van kiet', 'võ văn kiệt'], lat: 16.0615, lng: 108.2375, precision: 'approx', radiusM: 850, area: 'An Hai / Dragon Bridge East' },
    { keys: ['man thai', 'mân thái', 'tho quang', 'thọ quang'], lat: 16.0885, lng: 108.2455, precision: 'approx', radiusM: 1100, area: 'Man Thai / North Son Tra' },
    { keys: ['son tra', 'sơn trà'], lat: 16.0725, lng: 108.2395, precision: 'approx', radiusM: 1300, area: 'Son Tra' },
    { keys: ['dragon bridge', 'cầu rồng', 'han river', 'sông hàn', 'bach dang', 'bạch đằng', 'tran hung dao', 'trần hưng đạo'], lat: 16.0615, lng: 108.2275, precision: 'approx', radiusM: 850, area: 'Han River / Dragon Bridge' },
    { keys: ['hai chau', 'hải châu', 'thach thang', 'thạch thang', 'thuan phuoc', 'thuận phước', 'city center', 'downtown'], lat: 16.0685, lng: 108.2195, precision: 'approx', radiusM: 1200, area: 'Hai Chau (City Center)' },
    { keys: ['hoa cuong', 'hòa cường', 'lotte mart', 'helio', 'asia park'], lat: 16.0365, lng: 108.2215, precision: 'approx', radiusM: 1100, area: 'Hoa Cuong / Lotte Mart' },
    { keys: ['hoa xuan', 'hòa xuân', 'cam le', 'cẩm lệ'], lat: 16.0125, lng: 108.2255, precision: 'approx', radiusM: 1800, area: 'Hoa Xuan / Cam Le' },
    { keys: ['hoa hai', 'hòa hải', 'non nuoc', 'non nước', 'marble mountain'], lat: 16.0025, lng: 108.2635, precision: 'approx', radiusM: 1800, area: 'Hoa Hai / Non Nuoc' },
    { keys: ['thanh khe', 'thanh khê'], lat: 16.0655, lng: 108.1945, precision: 'approx', radiusM: 1500, area: 'Thanh Khe' },
    { keys: ['lien chieu', 'liên chiểu'], lat: 16.0925, lng: 108.1525, precision: 'approx', radiusM: 2200, area: 'Lien Chieu' },
    { keys: ['hoi an', 'hội an'], lat: 15.8801, lng: 108.3380, precision: 'approx', radiusM: 2500, area: 'Hoi An' }
  ],
  'bali': [
    // Canggu / Pererenan / Berawa / Kerobokan / Seminyak sub-areas
    { keys: ['batu bolong', 'echo beach', 'padang linjong'], lat: -8.6536, lng: 115.1333, precision: 'approx', radiusM: 850, area: 'Canggu (Batu Bolong)' },
    { keys: ['berawa', 'finn', 'atlas beach'], lat: -8.6585, lng: 115.1415, precision: 'approx', radiusM: 900, area: 'Berawa / Canggu' },
    { keys: ['pererenan', 'tiying tutul'], lat: -8.6415, lng: 115.1255, precision: 'approx', radiusM: 1000, area: 'Pererenan' },
    { keys: ['seseh', 'cemagi', 'munggu'], lat: -8.6340, lng: 115.1110, precision: 'approx', radiusM: 1300, area: 'Seseh / Cemagi' },
    { keys: ['babakan', 'padonan', 'tumbak bayuh'], lat: -8.6345, lng: 115.1485, precision: 'approx', radiusM: 1200, area: 'Babakan / Padonan' },
    { keys: ['umalas', 'bumalas'], lat: -8.6655, lng: 115.1545, precision: 'approx', radiusM: 900, area: 'Umalas' },
    { keys: ['kerobokan', 'mertanadi'], lat: -8.6695, lng: 115.1685, precision: 'approx', radiusM: 1200, area: 'Kerobokan' },
    { keys: ['canggu', 'tibubeneng', 'nelayan'], lat: -8.6478, lng: 115.1385, precision: 'approx', radiusM: 1400, area: 'Canggu' },
    { keys: ['petitenget', 'oberoi', 'kayu aya'], lat: -8.6815, lng: 115.1545, precision: 'approx', radiusM: 850, area: 'Seminyak (Petitenget)' },
    { keys: ['seminyak', 'drupadi', 'bidadari'], lat: -8.6913, lng: 115.1682, precision: 'approx', radiusM: 1100, area: 'Seminyak' },
    { keys: ['legian', 'double six'], lat: -8.7045, lng: 115.1710, precision: 'approx', radiusM: 1000, area: 'Legian' },
    { keys: ['kuta', 'tuban'], lat: -8.7225, lng: 115.1755, precision: 'approx', radiusM: 1400, area: 'Kuta' },
    // Ubud & surroundings
    { keys: ['penestanan', 'sayan', 'campuhan'], lat: -8.5030, lng: 115.2495, precision: 'approx', radiusM: 1000, area: 'Ubud (Penestanan / Sayan)' },
    { keys: ['nyuh kuning', 'pengosekan', 'monkey forest'], lat: -8.5225, lng: 115.2615, precision: 'approx', radiusM: 900, area: 'Ubud (Nyuh Kuning / Pengosekan)' },
    { keys: ['mas ubud', 'lodtunduh', 'singakerta', 'pejeng', 'petulu'], lat: -8.5345, lng: 115.2715, precision: 'approx', radiusM: 1600, area: 'South Ubud / Mas' },
    { keys: ['tegallalang', 'keliki', 'payangan', 'sebali'], lat: -8.4580, lng: 115.2680, precision: 'approx', radiusM: 2200, area: 'North Ubud / Tegallalang' },
    { keys: ['ubud', 'gianyar'], lat: -8.5069, lng: 115.2625, precision: 'approx', radiusM: 1600, area: 'Ubud' },
    // Bukit / Uluwatu / Bingin / Jimbaran / Nusa Dua
    { keys: ['bingin', 'padang padang', 'impossibles'], lat: -8.8065, lng: 115.1145, precision: 'approx', radiusM: 900, area: 'Bingin / Uluwatu' },
    { keys: ['pecatu', 'suluban', 'nyang nyang', 'uluwatu'], lat: -8.8185, lng: 115.1075, precision: 'approx', radiusM: 1600, area: 'Uluwatu / Pecatu' },
    { keys: ['ungasan', 'melasti', 'karma kandara', 'bukit'], lat: -8.8285, lng: 115.1585, precision: 'approx', radiusM: 1800, area: 'Ungasan / Bukit' },
    { keys: ['balangan', 'dreamland'], lat: -8.7945, lng: 115.1285, precision: 'approx', radiusM: 1200, area: 'Balangan' },
    { keys: ['jimbaran', 'kedonganan'], lat: -8.7815, lng: 115.1715, precision: 'approx', radiusM: 1600, area: 'Jimbaran' },
    { keys: ['nusa dua', 'benoa', 'tanjung benoa'], lat: -8.8005, lng: 115.2265, precision: 'approx', radiusM: 1800, area: 'Nusa Dua' },
    // Sanur, Denpasar, Tabanan, East/North Bali
    { keys: ['sanur', 'sindhu', 'renon'], lat: -8.6935, lng: 115.2585, precision: 'approx', radiusM: 1500, area: 'Sanur' },
    { keys: ['denpasar', 'teuku umar', 'imam bonjol', 'gatsu'], lat: -8.6705, lng: 115.2126, precision: 'approx', radiusM: 2200, area: 'Denpasar' },
    { keys: ['kedungu', 'tanah lot', 'tabanan', 'nyanyi'], lat: -8.6045, lng: 115.0845, precision: 'approx', radiusM: 2000, area: 'Kedungu / Nyanyi / Tabanan' },
    { keys: ['amed', 'candidasa', 'sidemen'], lat: -8.3345, lng: 115.6475, precision: 'approx', radiusM: 3500, area: 'East Bali (Amed / Sidemen)' },
    { keys: ['lovina', 'singaraja', 'munduk'], lat: -8.1595, lng: 115.0255, precision: 'approx', radiusM: 3500, area: 'North Bali (Lovina / Munduk)' }
  ],
  'osaka': [
    // Exact stations & popular hubs
    { keys: ['osaka station', 'jr osaka', 'umeda station', 'grand front osaka', '大阪駅', '梅田駅'], lat: 34.7025, lng: 135.4959, precision: 'exact', area: 'Umeda / Kita' },
    { keys: ['namba station', 'jr namba', 'nankai namba', '難波駅', 'なんば駅'], lat: 34.6669, lng: 135.5013, precision: 'exact', area: 'Namba / Minami' },
    { keys: ['shinsaibashi station', '心斎橋駅'], lat: 34.6751, lng: 135.5001, precision: 'exact', area: 'Shinsaibashi / Chuo' },
    { keys: ['shin-osaka', 'shin osaka', '新大阪'], lat: 34.7335, lng: 135.5003, precision: 'approx', radiusM: 900, area: 'Shin-Osaka / Yodogawa' },
    // Central / Minami / Nishi wards
    { keys: ['minamihorie', 'kitahorie', 'horie', 'yotsubashi', '堀江', '北堀江', '南堀江', '四ツ橋'], lat: 34.6728, lng: 135.4932, precision: 'approx', radiusM: 650, area: 'Horie / Nishi-ku' },
    { keys: ['amemura', 'amerikamura', 'nishishinsaibashi', 'アメリカ村', '西心斎橋'], lat: 34.6723, lng: 135.4985, precision: 'approx', radiusM: 500, area: 'Amemura / Shinsaibashi' },
    { keys: ['shinsaibashi', 'nagahoribashi', 'minamisenba', '心斎橋', '長堀橋', '南船場'], lat: 34.6751, lng: 135.5025, precision: 'approx', radiusM: 750, area: 'Shinsaibashi / Minamisenba' },
    { keys: ['dotonbori', 'namba', 'nanba', 'sakuragawa', 'daikokucho', '道頓堀', '難波', 'なんば', '桜川', '大国町'], lat: 34.6655, lng: 135.5002, precision: 'approx', radiusM: 850, area: 'Namba / Naniwa-ku' },
    { keys: ['nippombashi', 'nipponbashi', 'kuromon', 'denden town', '日本橋', '黒門'], lat: 34.6662, lng: 135.5065, precision: 'approx', radiusM: 650, area: 'Nippombashi / Namba East' },
    { keys: ['honmachi', 'awaza', 'utsubo', 'nishi-ku', 'nishi ward', '本町', '阿波座', '靱公園', '西区'], lat: 34.6825, lng: 135.4945, precision: 'approx', radiusM: 900, area: 'Honmachi / Utsubo Park' },
    { keys: ['nakanoshima', 'kitahama', 'yodoyabashi', 'sakaisuji honmachi', '中之島', '北浜', '淀屋橋', '堺筋本町'], lat: 34.6912, lng: 135.5038, precision: 'approx', radiusM: 800, area: 'Nakanoshima / Kitahama' },
    { keys: ['tanimachi', 'matsuyamachi', 'temmabashi', 'tenmabashi', 'chuo-ku', 'chuo ward', '谷町', '松屋町', '天満橋', '中央区'], lat: 34.6815, lng: 135.5155, precision: 'approx', radiusM: 950, area: 'Tanimachi / Chuo-ku' },
    // Kita / Umeda / Fukushima
    { keys: ['nakazakicho', 'nakazaki', '中崎町'], lat: 34.7068, lng: 135.5055, precision: 'approx', radiusM: 550, area: 'Nakazakicho / Kita' },
    { keys: ['nakatsu', 'chayamachi', '中津', '茶屋町'], lat: 34.7105, lng: 135.4975, precision: 'approx', radiusM: 650, area: 'Nakatsu / Umeda North' },
    { keys: ['umeda', 'kita-ku', 'kita ward', 'higashi-umeda', 'nishi-umeda', 'kitashinchi', '梅田', '北区', '北新地'], lat: 34.7015, lng: 135.4980, precision: 'approx', radiusM: 900, area: 'Umeda / Kita-ku' },
    { keys: ['fukushima', 'shin-fukushima', 'noda', 'tamagawa', '福島', '野田', '玉川'], lat: 34.6962, lng: 135.4855, precision: 'approx', radiusM: 850, area: 'Fukushima' },
    { keys: ['tenma', 'tenjinbashi', 'minamimorimachi', 'ogimachi', '天満', '天神橋', '南森町', '扇町'], lat: 34.7042, lng: 135.5125, precision: 'approx', radiusM: 850, area: 'Tenma / Tenjinbashi' },
    // East / Castle / Tennoji / South
    { keys: ['osaka castle', 'morinomiya', 'tamatsukuri', 'osaka business park', '大阪城', '森ノ宮', '玉造'], lat: 34.6815, lng: 135.5335, precision: 'approx', radiusM: 1000, area: 'Morinomiya / Osaka Castle' },
    { keys: ['kyobashi', 'miyakojima', '京橋', '都島'], lat: 34.6968, lng: 135.5342, precision: 'approx', radiusM: 1000, area: 'Kyobashi / Miyakojima' },
    { keys: ['tsuruhashi', 'uehonmachi', 'momodani', 'ikuno', '鶴橋', '上本町', '桃谷', '生野'], lat: 34.6652, lng: 135.5298, precision: 'approx', radiusM: 1000, area: 'Tsuruhashi / Uehonmachi' },
    { keys: ['tennoji', 'abeno', 'teradacho', 'showacho', '天王寺', '阿倍野', '寺田町', '昭和町'], lat: 34.6475, lng: 135.5138, precision: 'approx', radiusM: 1100, area: 'Tennoji / Abeno' },
    { keys: ['shinsekai', 'dobutsuen', 'shin-imamiya', 'imamiya', 'nishinari', 'tengachaya', '新世界', '新今宮', '西成', '天下茶屋'], lat: 34.6512, lng: 135.5025, precision: 'approx', radiusM: 1000, area: 'Shin-Imamiya / Tengachaya' },
    { keys: ['naniwa-ku', 'naniwa ward', 'ebisucho', 'ashiharabashi', '浪速区', '恵美須町', '芦原橋'], lat: 34.6590, lng: 135.4995, precision: 'approx', radiusM: 900, area: 'Naniwa-ku' },
    // West / Bay / North suburbs
    { keys: ['bentencho', 'kujo', 'taisho', 'dome-mae', 'minato-ku', '弁天町', '九条', '大正', '港区'], lat: 34.6710, lng: 135.4685, precision: 'approx', radiusM: 1200, area: 'Bentencho / Kujo / Taisho' },
    { keys: ['juso', 'nishinakajima', 'mikuni', 'yodogawa', '十三', '西中島', '三国', '淀川'], lat: 34.7215, lng: 135.4835, precision: 'approx', radiusM: 1200, area: 'Juso / Yodogawa-ku' },
    { keys: ['esaka', 'suita', 'senri', 'toyonaka', '江坂', '吹田', '豊中'], lat: 34.7585, lng: 135.4970, precision: 'approx', radiusM: 1800, area: 'Esaka / Suita / Toyonaka' },
    { keys: ['suminoe', 'sumiyoshi', 'nagai', 'sakai', '住之江', '住吉', '長居', '堺'], lat: 34.6085, lng: 135.5015, precision: 'approx', radiusM: 2200, area: 'Sumiyoshi / Nagai / Sakai' },
    { keys: ['higashiosaka', 'higashi-osaka', 'fuse', '東大阪', '布施'], lat: 34.6640, lng: 135.5640, precision: 'approx', radiusM: 2200, area: 'Higashiosaka / Fuse' },
    { keys: ['universal studios', 'usj', 'sakurajima', 'konohana', 'ユニバーサル', '此花'], lat: 34.6654, lng: 135.4323, precision: 'approx', radiusM: 1500, area: 'Konohana / Bay Area' },
    { keys: ['asashiobashi', '朝潮橋'], lat: 34.6612, lng: 135.4488, precision: 'approx', radiusM: 700, area: 'Asashiobashi / Minato-ku' },
    { keys: ['fukaebashi', 'higashinari', '深江橋', '東成'], lat: 34.6790, lng: 135.5540, precision: 'approx', radiusM: 800, area: 'Fukaebashi / Higashinari-ku' },
    { keys: ['shigino', 'joto-ku', 'joto ward', '鴫野', '城東'], lat: 34.6928, lng: 135.5451, precision: 'approx', radiusM: 800, area: 'Shigino / Joto-ku' },
    { keys: ['hirano', '平野'], lat: 34.6215, lng: 135.5565, precision: 'approx', radiusM: 1100, area: 'Hirano-ku' },
    { keys: ['kamishinjo', 'shimo-shinjo', 'awaji', 'higashiyodogawa', '上新庄', '下新庄', '淡路', '東淀川'], lat: 34.7455, lng: 135.5315, precision: 'approx', radiusM: 1100, area: 'Higashiyodogawa / Awaji' },
    { keys: ['hanazonocho', 'kishinosato', 'tamade', '花園町', '岸里', '玉出'], lat: 34.6378, lng: 135.4955, precision: 'approx', radiusM: 900, area: 'Hanazonocho / Nishinari' },
    { keys: ['tanabe', 'komagawa', 'higashisumiyoshi', '田辺', '駒川', '東住吉'], lat: 34.6238, lng: 135.5248, precision: 'approx', radiusM: 950, area: 'Tanabe / Higashisumiyoshi' },
    { keys: ['tsukamoto', '塚本'], lat: 34.7126, lng: 135.4692, precision: 'approx', radiusM: 750, area: 'Tsukamoto / Yodogawa' },
    { keys: ['nishitenma', '西天満'], lat: 34.6955, lng: 135.5055, precision: 'approx', radiusM: 600, area: 'Nishitenma / Kita-ku' },
    { keys: ['daito', 'sumido', '大東', '住道'], lat: 34.7062, lng: 135.6208, precision: 'approx', radiusM: 1600, area: 'Daito / Sumido' },
    { keys: ['izumisano', 'kansai airport', 'kix', '泉佐野', '関西空港'], lat: 34.4112, lng: 135.3168, precision: 'approx', radiusM: 2200, area: 'Izumisano / Kansai Airport' }
  ]
};

let geoCache = null;

async function loadCache() {
  if (geoCache) return geoCache;
  try {
    geoCache = JSON.parse(await fs.readFile(GEO_CACHE_PATH, 'utf8'));
  } catch {
    geoCache = { geocode: {}, routes: {} };
  }
  return geoCache;
}

async function saveCache() {
  if (!geoCache) return;
  await fs.mkdir(path.dirname(GEO_CACHE_PATH), { recursive: true });
  await fs.writeFile(GEO_CACHE_PATH, JSON.stringify(geoCache, null, 2));
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function stripDiacritics(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

// Multi-city geocoder (curated dictionary -> Nominatim -> neighborhood -> city fallback)
export async function geocodeCityLocation({ building, neighborhood, rawLocation }, city = 'chiang-mai') {
  const cache = await loadCache();
  const meta = CITY_META[city] || CITY_META['chiang-mai'];
  const dict = KNOWN_PLACES[city] || KNOWN_PLACES['chiang-mai'];
  const haystacks = [building, neighborhood, rawLocation].filter(Boolean).map(stripDiacritics);

  // 1. Exact building match from curated city dictionary
  for (const text of haystacks) {
    for (const entry of dict) {
      if (entry.precision !== 'exact') continue;
      if (entry.keys.some((k) => text.includes(stripDiacritics(k)))) {
        return {
          lat: entry.lat,
          lng: entry.lng,
          precision: 'exact',
          radius_m: 120,
          matched_area: entry.area,
          source: 'curated_building'
        };
      }
    }
  }

  // 2. Nominatim lookup for specific building name
  if (building && building.length >= 3) {
    const query = `${building}, ${meta.nominatimQuerySuffix}`;
    if (cache.geocode[query]) return cache.geocode[query];
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
      const resp = await fetch(url, {
        headers: { 'User-Agent': 'RentFinder/0.2 (local personal tool)' },
        signal: AbortSignal.timeout(5000)
      });
      if (resp.ok) {
        const arr = await resp.json();
        if (arr[0]) {
          const lat = Number(arr[0].lat);
          const lng = Number(arr[0].lon);
          const b = meta.bbox;
          if (lat >= b.minLat && lat <= b.maxLat && lng >= b.minLng && lng <= b.maxLng) {
            const res = {
              lat,
              lng,
              precision: 'exact',
              radius_m: 150,
              matched_area: neighborhood || building,
              source: 'nominatim'
            };
            cache.geocode[query] = res;
            await saveCache();
            return res;
          }
        }
      }
    } catch {}
  }

  // 3. Curated neighborhood match
  const combined = haystacks.join(' | ');
  for (const entry of dict) {
    if (entry.precision !== 'approx') continue;
    if (entry.keys.some((k) => combined.includes(stripDiacritics(k)))) {
      return {
        lat: entry.lat,
        lng: entry.lng,
        precision: 'approx',
        radius_m: entry.radiusM || 950,
        matched_area: entry.area,
        source: 'curated_neighborhood'
      };
    }
  }

  // 4. City center fallback
  return {
    lat: meta.center[0],
    lng: meta.center[1],
    precision: 'city_only',
    radius_m: 3200,
    matched_area: neighborhood || `${meta.name.split(',')[0]} (Unspecified)`,
    source: 'city_fallback'
  };
}

// Keep backward-compatible export alias
export const geocodeChiangMai = (loc) => geocodeCityLocation(loc, 'chiang-mai');

export async function computeLandmarkDistances(lat, lng, precision, city = 'chiang-mai') {
  const cache = await loadCache();
  const landmarks = CITY_LANDMARKS[city] || CITY_LANDMARKS['chiang-mai'];
  const distances = {};
  let cacheDirty = false;

  await Promise.all(landmarks.map(async (lm) => {
    const straightKm = haversineKm(lat, lng, lm.lat, lm.lng);
    const cacheKey = `${city}:${lat.toFixed(4)},${lng.toFixed(4)}->${lm.id}`;
    let roadKm = null;
    let bikeMin = null;
    let source = 'osrm';

    if (cache.routes[cacheKey]) {
      ({ roadKm, bikeMin, source } = cache.routes[cacheKey]);
    } else {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${lm.lng},${lm.lat}?overview=false`;
        const resp = await fetch(url, { signal: AbortSignal.timeout(4500) });
        if (resp.ok) {
          const json = await resp.json();
          const route = json.routes?.[0];
          if (route) {
            roadKm = Number((route.distance / 1000).toFixed(2));
            const osrmMin = route.duration / 60;
            const scooterEst = (roadKm / 27) * 60 + 1.5;
            bikeMin = Math.max(2, Math.round(Math.max(osrmMin * 0.9, scooterEst)));
            cache.routes[cacheKey] = { roadKm, bikeMin, source: 'osrm' };
            cacheDirty = true;
          }
        }
      } catch {}
    }

    if (roadKm === null) {
      roadKm = Number((straightKm * 1.28).toFixed(2));
      bikeMin = Math.max(2, Math.round((roadKm / 26) * 60 + 1.5));
      source = 'haversine_est';
    }

    const pad = precision === 'exact' ? 0 : precision === 'approx' ? 3 : 7;
    const walkMin = Math.max(1, Math.round((roadKm / 4.8) * 60));
    const walkPad = precision === 'exact' ? 0 : precision === 'approx' ? 4 : 12;
    distances[lm.id] = {
      landmark_name: lm.name,
      straight_km: Number(straightKm.toFixed(2)),
      road_km: roadKm,
      bike_min: bikeMin,
      bike_min_low: Math.max(1, bikeMin - pad),
      bike_min_high: bikeMin + pad,
      walk_min: walkMin,
      walk_min_low: Math.max(1, walkMin - walkPad),
      walk_min_high: walkMin + walkPad,
      is_approx: precision !== 'exact',
      source
    };
  }));

  if (cacheDirty) await saveCache();
  return distances;
}
