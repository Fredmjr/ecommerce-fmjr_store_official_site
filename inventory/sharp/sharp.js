import sharp from "sharp";
import fs from "fs";
import path from "path";

//sub dir images
/* const srcDir = "public/assets/imgs";
const distDir = "public/dist/imgs"; */
//sub dir images
/* const srcDir = "public/assets/imgs/ctgry/portfolio";
const distDir = "public/dist/imgs/ctgry/portfolio"; */

//catry_graphics desgin images
/* const srcDir = "public/assets/imgs/ctgry/graphics_design/thumbnail";
const distDir = "public/dist/imgs/ctgry/graphics_design/thumbnail"; */

//authotrs & books images
/* const srcDir = "public/assets/imgs/ctgry/author_books/official_released_books";
const distDir = "public/dist/imgs/ctgry/author_books/official_released_books"; */
//show room
/* const srcDir = "public/assets/imgs/ctgry/showroom/digital_art/covers";
const distDir = "public/dist/imgs/ctgry/showroom/digital_art/covers"; */

//logos
/* const srcDir = "public/assets/logos";
const distDir = "public/dist/logos/lightweight"; */

//Design_2026
/* const srcDir = "public/assets/imgs/ctgry/portfolio/Design_2026";
const distDir = "public/dist/imgs/ctgry/portfolio/Design_2026/medium_imgs"; */

//who am i
/* const srcDir = "public/assets/imgs/ctgry/portfolio/who_am_i";
const distDir = "public/dist/imgs/ctgry/portfolio/who_am_i/medium_imgs"; */

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

fs.readdirSync(srcDir).forEach(async (file) => {
  if (/\.(jpe?g|png)$/i.test(file)) {
    const name = path.parse(file).name;

    const task = await sharp(path.join(srcDir, file))
      /*  .webp({ quality: 80, effort: 6 }) */ //normal
      .webp({ quality: 40, effort: 6 }) // current
      /*  .webp({ quality: 20, effort: 6 })  */ // intense
      .toFile(path.join(distDir, `${name}.webp`));
    if (task) {
      console.log(`${name}.webp`);
    }
  }
});
