import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import UserAgent from "user-agents";

puppeteer.use(StealthPlugin());

// простая задержка вместо page.waitForTimeout
const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

async function main() {
    const ua = new UserAgent({ deviceCategory: "desktop", platform: "Win32" }).toString();
    const PROXY = process.env.HTTP_PROXY || ""; // можно подставить http://user:pass@ip:port

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage",
            "--window-size=1280,900",
            ...(PROXY ? [`--proxy-server=${PROXY}`] : []),
        ],
        defaultViewport: { width: 1280, height: 900 },
    });

    const page = await browser.newPage();
    await page.setUserAgent(ua);
    await page.setExtraHTTPHeaders({
        "accept-language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
    });

    try {
        await page.emulateTimezone("Europe/Moscow").catch(() => {});
        const url =
            "https://www.ozon.ru/category/elektro-i-benzopily-tsepnye-10065/deko-100104066/?brand_was_predicted=true&category_was_predicted=true&deny_category_prediction=true&from_global=true&text=DEKO+DKCHS+20";

        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90_000 });

        // ждём несколько секунд — у озона часто защита / челлендж
        await delay(4000);

        // скроллим вниз, чтобы имитировать пользователя и догрузить товары
        // await autoScroll(page);

        // ждём блок с результатами
        try {
            await page.waitForSelector("#paginator, [data-widget='searchResultsV2']", { timeout: 20_000 });
        } catch {
            console.warn("⚠️ Карточки не появились вовремя");
        }

        // скрин всей страницы
        await page.screenshot({ path: "./output/ozon.png", fullPage: true });
        console.log("✅ Скрин сохранён: ozon.png");
    } finally {
        // браузер лучше не закрывать сразу, если смотришь вручную
        // await browser.close();
    }
}

// плавная прокрутка вниз
async function autoScroll(page: import("puppeteer").Page) {
    await page.evaluate(async () => {
        await new Promise<void>((resolve) => {
            let total = 0;
            const step = 300;
            const timer = setInterval(() => {
                const { scrollHeight } = document.body;
                window.scrollBy(0, step);
                total += step;
                if (total >= scrollHeight - window.innerHeight - 50) {
                    clearInterval(timer);
                    resolve();
                }
            }, 200 + Math.random() * 200);
        });
    });
}

main().catch((e) => {
    console.error("❌ Ошибка:", e);
    process.exit(1);
});
