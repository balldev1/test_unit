# Dockerfile
FROM node:20

WORKDIR /app

# คัดลอกไฟล์ package.json เพื่อติดตั้ง dependencies
COPY package*.json ./
RUN npm install

# คัดลอกโค้ดทั้งหมดของ backend
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
