"""Extract the original runtime-composited bottle fronts for lossless static reuse.

Serve a locally built, pre-optimization KAY portfolio. Invoke with the base URL
and an output directory. Requires Playwright, Chromium, Node.js and sharp.
"""
from base64 import b64decode
from pathlib import Path
import argparse
import shutil
import subprocess
from playwright.sync_api import sync_playwright

WEBP = """
const sharp = require('sharp'), fs = require('fs');
const original = fs.readFileSync(0);
(async () => {
  const webp = await sharp(original).webp({lossless:true,effort:6}).toBuffer();
  const [a,b] = await Promise.all([original,webp].map(data => sharp(data).ensureAlpha().raw().toBuffer()));
  if(a.length !== b.length) throw Error('Dimensions changed');
  for(let i=0; i<a.length; i+=4) {
    // WebP can omit invisible RGB samples when alpha is zero.
    if(a[i+3] !== b[i+3] || (a[i+3] !== 0 && a.readUInt32LE(i) !== b.readUInt32LE(i))) throw Error('Pixel mismatch');
  }
  fs.writeFileSync(process.argv[1], webp);
})().catch(e=>{console.error(e);process.exit(1)});
"""

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('original_site_url')
parser.add_argument('dest', type=Path)
args = parser.parse_args()
args.dest.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'), args=['--disable-webgl'])
    page = browser.new_page(reduced_motion='reduce')
    page.goto(args.original_site_url.rstrip('/') + '/#easytone')
    page.wait_for_function("()=>document.querySelector('.et-stage')?.dataset.phase==='complete'")
    data = page.locator('.et-bottle').evaluate_all(
        "els=>els.map(el=>[el.dataset.product,el.querySelector('img').src])")
    browser.close()
if len(data) != 7:
    raise ValueError('Expected all seven product fronts')
for key, url in data:
    if not key.replace('-', '').isalnum() or not url.startswith('data:image/png;base64,'):
        raise ValueError('Expected the original KAY build with runtime PNG silhouettes')
    dest = args.dest / (key + '.webp')
    subprocess.run(['node','-e',WEBP,str(dest)],input=b64decode(url.split(',')[1]),check=True)
    print(dest, dest.stat().st_size)
