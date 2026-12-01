# Paca3150 — web-support-my-work

หน้าเว็บรวมช่องทางติดตามผลงานและสนับสนุน Paca3150 (@Pacasaiko) สำหรับ GitHub Pages

## ไฟล์ในโปรเจกต์

- `index.html` — โครงสร้างหน้าเว็บ
- `styles.css` — ดีไซน์และ Responsive layout
- `script.js` — สร้างรายการลิงก์, ปุ่มแชร์ และสลับธีม
- `config.js` — แก้ชื่อ คำอธิบาย รูปภาพ และ URL ต่าง ๆ
- `assets/` — รูปภาพตัวอย่าง (SVG)

## ปรับแต่งเว็บไซต์

เปิด `config.js` แล้วแก้ค่า URL ตัวอย่างให้เป็นลิงก์จริงของคุณ เช่น

```js
{ name: "X", symbol: "𝕏", url: "https://x.com/yourname", label: "X" }
```

เพิ่ม/ลบรายการใน `links` ได้ตามต้องการ โดยไม่ต้องแก้ `script.js`

เปลี่ยนรูปโปรไฟล์:
1. นำรูปของคุณใส่ใน `assets/` เช่น `profile.jpg`
2. เปลี่ยน `avatar` ใน `config.js` เป็น `assets/profile.jpg`

เปลี่ยนรูป Featured:
1. ใส่รูปใน `assets/` เช่น `featured.jpg`
2. เปลี่ยน `featured.image` ใน `config.js`

## เปิดทดสอบในเครื่อง

เปิด `index.html` ด้วย Browser ได้โดยตรง หรือใช้ VS Code extension เช่น Live Server

## Deploy ด้วย GitHub Pages

1. สร้าง Repository ชื่อ `web-support-my-work`
2. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดใน ZIP นี้ (ไม่ต้องอัปโหลดไฟล์ ZIP)
3. เข้า **Settings → Pages**
4. ใน **Build and deployment** เลือก **Deploy from a branch**
5. เลือก Branch `main` และ Folder `/ (root)` แล้วกด **Save**
6. รอ GitHub สร้างเว็บไซต์ แล้วเปิด URL:
   `https://YOUR-USERNAME.github.io/web-support-my-work/`

## หมายเหตุ

- GitHub Pages ให้บริการเว็บไซต์แบบ Static เท่านั้น ไม่มี PHP, ASP.NET Core หรือฐานข้อมูลในตัว
- URL ใน `config.js` เป็นตัวอย่าง ต้องแทนด้วย URL จริงก่อนเผยแพร่
- อย่าใส่รหัสผ่าน, API secret หรือข้อมูลส่วนตัวลงในไฟล์หน้าเว็บ
