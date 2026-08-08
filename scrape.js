const { chromium } = require("playwright");

const seeds = Array.from({ length: 10 }, (_, index) => 51 + index);

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  let total = 0;

  for (const seed of seeds) {
    await page.goto(`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`, {
      waitUntil: "networkidle",
    });
    await page.locator("table").first().waitFor();

    const values = await page.locator("table td").allTextContents();
    const pageTotal = values.reduce((sum, value) => sum + Number(value.trim()), 0);
    console.log(`Seed ${seed}: ${pageTotal}`);
    total += pageTotal;
  }

  console.log(`TOTAL: ${total}`);
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
