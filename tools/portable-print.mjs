// Prepare the live print document only; the generated HTML keeps its links.
export async function preparePortablePrint(page) {
  await page.evaluate(() => {
    for (const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href').trim()
      if (!href.startsWith('#') && link.protocol === 'file:') {
        link.removeAttribute('href')
      }
    }
  })
}
