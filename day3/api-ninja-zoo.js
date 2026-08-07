const API_KEY = process.env.API_NINJAS_KEY;

if (!API_KEY || API_KEY === 'ใส่_API_KEY_ที่นี่') {
  console.error("🚨 Error: ไม่พบ API Key!");
  console.error("กรุณาใส่ API_NINJAS_KEY ของคุณในไฟล์ .env ก่อนรันโปรแกรมครับ");
  console.error("สมัครรับ API Key ฟรีได้ที่: https://api-ninjas.com/");
  process.exit(1);
}

// สัตว์ในสวนสัตว์ของเราจากไฟล์ Day 2
const ourZooAnimals = ['tiger', 'eagle', 'python'];

async function fetchAnimalData(animalName) {
  const url = `https://api.api-ninjas.com/v1/animals?name=${animalName}`;
  
  try {
    // ใช้ Fetch API เพื่อเรียกข้อมูลจาก API Ninja
    const response = await fetch(url, {
      headers: {
        'X-Api-Key': API_KEY
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`❌ เกิดข้อผิดพลาดในการดึงข้อมูล ${animalName}:`, error);
    return null;
  }
}

async function getAllZooData() {
  console.log("กำลังดึงข้อมูลสัตว์ในสวนสัตว์ของเราจาก API Ninjas...\n");

  for (const animal of ourZooAnimals) {
    const data = await fetchAnimalData(animal);
    
    // API อาจคืนค่าข้อมูลมาหลายสายพันธุ์ เราจะเลือกตัวแรกมาแสดง
    if (data && data.length > 0) {
      const info = data[0]; 
      console.log(`=== 🐾 ${animal.toUpperCase()} ===`);
      console.log(`🏷️  ชื่อวิทยาศาสตร์: ${info.taxonomy.scientific_name}`);
      console.log(`🍽️  อาหาร: ${info.characteristics.diet}`);
      console.log(`🏡  ถิ่นที่อยู่: ${info.characteristics.habitat}`);
      console.log(`⏳  อายุขัยเฉลี่ย: ${info.characteristics.lifespan}`);
      console.log("------------------------------------------\n");
    } else {
      console.log(`❓ ไม่พบข้อมูลของ ${animal}\n`);
    }
  }
}

getAllZooData();
