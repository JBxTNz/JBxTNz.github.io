# JBxTNz.github.io

Portfolio แบบ static (HTML / CSS / JavaScript ล้วน ไม่มีขั้นตอน build) เปิดดูได้ที่ https://jbxtnz.github.io

## หน้าในเว็บ

- `index.html` — ข้อมูลส่วนตัว การศึกษา ทักษะ ช่องทางติดต่อ
- `projects.html` — รายการผลงาน + repository อื่น ๆ ที่ดึงจาก GitHub API
- `project.html?repo=<ชื่อ repo>` — รายละเอียดผลงาน: ภาพหน้าจอ 2 รูป, เว็บนี้คืออะไร, หน้าที่ของฉัน, สิ่งที่ทำ, ภาษาที่ใช้จาก GitHub

## แก้ไขข้อมูล

แก้ทุกอย่างได้ที่ `data/content.js`

- เพิ่มผลงาน: เพิ่ม object ใน `projects` โดยใส่ `repo` ให้ตรงกับชื่อ repository บน GitHub
- รูปโปรไฟล์: วางไฟล์ไว้ใน `assets/` แล้วแก้ `profile.photo` (ตอนนี้เป็นรูปตัวอย่าง `assets/profile.svg`)
- ภาพหน้าจอ: วางไฟล์ไว้ที่ `assets/projects/<ชื่อ repo>/` แล้วแก้ path ใน `screenshots` (ตอนนี้เป็นภาพตัวอย่าง `.svg`)
- repo ที่ไม่ได้อยู่ใน `projects` และไม่ใช่ fork จะขึ้นในส่วน "Repository อื่น ๆ" อัตโนมัติ ซ่อนได้ด้วย `hidden`

## ดูในเครื่อง

```sh
python3 -m http.server 8080
# เปิด http://localhost:8080
```

ข้อมูลจาก GitHub ถูกเก็บใน sessionStorage 30 นาที เพื่อไม่ให้ชน rate limit ของ API (60 ครั้ง/ชั่วโมงต่อ IP)
