import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const errors = [];
page.on("pageerror", error => errors.push(error.stack || error.message));
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
page.on("requestfailed", request => {
  if (!/google-analytics|doubleclick|recaptcha/.test(request.url())) errors.push("Request failed: " + request.url());
});
try {
  const baseURL = process.env.BASE_URL || "http://127.0.0.1:4173/";
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 90000 });
  for (const selector of ["#venu-email", "#venu-password", "#venu-google", "#venu-guest"]) {
    await page.locator(selector).waitFor({ state: "visible" });
  }
  if (await page.locator("#app .hero h1").count()) throw new Error("Home page is visible before login");
  await page.goto(baseURL + "#mock", { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 15000 });
  const authNotice = await page.locator("#venu-auth-message").innerText();
  if (!/Sign in with your account to access Mock Tests and PYQs|मॉक टेस्ट और पिछले वर्षों के प्रश्नों के लिए अपने खाते से लॉगिन करें/.test(authNotice)) {
    throw new Error("Protected Mock Test route did not show the account-login notice");
  }

  // Optional authenticated browser run. Supply a dedicated test account in CI secrets.
  if (process.env.TEST_EMAIL && process.env.TEST_PASSWORD) {
    await page.locator("#venu-email").fill(process.env.TEST_EMAIL);
    await page.locator("#venu-password").fill(process.env.TEST_PASSWORD);
    await page.locator("#venu-login-form button[type=submit]").click();
    await page.locator("#venu-profile-form, #venu-confirm, #admin-user-list").first().waitFor({ state: "visible", timeout: 30000 });
    if (await page.locator("#venu-profile-form").count()) {
      await page.locator("#venu-student-name").fill(process.env.TEST_NAME || "VenuJEE Test");
      await page.locator("#venu-student-class").selectOption(process.env.TEST_CLASS || "11");
      await page.locator("#venu-profile-form button[type=submit]").click();
    }
    if (await page.locator("#venu-confirm").count()) await page.locator("#venu-confirm").click();
    await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });
    await page.locator('#app a[href="#c11"]').first().click();
    await page.locator('#app a.btn.pri[href="#b11-physics"]').waitFor({ state: "visible" });
    await page.locator('#app a.btn.pri[href="#b11-physics"]').click();
    await page.locator('#app a[href="#b11-physics-p1"]').waitFor({ state: "visible" });
    await page.locator('#app a[href="#b11-physics-p1"]').click();
    await page.locator("#app .paper").waitFor({ state: "visible" });
    await page.locator("#pg-next").click();
    await page.locator("#app .paper").waitFor({ state: "visible" });
    await page.locator("a.brand").click();
    await page.locator("#app .hero h1").waitFor({ state: "visible" });
  }

  if (errors.length) throw new Error("Browser errors:\\n" + errors.join("\\n"));
  console.log("PASS: first-screen login, Google/email/guest controls, protected Mock Test route." +
    (process.env.TEST_EMAIL ? " Authenticated Notes navigation also passed." : " Set TEST_EMAIL and TEST_PASSWORD to run authenticated Notes navigation."));
} finally {
  await browser.close();
}
