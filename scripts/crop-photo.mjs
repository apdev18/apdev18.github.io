// Memotong foto profil dari myPict/fotoku.jpg (tidak ikut repo) menjadi public/img/alga.webp.
import sharp from "sharp";

await sharp("myPict/fotoku.jpg")
  .extract({ left: 300, top: 470, width: 490, height: 640 })
  .webp({ quality: 85 })
  .toFile("public/img/alga.webp");
console.log("public/img/alga.webp written");
