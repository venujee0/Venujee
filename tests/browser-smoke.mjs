import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const errors = [];
page.on("pageerror", error => errors.push(error.stack || error.message));
page.on("console", message => {
  if (message.type() === "error") {
    const location = message.location();
    errors.push(message.text() + " [" + (location.url || "unknown") + "]");
  }
});
page.on("response", response => {
  if (response.status() >= 400) errors.push("HTTP " + response.status() + ": " + response.url());
});
page.on("requestfailed", request => {
  if (!/google-analytics|doubleclick|recaptcha/.test(request.url())) {
    errors.push("Request failed: " + request.url());
  }
});

try {
  const baseURL = process.env.BASE_URL || "http://127.0.0.1:4173/";
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 90000 });
  for (const selector of ["#venu-email", "#venu-password", "#venu-guest"]) {
    await page.locator(selector).waitFor({ state: "visible" });
  }
  if (await page.locator("#app .hero h1").count()) {
    throw new Error("Home page is visible before login");
  }

  // Protected Mock Test route must require sign-in
  await page.goto(baseURL + "#mock", { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 15000 });
  const authNotice = await page.locator("#venu-auth-message").innerText();
  if (!/Sign in to access Mock Tests and PYQs|मॉक टेस्ट और PYQ के लिए लॉगिन करें/.test(authNotice)) {
    throw new Error("Protected Mock Test route did not show the account-login notice");
  }

  // Optional authenticated flow when CI secrets are configured
  if (process.env.TEST_EMAIL && process.env.TEST_PASSWORD) {
    await page.locator("#venu-email").fill(process.env.TEST_EMAIL);
    await page.locator("#venu-password").fill(process.env.TEST_PASSWORD);
    await page.locator('#venu-login-form button[type="submit"]').click();
    await page.locator("#venu-profile-form, #venu-confirm, #admin-user-list").first().waitFor({ state: "visible", timeout: 30000 });
    if (await page.locator("#venu-profile-form").count()) {
      await page.locator("#venu-student-name").fill(process.env.TEST_NAME || "VenuJEE Test");
      await page.locator("#venu-student-age").fill(process.env.TEST_AGE || "17");
      await page.locator("#venu-student-class").selectOption(process.env.TEST_CLASS || "11");
      await page.locator("#venu-profile-form button[type=submit]").click();
    }
    if (await page.locator("#venu-confirm").count()) {
      await page.locator("#venu-confirm").click();
    }
    await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });

    // Bilingual 20-question test + watermark check
    await page.goto(baseURL + "#t11-maths", { waitUntil: "domcontentloaded" });
    await page.locator('#app a[href="#t11-maths-sets-relations"]').click();
    await page.locator("#app .vj-question-card").first().waitFor({ state: "visible", timeout: 15000 });
    if (await page.locator("#app .vj-question-card").count() !== 20) {
      throw new Error("Sets & Relations test must contain exactly 20 questions");
    }
    const englishQuestion = await page.locator("#app .vj-question-card h2").first().innerText();
    await page.locator('[data-lang="hi"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "hi");
    const hindiQuestion = await page.locator("#app .vj-question-card h2").first().innerText();
    if (englishQuestion === hindiQuestion) {
      throw new Error("Question did not switch between English and Hindi");
    }
    await page.locator('[data-lang="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await page.locator('#app input[data-vj-answer]').first().check();
    await page.locator('#app [data-vj-submit]').click();
    if (await page.locator("#app .vj-explanation").count() !== 20) {
      throw new Error("Every submitted question must show its answer explanation");
    }
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });
    if (await page.locator("#venu-comment").isDisabled()) {
      throw new Error("Registered account cannot access the comment form");
    }
  }

  // Guest flow
  await page.locator("#venu-guest").click({ force: true });
  await page.locator("#venu-profile-form").waitFor({ state: "visible", timeout: 30000 });
  await page.locator("#venu-student-name").fill("VenuJEE Visual Test");
  await page.locator("#venu-student-age").fill("17");
  await page.locator("#venu-student-class").selectOption("11");
  await page.locator("#venu-profile-form button[type=submit]").click();
  await page.locator("#venu-confirm").waitFor({ state: "visible", timeout: 15000 });
  await page.evaluate(() => {
    if (window.VENU_DATA) {
      window.VENU_DATA.saveProfile = () => Promise.resolve();
      window.VENU_DATA.startSession = () => Promise.resolve();
      window.VENU_DATA.recordEvent = () => Promise.resolve();
      window.VENU_DATA.trackPageView = () => Promise.resolve();
    }
  });
  await page.locator("#venu-confirm").click();
  await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });

  if (!(await page.locator("#venu-comment").isDisabled())) {
    throw new Error("Guest can type a public comment");
  }
  if (!(await page.locator("#venu-public-feedback button[type=submit]").isDisabled())) {
    throw new Error("Guest can submit a public comment");
  }
  const guestCommentNotice = await page.locator("#venu-feedback-status").innerText();
  if (!/Sign in with a registered account to post feedback|सुझाव भेजने के लिए पंजीकृत खाते से लॉगिन करें/.test(guestCommentNotice)) {
    throw new Error("Guest comment restriction notice is missing");
  }
  await page.locator("#venu-public-feedback").evaluate(form => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  if (!/Only registered-account users can post comments|केवल पंजीकृत खाते/.test(await page.locator("#venu-feedback-status").innerText())) {
    throw new Error("Guest submission handler did not reject a comment");
  }

  // Wait for all chapters & registries to finish loading
  await page.waitForFunction(() => {
    const data = window.VENU_CHAPTERS_DATA || [];
    return data.length >= 90 && data.some(x => x.cls === 11) && data.some(x => x.cls === 12);
  }, { timeout: 90000 });

  // Full runtime content, 2D diagram & 3D model audit across all loaded chapters
  const auditSummary = await page.evaluate(() => {
    const chapters = window.VENU_CHAPTERS_DATA || [];
    const DG = window.VENU_DG || {};
    const D3 = window.VENU_D3 || {};
    let teachingTopics = 0;
    let twoDCount = 0;
    let threeDCount = 0;
    const sample3D = [];

    for (const ch of chapters) {
      for (const s of (ch.sections || [])) {
        if (/practice exercise|hard practice problems/i.test(s.h?.en || "")) continue;
        teachingTopics++;
        if (!s.h?.en || !s.h?.hi) {
          throw new Error(ch.id + ": missing bilingual heading");
        }
        if (!s.body?.en || !s.body?.hi) {
          throw new Error(ch.id + ": missing bilingual body at " + s.h.en);
        }
        const bodyText = String(s.body.en) + " " + String(s.body.hi);
        const badToken = bodyText.match(/\b(?:TODO|TBD)\b|(?:=\s*undefined\b)|(?:\{\{\s*undefined\s*\}\})/i);
        if (badToken) {
          throw new Error(ch.id + ": placeholder " + badToken[0] + " at " + s.h.en);
        }
        if (s.dg) {
          const entry = DG[s.dg];
          if (typeof entry === "function") {
            const enOut = String(entry("en"));
            const hiOut = String(entry("hi"));
            if ((!enOut.includes("<svg") && !enOut.includes("<div") && !enOut.includes("<table")) ||
                (!hiOut.includes("<svg") && !hiOut.includes("<div") && !hiOut.includes("<table"))) {
              throw new Error(ch.id + ": invalid 2D output for " + s.dg);
            }
            twoDCount++;
          } else if (typeof entry === "string") {
            if (!entry.includes("<svg") && !entry.includes("<div") && !entry.includes("<table")) {
              throw new Error(ch.id + ": invalid 2D string for " + s.dg);
            }
            twoDCount++;
          } else {
            throw new Error(ch.id + ": missing 2D diagram " + s.dg + " at " + s.h.en);
          }
        }
        if (s.d3) {
          const model = D3[s.d3];
          if (!model || typeof model.frame !== "function") {
            throw new Error(ch.id + ": missing 3D model " + s.d3 + " at " + s.h.en);
          }
          const S = new Proxy({}, { get: () => () => {} });
          model.frame(S, 1.25, Object.fromEntries((model.params || []).map(p => [p.k, p.val])), "en");
          threeDCount++;
          if (sample3D.length < 12 && !sample3D.includes(s.d3)) {
            sample3D.push(s.d3);
          }
        }
      }
    }
    return {
      chapters: chapters.length,
      class11: chapters.filter(c => c.cls === 11).length,
      class12: chapters.filter(c => c.cls === 12).length,
      teachingTopics,
      twoDCount,
      threeDCount,
      sample3D
    };
  });
  console.log("RUNTIME CONTENT/VISUAL INVENTORY", JSON.stringify(auditSummary));
  if (auditSummary.class11 < 40 || auditSummary.class12 < 35 || auditSummary.twoDCount < 500 || auditSummary.threeDCount < 100) {
    throw new Error("Unexpectedly low content/visual counts: " + JSON.stringify(auditSummary));
  }

  // Mount & verify representative 3D canvases actually paint pixels
  const mountedCount = await page.evaluate((keys) => {
    const audit = document.createElement("div");
    audit.id = "venu-smoke-3d-audit";
    audit.style.cssText = "position:fixed;left:-10000px;top:0;width:390px;display:block";
    audit.innerHTML = keys.map(k => window.d3HTML(k)).join("");
    document.body.appendChild(audit);
    window.mount3d(audit);
    return audit.querySelectorAll("canvas.d3c").length;
  }, auditSummary.sample3D);
  if (mountedCount !== auditSummary.sample3D.length) {
    throw new Error("Expected " + auditSummary.sample3D.length + " 3D canvases to mount, got " + mountedCount);
  }
  await page.waitForTimeout(1000);
  const paintedCount = await page.evaluate(() => {
    return Array.from(document.querySelectorAll("#venu-smoke-3d-audit .d3")).filter(fig => {
      const webglCanvas = Array.from(fig.querySelectorAll("canvas")).find(c => !c.classList.contains("d3c") && c.width > 0 && c.height > 0);
      if (webglCanvas) return true;
      const cv = fig.querySelector("canvas.d3c");
      if (!cv || !cv.width || !cv.height) return false;
      const ctx = cv.getContext("2d");
      if (!ctx) return cv.width > 0 && cv.height > 0;
      const px = ctx.getImageData(0, 0, cv.width, cv.height).data;
      for (let i = 3; i < px.length; i += 4) if (px[i] > 0) return true;
      return false;
    }).length;
  });
  if (paintedCount !== auditSummary.sample3D.length) {
    throw new Error("Only " + paintedCount + "/" + auditSummary.sample3D.length + " sampled 3D models painted");
  }
  await page.evaluate(() => document.getElementById("venu-smoke-3d-audit")?.remove());

  // Navigate Class 11 Physics chapter & verify page renders + language toggle works
  await page.goto(baseURL + "#b11-physics-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").first().waitFor({ state: "visible", timeout: 15000 });
  await page.locator("#app a.tl").first().click();
  await page.locator("#app .paper").waitFor({ state: "visible", timeout: 15000 });
  await page.locator('[data-lang="hi"]').click();
  await page.waitForFunction(() => document.documentElement.lang === "hi");
  await page.locator('[data-lang="en"]').click();
  await page.waitForFunction(() => document.documentElement.lang === "en");

  // Navigate Class 12 book cover -> Page 1 & verify it opens cleanly
  await page.goto(baseURL + "#c12", { waitUntil: "domcontentloaded" });
  await page.locator('#app a.btn.pri[href^="#b12-"]').first().waitFor({ state: "visible", timeout: 15000 });
  await page.locator('#app a.btn.pri[href^="#b12-"]').first().click();
  await page.locator("#app .cvwrap").waitFor({ state: "visible", timeout: 15000 });
  await page.locator('#app .cvwrap a.btn.pri').first().click();
  await page.locator("#app .paper").waitFor({ state: "visible", timeout: 15000 });

  // Verify Class 11 Chemistry TOC & 118-element Interactive Periodic Table
  await page.goto(baseURL + "#b11-chemistry-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: /Periodicity|Periodic/i }).first().waitFor({ state: "visible", timeout: 15000 });
  await page.locator("#app a.tl").filter({ hasText: /Periodicity|Periodic/i }).first().click();
  await page.locator("#app .paper").waitFor({ state: "visible", timeout: 15000 });
  const ptCount = await page.locator("#app [data-pt-element]").count();
  if (ptCount > 0 && ptCount !== 118) {
    throw new Error("Periodic table must show all 118 elements, got " + ptCount);
  }

  if (errors.length) {
    throw new Error("Browser errors:\n" + errors.join("\n"));
  }
  console.log("PASS: all VenuJEE browser smoke checks succeeded.");
} finally {
  await browser.close();
}
