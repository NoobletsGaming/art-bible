// Decode once, crop at native resolution and verify the saved PNG pixels.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
const [source, stage] = process.argv.slice(2)
const entries = JSON.parse(readFileSync(0, 'utf8'))
const png = path => 'data:image/png;base64,' + readFileSync(path).toString('base64')
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage()
  await page.evaluate(async url => {
    window.sheet = new Image()
    sheet.src = url
    await sheet.decode()
  }, png(source))
  for (const [key, [box]] of Object.entries(entries)) {
    const path = stage + '/' + key + '/render.png'
    const data = await page.evaluate(([x,y,r,b]) => {
      if (r > sheet.width || b > sheet.height) throw Error('Outside sheet')
      window.canvas = document.createElement('canvas')
      canvas.width = r-x
      canvas.height = b-y
      canvas.getContext('2d').drawImage(sheet,-x,-y)
      return canvas.toDataURL().split(',')[1]
    }, box)
    writeFileSync(path, Buffer.from(data,'base64'), {flag:'wx'})
    await page.evaluate(async url => {
      const img = new Image()
      img.src = url
      await img.decode()
      const {width:w,height:h} = canvas
      const ctx = canvas.getContext('2d')
      const expected = ctx.getImageData(0,0,w,h).data
      ctx.clearRect(0,0,w,h)
      ctx.drawImage(img,0,0)
      const actual = ctx.getImageData(0,0,w,h).data
      if (img.width !== w || img.height !== h || expected.some((v,i)=>v!==actual[i]))
        throw Error('PNG round trip failed')
    }, png(path))
  }
} finally {
  await browser.close()
}
