/*
  แก้ไขข้อมูลทั้งหมดของเว็บได้ที่ไฟล์นี้ไฟล์เดียว

  profile   ข้อมูลส่วนตัวที่แสดงในหน้าแรก
  github    ชื่อผู้ใช้ GitHub ที่จะดึงรายการ repository มาแสดง
  projects  ผลงานที่ต้องการแสดงแบบละเอียด (ใส่ชื่อ repo ให้ตรงกับบน GitHub)
            รูปภาพให้วางไว้ที่ assets/projects/<ชื่อ repo>/ แล้วใส่ path ใน screenshots
  hidden    repo ที่ไม่ต้องการให้แสดงในส่วน "Repository อื่น ๆ"
*/
window.PORTFOLIO = {
  github: "JBxTNz",

  profile: {
    name: "Worathep Thara",
    nickname: "Boss",
    role: "นักศึกษาสาย Computer Science · Web / Data",
    location: "กรุงเทพฯ",
    photo: "assets/stdempimg.png", // เปลี่ยนเป็นรูปจริง เช่น assets/profile.jpg (แนะนำรูปสี่เหลี่ยมจัตุรัส)
    intro: [
      "สวัสดีครับ ผมชื่อวรเทพ ทาระ (บอส) กำลังศึกษาอยู่ที่มหาวิทยาลัยศรีปทุม",
      "สนใจงานพัฒนาเว็บและระบบหลังบ้าน ชอบทำของที่ใช้งานได้จริงและเข้าใจง่ายๆ ชอบที่จะได้เรียนรู้สิ่งใหม่ๆและสามารถทำงานร่วมกับทีมได้"
    ],
    education: [
      {
        period: "2566 – ปัจจุบัน",
        title: "มหาวิทยาลัยศรีปทุม",
        detail: "ปริญญาตรี คณะเทคโนโลยีสารสนเทศ สาขาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์"
      }
    ],
    skills: [
      { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Vite"] },
      { group: "Backend", items: ["C#", "ASP.NET MVC", "Node.js", "Python"] },
      { group: "Data / ML", items: ["Jupyter", "pandas", "scikit-learn"] },
      { group: "Tools", items: ["Git", "GitHub", "n8n", "Discord API"] }
    ],
    contact: [
      { label: "GitHub", value: "github.com/JBxTNz", href: "https://github.com/JBxTNz" },
      { label: "Email", value: "worathep.submit_work@hotmail.com", href: "mailto:worathep.submit_work@hotmail.com" }
    ]
  },

  projects: [
    {
      repo: "Prediction_Stock_Price",
      title: "Model 411 — MU & AMZN Forecast Lab",
      year: "2569",
      type: "โปรเจกต์จบ ปี 4 เทอม 1",
      summary: "เว็บสำหรับพยากรณ์ราคาหุ้น MU และ AMZN จากข้อมูลราคา ตัวแปรเศรษฐกิจมหภาค และงบการเงิน พร้อมหน้า Backtest เทียบกับ Baseline",
      about: "เว็บที่รันในเครื่องด้วย Node.js และใช้โมเดลที่เขียนด้วย Python ผู้ใช้เลือกหุ้น อัปโหลดไฟล์ CSV ราคาและงบการเงินเพื่ออัปเดตข้อมูล แล้วดูผลพยากรณ์ล่วงหน้า 21, 63 และ 126 วันซื้อขาย รวมถึงผล Backtest ที่เทียบราคาจริง ราคาทำนาย และ Baseline",
      role: "Developer (ทีม 3 คน)",
      tasks: [
        "ออกแบบหน้าจอแสดงกราฟ Forecast และ Backtest",
        "เขียนส่วนอัปโหลดและรวมไฟล์ CSV เข้ากับข้อมูลเดิม",
        "เชื่อมเว็บ Node.js เข้ากับสคริปต์โมเดล Python",
        "ทดลองและเปรียบเทียบโมเดลใน Jupyter Notebook"
      ],
      stack: ["Node.js", "JavaScript", "Python", "scikit-learn", "Jupyter"],
      screenshots: [
        { src: "assets/projects/Prediction_Stock_Price/ForecastPage1.png", caption: "หน้า Forecast" },
        { src: "assets/projects/Prediction_Stock_Price/ForecastPage2.png", caption: "หน้า Forecast" },
        { src: "assets/projects/Prediction_Stock_Price/BacktestPage.png", caption: "หน้า Backtest" }
      ],
      live: ""
    },
    {
      repo: "BaB-your-Ai-companion",
      title: "BaB — Your AI Companion",
      year: "2569",
      type: "โปรเจกต์จบ ปี 3 เทอม 2",
      summary: "เว็บแชตกับผู้ช่วย AI ที่ตอบคำถามและคุยต่อเนื่องได้ ฝั่งเซิร์ฟเวอร์เขียนด้วย Python",
      about: "เว็บแอปพลิเคชันสำหรับพูดคุยกับผู้ช่วย AI ผ่านหน้าแชต ฝั่งเซิร์ฟเวอร์ใช้ Python รับข้อความ ส่งต่อให้โมเดล แล้วส่งคำตอบกลับไปแสดงผล",
      role: "Developer (งานกลุ่ม)",
      tasks: [
        "ทำหน้าแชตด้วย HTML และ CSS",
        "เขียน API ฝั่ง Python สำหรับรับและตอบข้อความ",
        "ทดสอบการทำงานร่วมกันระหว่างหน้าเว็บและเซิร์ฟเวอร์"
      ],
      stack: ["Python", "HTML", "CSS"],
      screenshots: [
        { src: "assets/projects/BaB-your-Ai-companion/chatpage.png", caption: "หน้าแรก" }
      ],
      live: ""
    },
    {
      repo: "E-Book-market-website",
      title: "E-Book Market",
      year: "2569",
      type: "งานรายวิชา",
      summary: "เว็บร้านขาย E-Book ทำด้วย ASP.NET MVC มีหน้ารายการหนังสือและหน้ารายละเอียด",
      about: "เว็บร้านค้าหนังสืออิเล็กทรอนิกส์ที่ใช้โครงสร้าง Model–View–Controller ของ ASP.NET แสดงรายการหนังสือ ราคา และรายละเอียดของแต่ละเล่ม",
      role: "ทำคนเดียว",
      tasks: [
        "สร้างโปรเจกต์ ASP.NET MVC และวาง Model / Controller",
        "ทำหน้า View ด้วย Razor และ CSS",
        "จัดการเส้นทาง (routing) ระหว่างหน้า"
      ],
      stack: ["C#", "ASP.NET MVC", "Razor", "CSS"],
      screenshots: [
        { src: "assets/projects/E-Book-market-website/Homepage.png", caption: "หน้ารายการหนังสือ" },
        { src: "assets/projects/E-Book-market-website/Detailpage.png", caption: "หน้ารายละเอียด" },
        { src: "assets/projects/E-Book-market-website/DashBoard.png", caption: "หน้าแดชบอร์ด" }
      ],
      live: ""
    }
  ],

  hidden: [
    "JBxTNz.github.io",
    "FinalProject",
    "banana",
    "E-Book-market",
    "Weather-Report-Bot-Discord-",
    "_multipages"
  ]
};
