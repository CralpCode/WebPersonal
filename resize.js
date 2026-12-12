import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const MAX_WIDTH = 800
const QUALITY = 80
const TARGET_DIRS = ['public/images']

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function processImages() {
  console.log('Iniciando optimización a WebP...\n')

  for (const dir of TARGET_DIRS) {
    const fullDir = path.join(__dirname, dir)
    if (!fs.existsSync(fullDir)) continue

    const files = fs.readdirSync(fullDir)

    for (const file of files) {
      if (!/\.(jpg|jpeg|png)$/i.test(file)) continue

      const filePath = path.join(fullDir, file)
      const outPath = filePath.replace(/\.(jpg|jpeg|png)$/i, '.webp')
      const originalSize = fs.statSync(filePath).size

      const base = sharp(filePath).resize({ width: MAX_WIDTH, withoutEnlargement: true })
      const lossy = await base.clone().webp({ quality: QUALITY, effort: 6 }).toBuffer()
      const lossless = await base.clone().webp({ lossless: true, effort: 6 }).toBuffer()
      const best = lossless.length < lossy.length ? lossless : lossy

      fs.writeFileSync(outPath, best)
      fs.unlinkSync(filePath)

      const diffKb = ((originalSize - best.length) / 1024).toFixed(2)
      console.log(`Optimizado: ${file} -> ${path.basename(outPath)} (${diffKb} KB ahorrados)`)
    }
  }

  console.log('\nProceso terminado.')
}

processImages().catch(console.error)
