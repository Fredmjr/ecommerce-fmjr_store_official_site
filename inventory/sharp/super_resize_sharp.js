import sharp from "sharp";
import fs from "fs";
import path from "path";

//web_dev_pricelist
/* const srcDir = "public/assets/imgs/promo_cards/web_dev_pricelist";
const distDir = "public/dist/imgs/promo_cards/web_dev_pricelist"; */

//Design_2026
/* const srcDir = "public/assets/imgs/ctgry/portfolio/Design_2026";
const distDir = "public/dist/imgs/ctgry/portfolio/Design_2026/low_imgs"; */

//who am i
/* const srcDir = "public/assets/imgs/ctgry/portfolio/who_am_i";
const distDir = "public/dist/imgs/ctgry/portfolio/who_am_i/low_imgs";
 */
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}
fs.readdirSync(srcDir).forEach(async (file) => {
  if (/\.(jpe?g|png)$/i.test(file)) {
    const cleanName = path
      .parse(file)
      .name.trim()
      .replace(/[/\\?%*:|"<>]/g, "");
    const inputPath = path.join(srcDir, file);
    const outputPath = path.join(distDir, `${cleanName}.webp`);

    try {
      await sharp(inputPath)
        .resize({ width: 95, withoutEnlargement: true })
        .webp({ quality: 100, effort: 6, smartSubsample: true })
        .toFile(outputPath);

      console.log(`${cleanName}.webp`);
    } catch (err) {
      console.error(`Error processing ${file}:`, err.message);
    }
  }
});
