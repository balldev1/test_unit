# ใช้ base image เป็น nginx (เว็บเซิร์ฟเวอร์)
FROM nginx:alpine

# คัดลอกไฟล์ทั้งหมดในโฟลเดอร์ frontend ไปยังโฟลเดอร์เว็บของ nginx
COPY . /usr/share/nginx/html

# เปิดพอร์ต 80 สำหรับเข้าถึงหน้าเว็บ
EXPOSE 80

# คำสั่งเริ่ม nginx
CMD ["nginx", "-g", "daemon off;"]
