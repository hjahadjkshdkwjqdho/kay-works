// Optional rebuild: node deployment/poster-previews.cjs <site-directory> (Sharp 0.35).
// Bake the four original depth stops into one small transparent WebP per poster.
// Tile layout is shared with poster-archive.js. Each crop has a glow gutter.
const sharp = require('sharp');
const path = require('node:path');
const fs = require('node:fs/promises');
const dir = path.resolve(process.argv[2], 'assets/poster-archive');
const tiles = [
  // width, height, padding, x, y, blur in CSS pixels, brightness
  [384, 512, 8,   0,   0, 0.9, 0.9],
  [192, 256, 8, 400,   0, 3.5, 0.7],
  [ 96, 128,10, 400, 272,   7, 0.5],
  [ 60,  80,10, 400, 420,   8, 0.5],
];
const background = {r:0, g:0, b:0, alpha:0};
async function generate(filename) {
  const source = sharp(path.join(dir,filename));
  const layers = [];
  for(const [i,[width,height,pad,left,top,blur,light]] of tiles.entries()){
    const d = i+1;
    const sigma = blur * (1+.175*d+.025*d*d) * height/540;
    const tile = await source.clone().resize(width,height,{fit:'fill'})
      .linear(light,0).ensureAlpha().extend({top:pad,bottom:pad,left:pad,right:pad,background})
      .png().toBuffer();
    const input = await sharp(tile).blur(sigma).png().toBuffer();
    layers.push({input,top,left});
  }
  await sharp({create:{width:608,height:528,channels:4,background}})
    .composite(layers).webp({quality:82,effort:5,alphaQuality:95})
    .toFile(path.join(dir,'depth',filename));
}
async function run() {
  await fs.mkdir(path.join(dir,'depth'),{recursive:true});
  for(const file of await fs.readdir(dir))if(/^\d\d\.webp$/.test(file))await generate(file);
}
run().catch(err=>{console.error(err);process.exitCode=1});
