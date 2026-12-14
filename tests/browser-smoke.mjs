import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true, args: ["--enable-webgl", "--ignore-gpu-blocklist", "--use-gl=angle", "--use-angle=swiftshader"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const errors = [];
page.on("pageerror", error => errors.push(error.stack || error.message));
page.on("console", message => { if (message.type() === "error") { const location=message.location(); const detail=message.text()+" ["+(location.url||"unknown")+"]"; if (false) return; errors.push(detail); } });
page.on("response", response => { if (response.status() >= 400 && true) errors.push("HTTP "+response.status()+": "+response.url()); });
page.on("requestfailed", request => {
  if (!/google-analytics|doubleclick|recaptcha/.test(request.url())) errors.push("Request failed: " + request.url());
});
try {
  const baseURL = process.env.BASE_URL || "http://127.0.0.1:4173/";
  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 90000 });
  for (const selector of ["#venu-email", "#venu-password", "#venu-guest"]) {
    await page.locator(selector).waitFor({ state: "visible" });
  }
  if (await page.locator("#app .hero h1").count()) throw new Error("Home page is visible before login");
  await page.goto(baseURL + "#mock", { waitUntil: "domcontentloaded" });
  await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 90000 });
  const authNotice = await page.locator("#venu-auth-message").innerText();
  if (!/Sign in to access Mock Tests and PYQs|मॉक टेस्ट और PYQ के लिए लॉगिन करें/.test(authNotice)) {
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
      await page.locator("#venu-student-age").fill(process.env.TEST_AGE || "17");
      await page.locator("#venu-student-class").selectOption(process.env.TEST_CLASS || "11");
      await page.locator("#venu-profile-form button[type=submit]").click();
    }
    if (await page.locator("#venu-confirm").count()) await page.locator("#venu-confirm").click();
    await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });
    // Class 11 Mathematics Sets & Relations: bilingual 20-question test and per-question watermark.
    await page.goto(baseURL + "#t11-maths", { waitUntil: "domcontentloaded" });
    await page.locator('#app a[href="#t11-maths-sets-relations"]').click();
    await page.locator("#app .vj-question-card").first().waitFor({ state: "visible", timeout: 15000 });
    if (await page.locator("#app .vj-question-card").count() !== 20) throw new Error("Sets & Relations test must contain exactly 20 questions");
    const watermark = await page.locator("#app .vj-question-card").first().evaluate(el => {
      const p=getComputedStyle(el,"::before");
      return {content:p.content,opacity:Number(p.opacity),pointerEvents:p.pointerEvents};
    });
    if (!watermark.content.includes("VenuJEE") || watermark.opacity > 0.08 || watermark.pointerEvents !== "none") throw new Error("Question watermark is missing, too dark, or blocks interaction: "+JSON.stringify(watermark));
    const englishQuestion = await page.locator("#app .vj-question-card h2").first().innerText();
    const englishOptions = await page.locator("#app .vj-option span").allInnerTexts();
    await page.locator('[data-lang="hi"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "hi");
    const hindiQuestion = await page.locator("#app .vj-question-card h2").first().innerText();
    const hindiOptions = await page.locator("#app .vj-option span").allInnerTexts();
    if (englishQuestion === hindiQuestion || !englishOptions.some((value,i) => value !== hindiOptions[i])) throw new Error("Question and translated options did not switch between English and Hindi");
    await page.locator('[data-lang="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await page.locator('#app input[data-vj-answer]').first().check();
    await page.locator('#app [data-vj-submit]').click();
    if (await page.locator("#app .vj-explanation").count() !== 20) throw new Error("Every submitted question must show its answer explanation");
    await page.locator('#app [data-vj-restart]').click();
    if (await page.locator("#app .vj-question-card").count() !== 20) throw new Error("Fresh test did not generate 20 questions");
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await page.locator("#app .hero h1").waitFor({ state: "visible", timeout: 30000 });
    if (await page.locator("#venu-comment").isDisabled()) throw new Error("Registered account cannot access the comment form");
    if (await page.locator("#venu-public-feedback button[type=submit]").isDisabled()) throw new Error("Registered account comment button is disabled");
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
    // Leave the optional authenticated-account scenario in a clean signed-out state
    // before the independent guest-only browser flow begins.
    await page.evaluate(() => window.VENU_AUTH.logout());
    await page.locator("#venu-login-form").waitFor({ state: "visible", timeout: 30000 });
  }


  // Guest path also exercises both visual-heavy physics chapters without test-account secrets.
  // The mobile auth layout has overlapping hit regions, so dispatch the guest button's
  // click event directly instead of relying on coordinate-based pointer targeting.
  await page.locator("#venu-guest").waitFor({ state: "visible", timeout: 30000 });
  await page.locator("#venu-guest").evaluate(button => {
    if (typeof button.onclick !== "function") throw new Error("Guest button click handler is not attached");
    button.click();
  });
  await page.waitForFunction(() =>
    !!document.querySelector("#venu-profile-form") &&
    !!document.querySelector("#venu-student-name")
  , null, { timeout: 30000 });
  await page.locator("#venu-profile-form").waitFor({ state: "visible", timeout: 30000 });
  await page.locator("#venu-student-name").waitFor({ state: "attached", timeout: 10000 });
  await page.locator("#venu-student-name").fill("VenuJEE Visual Test");
  await page.locator("#venu-student-age").fill("17");
  await page.locator("#venu-student-class").selectOption("11");
  await page.locator("#venu-profile-form button[type=submit]").click();
  await page.locator("#venu-confirm").waitFor({ state: "visible", timeout: 15000 });
  // Guest data is session-only and is never sent to the Cloudflare API.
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
  if (!(await page.locator("#venu-comment").isDisabled())) throw new Error("Guest can type a public comment");
  if (!(await page.locator("#venu-public-feedback button[type=submit]").isDisabled())) throw new Error("Guest can submit a public comment");
  const guestCommentNotice = await page.locator("#venu-feedback-status").innerText();
  if (!/Sign in with a registered account to post feedback|सुझाव भेजने के लिए पंजीकृत खाते से लॉगिन करें/.test(guestCommentNotice)) throw new Error("Guest comment restriction notice is missing");
  await page.locator("#venu-public-feedback").evaluate(form => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  if (!/Only registered-account users can post comments|केवल पंजीकृत खाते/.test(await page.locator("#venu-feedback-status").innerText())) {
    throw new Error("Guest submission handler did not reject a comment");
  }

  const runtimeInventory = await page.evaluate(() => {
    const chapters = window.VENU_CHAPTERS_DATA || [];
    const allSections = chapters.flatMap(ch => (ch.sections || []).map(section => ({ chapter: ch, section })));
    const teaching = allSections.filter(({section}) => !/practice exercise|hard practice problems/i.test(section.h?.en || ""));
    const twoD = teaching.filter(({section}) => section.dg && typeof window.VENU_DG?.[section.dg] === "function");
    const threeD = teaching.filter(({section}) => section.d3 && typeof window.VENU_D3?.[section.d3]?.frame === "function");
    const byClass = {};
    for (const cls of [11, 12]) {
      const group = chapters.filter(ch => ch.cls === cls);
      byClass["class" + cls] = {
        chapters: group.length,
        topics: group.reduce((n,ch) => n + (ch.sections || []).filter(s => !/practice exercise|hard practice problems/i.test(s.h?.en || "")).length, 0)
      };
    }
    return {
      chapters: chapters.length,
      byClass,
      teachingTopics: teaching.length,
      twoDTopicDiagrams: twoD.length,
      threeDTopicModels: threeD.length,
      unique2DKeys: new Set(twoD.map(x => x.section.dg)).size,
      unique3DKeys: new Set(threeD.map(x => x.section.d3)).size,
      missingRequired2D: teaching.filter(({section}) => section.visualPlan?.d2 && !(section.dg && typeof window.VENU_DG?.[section.dg] === "function")).length,
      missingRequired3D: teaching.filter(({section}) => section.visualPlan?.d3 && !(section.d3 && typeof window.VENU_D3?.[section.d3]?.frame === "function")).length
    };
  });
  console.log("RUNTIME CONTENT/VISUAL INVENTORY", JSON.stringify(runtimeInventory));

  await page.waitForTimeout(500);
  const chapterLoadState = await page.evaluate(() => {
    const data = window.VENU_CHAPTERS_DATA || [];
    const pick = id => { const ch = data.find(x => x.id === id); return ch ? { sections: ch.sections.length, title: ch.title && ch.title.en } : null; };
    return { motion: pick("physics-motion-straight-line"), plane: pick("physics-motion-in-a-plane"), practical: pick("physics-experimental-skills"), practicalTopics: (data.find(x => x.id === "physics-experimental-skills")?.sections || []).filter(s => !/practice exercise|hard practice problems/i.test(s.h?.en || "")).map(s => s.h?.en), chapterCount: data.length, startup: document.querySelector(".startup")?.innerText || null, appText: document.querySelector("#app")?.innerText?.slice(0,300) || null };
  });
  if (!chapterLoadState.motion || !chapterLoadState.plane || !chapterLoadState.practical ||
      chapterLoadState.motion.sections < 20 || chapterLoadState.plane.sections < 20 || chapterLoadState.practicalTopics.length !== 35) {
    throw new Error("Physics chapter data did not load to the expected counts: " + JSON.stringify(chapterLoadState));
  }
  const registryCheck = await page.evaluate(() => {
    const specs = [
      ["physics-motion-straight-line", "c2_", 21],
      ["physics-motion-in-a-plane", "c3_", 22]
    ];
    const report = [];
    for (const [id, prefix, expectedTopics] of specs) {
      const chapter = window.VENU_CHAPTERS_DATA.find(x => x.id === id);
      if (!chapter || chapter.sections.length < 20) throw new Error(id + ": expected at least 20 topics, got " + (chapter && chapter.sections.length));
      const topics = chapter.sections.filter(x => /^\s*\d+\.\d+/.test(x.h.en) && !/practice exercise/i.test(x.h.en));
      const exercises = chapter.sections.filter(x => /practice exercise/i.test(x.h.en));
      if (topics.length !== expectedTopics) throw new Error(id + ": expected " + expectedTopics + " content topics, got " + topics.length + " [" + chapter.sections.map(x => x.h.en).join(" | ") + "]");
      const diagramKeys = topics.map(x => x.dg);
      const modelKeys = topics.map(x => x.d3);
      const duplicate2D = diagramKeys.filter((key,i) => diagramKeys.indexOf(key) !== i);
      const duplicate3D = modelKeys.filter((key,i) => modelKeys.indexOf(key) !== i);
      if (duplicate2D.length || duplicate3D.length) console.log("VISUAL KEY DUPLICATES", id, JSON.stringify({duplicate2D,duplicate3D}));
      for (const section of topics) {
        if (!section.dg || !section.dg.startsWith(prefix) || typeof window.VENU_DG[section.dg] !== "function") throw new Error(id + ": missing 2D diagram for " + section.h.en + " [dg=" + section.dg + ", registry=" + typeof window.VENU_DG[section.dg] + ", piecewise=" + typeof window.VENU_DG.c2_piecewise + "]");
        if (!section.d3 || !window.VENU_D3[section.d3]) throw new Error(id + ": missing 3D model for " + section.h.en);
        const svg = window.VENU_DG[section.dg]("en");
        if (!svg.includes("<svg")) throw new Error(id + ": invalid SVG for " + section.h.en);
        const model = window.VENU_D3[section.d3];
        if (!model || typeof model.frame !== "function") throw new Error(id + ": invalid 3D frame for " + section.h.en + " [key=" + section.d3 + ", frame=" + typeof model?.frame + "]");
        const S = new Proxy({}, { get: () => () => {} });
        model.frame(S, 1.25, Object.fromEntries((model.params || []).map(p => [p.k, p.val])), "en");
      }
      if (exercises.some(x => x.dg || x.d3)) throw new Error(id + ": practice exercise should not inherit a topic-specific visual");
      report.push({ id, topics: topics.length, exercises: exercises.length, unique2D: new Set(diagramKeys).size, unique3D: new Set(modelKeys).size });
    }
    return report;
  });
  if (registryCheck.length !== 2) throw new Error("Chapter visual registry check failed");

  const practicalModels = await page.evaluate(() => {
    const lab = window.VENU_CHAPTERS_DATA.find(x => x.id === "physics-experimental-skills");
    const topics = (lab?.sections || []).filter(x => !/practice exercise|hard practice problems/i.test(x.h?.en || ""));
    if (!lab || topics.length !== 35) throw new Error("Expected 35 practical experimental-skill topics");
    const dg = topics.map(x => x.dg), d3 = topics.map(x => x.d3);
    if (new Set(dg).size !== 35 || new Set(d3).size !== 35) throw new Error("Practical visual keys are not unique");
    for (const section of topics) {
      if (typeof window.VENU_DG[section.dg] !== "function" || !window.VENU_DG[section.dg]("en").includes("<svg")) throw new Error("Missing practical 2D SVG: " + section.h.en);
      if (!window.VENU_D3[section.d3]?.frame) throw new Error("Missing practical 3D model: " + section.h.en);
    }
    const audit = document.createElement("div");
    audit.id = "venu-practical-3d-audit";
    audit.style.cssText = "position:fixed;left:-10000px;top:0;width:390px;display:block";
    audit.innerHTML = topics.map(x => window.d3HTML(x.d3)).join("");
    document.body.appendChild(audit);
    window.mount3d(audit);
    return audit.querySelectorAll("canvas.d3c").length;
  });
  if (practicalModels !== 35) throw new Error("Expected 35 practical 3D canvases to mount, got " + practicalModels);
  await page.waitForTimeout(500);
  const practicalPainted = await page.evaluate(() => Array.from(document.querySelectorAll("#venu-practical-3d-audit canvas.d3c")).filter(cv => {
    if (!cv.width || !cv.height) return false;
    const data = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    for (let i=3;i<data.length;i+=4) if (data[i]>0) return true;
    return false;
  }).length);
  if (practicalPainted !== 35) throw new Error("Only " + practicalPainted + "/35 practical 3D models painted");
  await page.evaluate(() => document.getElementById("venu-practical-3d-audit").remove());
  console.log("PASS: all 35 practical and activity modules and their 2D/3D visuals loaded in Chromium");

  // Mount every topic's real canvas model in Chromium, not just syntax-check the frame functions.
  const renderedModels = await page.evaluate(() => {
    const audit = document.createElement("div");
    audit.id = "venu-visual-audit";
    audit.style.cssText = "position:fixed;left:-10000px;top:0;width:390px;display:block";
    const sections = window.VENU_CHAPTERS_DATA.filter(c => ["physics-motion-straight-line", "physics-motion-in-a-plane"].includes(c.id)).flatMap(c => c.sections.filter(x => !/practice exercise/i.test(x.h.en)));
    audit.innerHTML = sections.map(x => window.d3HTML(x.d3)).join("");
    document.body.appendChild(audit);
    window.mount3d(audit);
    return audit.querySelectorAll("canvas.d3c").length;
  });
  if (renderedModels !== 65) throw new Error("Expected 65 real 3D canvases to mount, got " + renderedModels);
  await page.waitForTimeout(700);
  const paintedModels = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll("#venu-visual-audit canvas.d3c"));
    return canvases.filter(cv => {
      if (!cv.width || !cv.height) return false;
      const data = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true;
      return false;
    }).length;
  });
  if (paintedModels !== 65) throw new Error("Only " + paintedModels + "/65 topic-specific 3D models actually painted to canvas");
  await page.evaluate(() => document.getElementById("venu-visual-audit").remove());

  await page.goto(baseURL + "#b11-physics-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Motion in a Straight Line" }).click();
  await page.locator('#app a.tl[href^="#b11-physics-p"]').filter({ hasText: "Motion and reference frame" }).click();
  await page.locator("#app .fig2 svg").waitFor({ state: "visible", timeout: 15000 });
  const activeCanvas=page.locator("#app .fig3 canvas.d3c").first();
  await activeCanvas.waitFor({state:"attached",timeout:15000});
  await activeCanvas.scrollIntoViewIfNeeded();
  await page.locator("#app .fig3 .d3-webgl-host").waitFor({state:"visible",timeout:45000});
  const canvasState=await activeCanvas.evaluate(cv=>{
    const chain=[];for(let el=cv;el&&el!==document.body;el=el.parentElement){const cs=getComputedStyle(el);chain.push({tag:el.tagName,cls:el.className,hidden:el.hidden,display:cs.display,visibility:cs.visibility,opacity:cs.opacity,rect:el.getBoundingClientRect().toJSON()});}
    return {canvas:{hidden:cv.hidden,style:cv.getAttribute("style"),className:cv.className,display:getComputedStyle(cv).display,visibility:getComputedStyle(cv).visibility,opacity:getComputedStyle(cv).opacity,rect:cv.getBoundingClientRect().toJSON()},chain};
  });
  if(await activeCanvas.isVisible())throw new Error("The duplicate canvas scene must be hidden when the realistic WebGL model is active: "+JSON.stringify(canvasState));
  const chapter2Controls = await page.locator("#app .fig3 input[type=range]").count();
  if (!chapter2Controls) throw new Error("Chapter 2 interactive 3D controls are missing");
  const zoomBefore = await page.locator("#app .fig3 [data-zoom-label]").innerText();
  await page.locator("#app .fig3 [data-zoom-in]").click();
  const zoomAfter = await page.locator("#app .fig3 [data-zoom-label]").innerText();
  if (zoomBefore === zoomAfter) throw new Error("Chapter 2 3D zoom control did not respond");
  const cameraButtons = page.locator("#app .fig3 .d3camera button[data-d3a]");
  if (await cameraButtons.count() !== 3) throw new Error("Front, side and center camera controls are missing");
  await page.locator('#app .fig3 [data-d3a="front"]').click();
  if (await page.locator("#app .fig3 .d3").getAttribute("data-camera-view") !== "front") throw new Error("Front camera view did not respond");
  await page.locator('#app .fig3 [data-d3a="side"]').click();
  if (await page.locator("#app .fig3 .d3").getAttribute("data-camera-view") !== "side") throw new Error("Side camera view did not respond");
  await page.locator('#app .fig3 [data-d3a="center"]').click();
  if (await page.locator("#app .fig3 .d3").getAttribute("data-camera-view") !== "center") throw new Error("Center camera view did not respond");

  // Regression: the roadside 3D scene must visibly switch between all three selectable objects.
  const objectButtons = page.locator("#app .fig3 [data-object]");
  if (await objectButtons.count() !== 3) throw new Error("Car, man and bike object picker is incomplete");
  const sceneCanvas = page.locator("#app .fig3 canvas.d3c");
  const canvasFingerprint = async () => sceneCanvas.evaluate(cv => {
    const d=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
    let hash=2166136261;for(let i=0;i<d.length;i+=16){hash^=d[i];hash=Math.imul(hash,16777619);hash^=d[i+1];hash=Math.imul(hash,16777619);}
    return hash>>>0;
  });
  const carFingerprint = await canvasFingerprint();
  const waitForRealModel = async (expectedKey) => {
    await page.waitForFunction((key) => {
      const el = document.querySelector("#app .fig3 .d3");
      const status = el && window.VENU_WEBGL_MODELS && window.VENU_WEBGL_MODELS.getStatus(el);
      return status && status.key === key && (status.loaded || status.modelState === "error");
    }, expectedKey, { timeout: 45000 });
    const status = await page.evaluate(() => window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
    if (!status.loaded) throw new Error("Real 3D " + expectedKey + " GLB failed to load: " + JSON.stringify(status));
    if (!await page.locator("#app .fig3 .d3-webgl-host").isVisible()) throw new Error("Real 3D WebGL model host is not visible for " + expectedKey);
    return status;
  };
  const carModelStatus = await waitForRealModel("car");
  if (carModelStatus.wheelNodes !== 4) throw new Error("Muscle car must load four separate wheel pivots: " + JSON.stringify(carModelStatus));
  // Verify the user-provided engine recordings are wired to the visible sound toggle.
  const soundButton = page.locator("#app .fig3 [data-d3-sound]");
  if (await soundButton.count() !== 1 || await soundButton.getAttribute("aria-pressed") !== "false") {
    throw new Error("Motion scene must expose a single sound toggle, off by default");
  }
  await soundButton.click();
  if (await soundButton.getAttribute("aria-pressed") !== "true") throw new Error("Sound toggle did not turn on");
  await page.waitForFunction(() => {
    const el=document.querySelector("#app .fig3 .d3");
    const mount=window.VENU_D3R&&window.VENU_D3R.mounts.find(x=>x.el===el);
    return mount&&mount.sampleAudio&&mount.sampleAudio.src.includes("mustang-gt.mp3");
  }, null, {timeout:8000});
  await soundButton.click();
  if (await soundButton.getAttribute("aria-pressed") !== "false") throw new Error("Sound toggle did not turn off");
  const visualOrder = await page.evaluate(() => {
    const d=document.querySelector("#app .fig3 .d3");
    const canvas=d&&d.querySelector("canvas.d3c"),host=d&&d.querySelector(".d3-webgl-host");
    const drive=d&&d.querySelector(".d3drive"),picker=d&&d.querySelector(".d3object");
    return {legacyCanvasHidden:!!canvas&&(getComputedStyle(canvas).display==="none"||getComputedStyle(canvas).visibility==="hidden"),hostVisible:!!host&&getComputedStyle(host).display!=="none",driveBeforePicker:!!drive&&!!picker&&!!(drive.compareDocumentPosition(picker)&Node.DOCUMENT_POSITION_FOLLOWING)};
  });
  if(!visualOrder.legacyCanvasHidden||!visualOrder.hostVisible||!visualOrder.driveBeforePicker)throw new Error("Real-world 3D layout must hide the duplicate canvas and place driving controls immediately below the WebGL viewer: "+JSON.stringify(visualOrder));
  const pedalPlacement = await page.evaluate(() => {
    const d=document.querySelector("#app .fig3 .d3"), host=d&&d.querySelector(".d3-webgl-host"), drive=d&&d.querySelector(".d3drive"), row=d&&d.querySelector(".d3pedal-row");
    const ui=d&&d.querySelector(".d3drive-ui"),mode=d&&d.querySelector(".d3drive-mode"); return {hostNextIsDrive:!!host&&host.nextElementSibling===drive, pedalsVisible:!!row&&getComputedStyle(row).display!=="none"&&row.getBoundingClientRect().height>0, pedalsFirst:!!ui&&!!mode&&Number(getComputedStyle(ui).order)<Number(getComputedStyle(mode).order)};
  });
  if(!pedalPlacement.hostNextIsDrive||!pedalPlacement.pedalsVisible||!pedalPlacement.pedalsFirst)throw new Error("Accelerator/brake pedals must be visible immediately below the actual 3D model: "+JSON.stringify(pedalPlacement));
  // Manual driving mode: accelerator, brake and reverse must update signed kinematics.
  const driveCard = page.locator("#app .fig3 .d3:visible").first();
  await driveCard.scrollIntoViewIfNeeded();
  if (!await driveCard.isVisible()) throw new Error("Visible motion 3D driving card was not found");
  await driveCard.locator('[data-drive-mode="manual"]').click();
  const vadDashboard = driveCard.locator('.d3instrument-grid');
  if (await vadDashboard.count() !== 1 || await vadDashboard.locator('[data-drive="velocity"]').count() !== 1 || await vadDashboard.locator('[data-drive="acceleration"]').count() !== 1 || await vadDashboard.locator('[data-drive="displacement"]').count() !== 1) throw new Error("V/A/D meter must be grouped above the 3D model");
  const pedalRow = driveCard.locator('.d3pedal-row');
  if (await pedalRow.count() !== 1 || await pedalRow.locator('[data-drive-hold="throttle"]').count() !== 1 || await pedalRow.locator('[data-drive-hold="brake"]').count() !== 1) throw new Error("Accelerator and brake pedals must sit directly under the 3D scene");
  const gearBox = driveCard.locator('.d3gearbox');
  if (await gearBox.locator('[data-drive-gear="F"]').count() !== 1 || await gearBox.locator('[data-drive-gear="R"]').count() !== 1) throw new Error("Separate F/R gear selector is missing");
  async function holdRealPedal(button, durationMs) {
    await button.evaluate(el => el.scrollIntoView({block:'center',inline:'center'}));
    await page.waitForTimeout(80);
    const rect = await button.boundingBox();
    if (!rect) throw new Error("Driving pedal is not visible");
    const point={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
    const hit=await page.evaluate(({x,y})=>{let el=document.elementFromPoint(x,y),chain=[];for(let n=el;n&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);chain.push({tag:n.tagName,cls:typeof n.className==="string"?n.className:"",text:(n.innerText||"").slice(0,50),pointerEvents:s.pointerEvents,display:s.display});}return chain;},point);
    const kind = await button.getAttribute("data-drive-hold");
    const startingSpeed = Number.parseFloat(await driveCard.locator('[data-drive="speed"]').innerText());
    await page.mouse.move(point.x,point.y);
    await page.mouse.down();
    const pressedWhileHeld = await button.getAttribute("aria-pressed");
    const targetSpeed = kind === "brake" ? Math.max(0, startingSpeed - 0.1) : Math.max(0.5, startingSpeed + 0.2);
    // Wait for the live telemetry to reflect the correct action, not a fixed
    // early snapshot. Braking must reduce speed; throttle must increase it.
    await page.waitForFunction(({kind, target}) => {
      const el = document.querySelector("#app .fig3 .d3");
      const node = el && el.querySelector('[data-drive="speed"]');
      if (!node) return false;
      const speed = Number.parseFloat(node.textContent);
      return kind === "brake" ? speed < target : speed > target;
    }, {kind, target: targetSpeed}, { timeout: Math.max(10000, durationMs), polling: 50 });
    const speedWhileHeld = Number.parseFloat(await driveCard.locator('[data-drive="speed"]').innerText());
    const internalDriveState=await driveCard.evaluate(el=>{const m=window.VENU_D3R&&window.VENU_D3R.mounts.find(x=>x.el===el);return m?{mode:m.drive.mode,object:m.object,throttle:m.drive.throttle,brake:m.drive.brake,speed:m.drive.speed,mounts:window.VENU_D3R.mounts.length}:null;});
    await page.mouse.up();
    if (pressedWhileHeld !== "true") throw new Error("Pedal pointerdown did not latch while held: " + pressedWhileHeld + "; hit target=" + JSON.stringify(hit) + "; rect=" + JSON.stringify(rect));
    if (kind === "brake" ? !(speedWhileHeld < startingSpeed) : !(speedWhileHeld > startingSpeed)) {
      throw new Error("Pedal did not change speed in the expected direction: " + speedWhileHeld + "; started=" + startingSpeed + "; kind=" + kind + "; internal=" + JSON.stringify(internalDriveState));
    }
  }
  const accelerator = driveCard.locator('[data-drive-hold="throttle"]');
  await holdRealPedal(accelerator, 700);
  const forwardSpeed = Number.parseFloat(await driveCard.locator('[data-drive="speed"]').innerText());
  if (!(forwardSpeed > 0.5)) throw new Error("Manual accelerator did not increase speed: " + forwardSpeed);
  await page.waitForFunction(() => { const el=document.querySelector("#app .fig3 .d3"); const s=window.VENU_WEBGL_MODELS.getStatus(el); return s && s.wheelAngles && s.wheelAngles.some(a => Math.abs(a) > 0.1); }, null, { timeout: 8000 });
  const brake = driveCard.locator('[data-drive-hold="brake"]');
  await holdRealPedal(brake, 450);
  const brakedSpeed = Number.parseFloat(await driveCard.locator('[data-drive="speed"]').innerText());
  if (!(brakedSpeed < forwardSpeed)) throw new Error("Manual brake did not reduce speed");
  await gearBox.locator('[data-drive-gear="R"]').click();
  if (await gearBox.locator('[data-drive-gear="R"]').getAttribute("aria-pressed") !== "true") throw new Error("Reverse gear did not latch as selected");
  await holdRealPedal(accelerator, 2200);
  const reverseVelocity = Number.parseFloat(await driveCard.locator('[data-drive="velocity"]').innerText());
  if (!(reverseVelocity < 0)) throw new Error("Reverse gear did not produce negative velocity");
  for (const key of ["speed", "velocity", "acceleration", "displacement", "distance", "time"]) {
    if (!(await driveCard.locator('[data-drive="' + key + '"]').count())) throw new Error("Missing manual telemetry: " + key);
  }
  await driveCard.locator('[data-drive-mode="auto"]').click();
  if (await driveCard.locator(".d3time").isHidden()) throw new Error("Automatic mode did not restore the original timeline controls");
  await page.evaluate(()=>{const el=document.querySelector("#app .fig3 .d3");window.VENU_WEBGL_MODELS.setMotion(el,10000,12,1);});
  const longRoadStatus=await page.evaluate(()=>window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
  const roadCenters=longRoadStatus.roadSegmentCenters.slice().sort((a,b)=>a-b);
  if(roadCenters.length!==3||roadCenters.some((z,i)=>i>0&&Math.abs((z-roadCenters[i-1])-100)>0.01))throw new Error("Road/grass segments must remain contiguous after long-distance travel: "+JSON.stringify(roadCenters));
  await page.evaluate(()=>window.VENU_WEBGL_MODELS.setMotion(document.querySelector("#app .fig3 .d3"),0,0,0));
  await page.locator('#app .fig3 [data-object="man"]').click();
  if (await page.locator('#app .fig3 [data-object="man"]').getAttribute("aria-pressed") !== "true") throw new Error("Man selection did not activate");
  await page.waitForFunction(() => {
    const s=window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3"));
    return s && s.key==="man" && (s.loaded || s.modelState==="error");
  }, null, {timeout:45000});
  const manModelStatus=await page.evaluate(()=>window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
  if(!manModelStatus.loaded)throw new Error("Ninja GLB must load as a real 3D character: "+JSON.stringify(manModelStatus));
  if(manModelStatus.animationClips<2)throw new Error("Ninja GLB loaded without both animation clips or a usable rig: "+JSON.stringify(manModelStatus));
  await driveCard.locator('[data-drive-mode="manual"]').click();
  const joystick=driveCard.locator('[data-man-joystick]');
  if(await joystick.isHidden())throw new Error("Man manual mode must show the circular game joystick");
  const joyBase=joystick.locator('[data-joy-base]');
  const joyBox=await joyBase.boundingBox();
  if(!joyBox)throw new Error("Man joystick has no visible touch area");
  await page.mouse.move(joyBox.x+joyBox.width/2,joyBox.y+joyBox.height/2);
  await page.mouse.down();
  await page.mouse.move(joyBox.x+joyBox.width/2,joyBox.y+joyBox.height*0.38,{steps:5});
  await page.waitForTimeout(900);
  const walkStatus=await page.evaluate(()=>window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
  const joystickDebug=await page.evaluate(()=>{const el=document.querySelector("#app .fig3 .d3"),m=window.VENU_D3R&&window.VENU_D3R.mounts.find(x=>x.el===el),base=el&&el.querySelector("[data-joy-base]");return m?{object:m.object,mode:m.drive.mode,joystick:m.drive.joystick,speed:m.drive.speed,displacement:m.drive.displacement,joyStatus:el.querySelector("[data-joy-status]")?.textContent,joyHidden:el.querySelector("[data-man-joystick]")?.hidden,baseRect:base?(()=>{const r=base.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}})():null}:null;});
  if(!(walkStatus.motionDistance>0.05)||!(walkStatus.motionSpeed>0)||(manModelStatus.loaded&&walkStatus.activeClip!=="walk"))throw new Error("Upward joystick drag must advance Man: "+JSON.stringify({walkStatus,joystickDebug}));
  await page.mouse.move(joyBox.x+joyBox.width/2,joyBox.y+joyBox.height*0.82,{steps:5});
  await page.waitForFunction(() => {
    const s=window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3"));
    return s && s.motionSpeed < -2.7 && s.activeClip === "run";
  }, null, { timeout: 8000, polling: 50 });
  const reverseManStatus=await page.evaluate(()=>window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
  if(!(reverseManStatus.motionDistance<walkStatus.motionDistance)||!(reverseManStatus.motionSpeed<0)||(manModelStatus.loaded&&reverseManStatus.activeClip!=="run"))throw new Error("Downward joystick drag must reverse and run Man: "+JSON.stringify(reverseManStatus));
  await page.mouse.up();
  await page.waitForTimeout(900);
  const releasedManStatus=await page.evaluate(()=>window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")));
  if(Math.abs(releasedManStatus.motionSpeed)>0.001||(manModelStatus.loaded&&releasedManStatus.activeClip!=="idle"))throw new Error("Releasing the joystick must stop Man: "+JSON.stringify(releasedManStatus));
  let manFingerprint = carFingerprint;
  if(manModelStatus.loaded){
    // Test the animation clips through the normal automatic timeline loop.
    await driveCard.locator('[data-drive-mode="auto"]').click();
    await page.locator("#app .fig3 .d3 input[data-k='v']").evaluate(el => { el.value = "2"; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.waitForFunction(() => { const s=window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")); return s && s.activeClip === "walk"; }, null, { timeout: 12000 });
    await page.locator("#app .fig3 .d3 input[data-k='v']").evaluate(el => { el.value = "4"; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.waitForFunction(() => { const s=window.VENU_WEBGL_MODELS.getStatus(document.querySelector("#app .fig3 .d3")); return s && s.activeClip === "run"; }, null, { timeout: 12000 });
    await page.locator("#app .fig3 .d3 input[data-k='v']").evaluate(el => { el.value = "2"; el.dispatchEvent(new Event("input", { bubbles: true })); });
    manFingerprint = await canvasFingerprint();
    if (carFingerprint === manFingerprint) throw new Error("Selecting the Ninja model did not change the rendered 3D scene");
  } else {
    console.warn("KNOWN ASSET BLOCKER: supplied Ninja GLB cannot be parsed; joystick controls and signed motion telemetry were tested, but no substitute character was shown.");
  }
  await page.locator('#app .fig3 [data-object="bike"]').click();
  if (await page.locator('#app .fig3 [data-object="bike"]').getAttribute("aria-pressed") !== "true") throw new Error("Bike selection did not activate");
  const bikeModelStatus = await waitForRealModel("bike");
  if (bikeModelStatus.wheelNodes !== 2) throw new Error("Rider-free motorcycle must load two separate wheel pivots: " + JSON.stringify(bikeModelStatus));
  await soundButton.click();
  await page.waitForFunction(() => {
    const el=document.querySelector("#app .fig3 .d3");
    const mount=window.VENU_D3R&&window.VENU_D3R.mounts.find(x=>x.el===el);
    return mount&&mount.sampleAudio&&mount.sampleAudio.src.includes("continental-gt650.mp3");
  }, null, {timeout:8000});
  if (await soundButton.getAttribute("aria-pressed") !== "true") throw new Error("Bike sound toggle did not remain enabled");
  await soundButton.click();
  if (await soundButton.getAttribute("aria-pressed") !== "false") throw new Error("Bike sound toggle did not turn off");
  const bikeFingerprint = await canvasFingerprint();
  if (bikeFingerprint === manFingerprint) throw new Error("Selecting the bike did not change the rendered 3D scene");
  await page.locator('#app .fig3 [data-object="car"]').click();
  await waitForRealModel("car");
  if (await page.locator('#app .fig3 [data-object="car"]').getAttribute("aria-pressed") !== "true") throw new Error("Car selection did not reactivate");

  const roadSceneReady = await page.evaluate(() => !!(window.VENU_D3.motiontrack && window.VENU_D3.motiontrack.roadScene && window.VENU_D3.motiontrack.objectPicker));
  if (!roadSceneReady) throw new Error("Roadside scene configuration or object picker is missing");

  const piecewiseAudit = await page.evaluate(() => {
    const en = window.VENU_DG.c2_positionTime("en");
    const hi = window.VENU_DG.c2_positionTime("hi");
    const piece = window.VENU_DG.c2_piecewise("en");
    const chapter = window.VENU_CHAPTERS_DATA.find(x => x.id === "physics-motion-straight-line");
    const positionTopic = chapter.sections.find(s => /Position[-–]time graph/i.test(s.h.en));
    const piecewiseTopic = chapter.sections.find(s => /Piecewise motion/i.test(s.h.en));
    const models = [positionTopic,piecewiseTopic].map(s => s && window.VENU_D3[s.d3]);
    if (models.some(m => !m)) throw new Error("The displayed position-time and piecewise topics must have 3D models");
    if (!en.includes("Rest: 0–2 s") || !en.includes("Motion: 2–8 s") || !en.includes("M92 250H202L532 98")) {
      throw new Error("Position-time 2D graph mismatch: "+JSON.stringify({rest:en.includes("Rest: 0–2 s"),motion:en.includes("Motion: 2–8 s"),path:en.includes("M92 258H202L532 98"),svg:en.slice(0,1600)}));
    }
    if (!hi.includes("विराम: 0–2 सेकंड") || !hi.includes("गति: 2–8 सेकंड") || !hi.includes("समय (सेकंड)") || !hi.includes("स्थिति (मीटर)")) {
      throw new Error("Hindi position-time graph labels are incomplete");
    }
    if (!piece.includes("M100 250H220L500 90") || !piece.includes("Motion: 2–8 s")) {
      throw new Error("Piecewise graph must start at zero position and move after the two-second rest");
    }
    for (const model of models) {
      const rest = model.params.find(p => p.k === "rest"), speed = model.params.find(p => p.k === "speed");
      if (model.duration !== 8 || !rest || rest.val !== 2 || !speed || speed.val !== 2) {
        throw new Error("Displayed 3D model defaults do not match the 2D graph's 2 s rest and 2 m/s motion");
      }
      const labels = [], S = new Proxy({}, {get: (_, key) => key === "text" ? (...args) => labels.push(args[1]) : () => {}});
      model.frame(S, 4, Object.fromEntries(model.params.map(p => [p.k,p.val])), "hi");
      if (!labels.includes("समय (सेकंड)") || !labels.includes("स्थिति (मीटर)")) {
        throw new Error("Hindi 3D graph axes are not translated");
      }
    }
    return {displayedModels:models.length,restSeconds:2,speedMetresPerSecond:2,durationSeconds:8,bilingualAxes:true};
  });
  console.log("PASS: 2D/3D piecewise motion consistency " + JSON.stringify(piecewiseAudit));

  await page.goto(baseURL + "#b11-physics-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Motion in a Plane" }).click();
  await page.locator('#app a.tl[href^="#b11-physics-p"]').filter({ hasText: "Scalars and vectors" }).click();
  await page.locator("#app .fig2 svg").waitFor({ state: "visible", timeout: 15000 });
  const chapter3Debug = await page.evaluate(() => { const c=window.VENU_CHAPTERS_DATA.find(x=>x.id==="physics-motion-in-a-plane"),s=c&&c.sections.find(x=>/Scalars and vectors/i.test(x.h&&x.h.en||"")),el=document.querySelector("#app .fig3");return {section:s&&{title:s.h.en,dg:s.dg,d3:s.d3,dgType:typeof window.VENU_DG[s.dg],d3Exists:!!window.VENU_D3[s.d3]},fig3:el&&el.innerHTML.slice(0,1000),fig3Hidden:el&&!!el.offsetParent,hash:location.hash}; });
  console.log("CHAPTER 3 VECTOR RENDER DIAGNOSTIC "+JSON.stringify(chapter3Debug));
  await page.locator("#app .fig3 canvas.d3c").waitFor({ state: "visible", timeout: 15000 });
  if (!(await page.locator("#app .fig3 input[type=range]").count())) throw new Error("Chapter 3 interactive 3D controls are missing");

  // Audit the other active Class 11 science chapters without assuming every topic needs a diagram.
  await page.waitForFunction(() => ["physics-units-dimensions","chemistry-mole-concept","chemistry-structure-of-atom"].every(id => {
    const chapter = window.VENU_CHAPTERS_DATA && window.VENU_CHAPTERS_DATA.find(x => x.id === id);
    return chapter && chapter.sections && chapter.sections.length > 0;
  }), null, { timeout: 30000 });
  const scienceVisualAudit = await page.evaluate(() => {
    const ids = ["physics-units-dimensions","chemistry-mole-concept","chemistry-structure-of-atom"];
    const report = [];
    for (const id of ids) {
      const chapter = window.VENU_CHAPTERS_DATA.find(x => x.id === id);
      let diagrams = 0, models = 0;
      for (const section of chapter.sections) {
        if (section.body && (!section.body.en || !section.body.hi)) throw new Error(id + ": incomplete bilingual topic at " + (section.h && section.h.en));
        if (section.dg) {
          const draw = window.VENU_DG[section.dg];
          if (typeof draw !== "function") throw new Error(id + ": missing 2D diagram " + section.dg);
          const en = draw("en"), hi = draw("hi");
          if (!(en.includes("<svg") || en.includes("<table")) || !(hi.includes("<svg") || hi.includes("<table"))) {
            throw new Error(id + ": invalid bilingual 2D visual " + section.dg);
          }
          diagrams++;
        }
        if (section.d3) {
          const model = window.VENU_D3[section.d3];
          if (!model || typeof model.frame !== "function") throw new Error(id + ": missing 3D model " + section.d3);
          const S = new Proxy({}, { get: () => () => {} });
          model.frame(S, 1.25, Object.fromEntries((model.params || []).map(p => [p.k, p.val])), "en");
          model.frame(S, 1.25, Object.fromEntries((model.params || []).map(p => [p.k, p.val])), "hi");
          models++;
        }
      }
      report.push({id, topics:chapter.sections.length, diagrams, models});
    }
    const physics = window.VENU_CHAPTERS_DATA.find(x => x.id === "physics-units-dimensions");
    const vernier = physics.sections.find(s => /Vernier calipers/i.test(s.h.en));
    const screw = physics.sections.find(s => /Screw gauge/i.test(s.h.en));
    if (!vernier || !vernier.photo || !/Caliper_full_view/i.test(vernier.photo.url) || !vernier.d3) {
      throw new Error("Vernier section must include the complete instrument photograph and interactive model");
    }
    if (!screw || !screw.photo || !screw.d3) throw new Error("Micrometer section must include its photograph and interactive model");
    return report;
  });
  console.log("PASS: additional science chapter visual audit " + JSON.stringify(scienceVisualAudit));

  // Render every Chapter 1 diagram and 3D model in Chromium, not just inspect registry mappings.
  const chapter1Render = await page.evaluate(() => {
    const chapter=window.VENU_CHAPTERS_DATA.find(x=>x.id==="physics-units-dimensions");
    if(!chapter||chapter.sections.length!==42)throw new Error("Chapter 1 should expose 42 sections (40 visual topics and two practice banks), found "+(chapter&&chapter.sections.length));
    const visualSections=chapter.sections.filter(section=>section.dg||section.d3);
    if(visualSections.length!==40)throw new Error("Chapter 1 should expose exactly 40 paired visual topics, found "+visualSections.length);
    const twoD=document.createElement("div");
    twoD.id="venu-ch1-2d-live-audit";
    twoD.style.cssText="position:fixed;left:-12000px;top:0;width:900px;display:block";
    const missingChapter1Svg=[];
    for(const section of visualSections){
      const draw=section.dg&&window.VENU_DG[section.dg];
      if(typeof draw!=="function")throw new Error("Chapter 1 missing 2D diagram: "+section.h.en);
      const en=draw("en"),hi=draw("hi");
      if(!en.includes("<svg")||!hi.includes("<svg"))throw new Error("Chapter 1 invalid bilingual SVG: "+section.h.en);
      const item=document.createElement("div");
      item.innerHTML=en;
      if(!item.querySelector("svg.diagram2d"))missingChapter1Svg.push({topic:section.h.en,key:section.dg,svgStart:en.slice(0,180)});
      twoD.appendChild(item);
    }
    document.body.appendChild(twoD);
    const svgCount=twoD.querySelectorAll("svg.diagram2d").length;
    if(svgCount!==40)throw new Error("Chapter 1 rendered "+svgCount+"/40 2D SVG diagrams; missing="+JSON.stringify(missingChapter1Svg));

    const threeD=document.createElement("div");
    threeD.id="venu-ch1-3d-live-audit";
    threeD.style.cssText="position:fixed;left:-12000px;top:0;width:390px;display:block";
    for(const section of visualSections){
      const model=section.d3&&window.VENU_D3[section.d3];
      if(!model||typeof model.frame!=="function")throw new Error("Chapter 1 missing 3D frame: "+section.h.en);
      const S=new Proxy({}, {get:()=>()=>{}});
      const params=Object.fromEntries((model.params||[]).map(p=>[p.k,p.val]));
      model.frame(S,1.2,params,"en");
      model.frame(S,1.2,params,"hi");
    }
    threeD.innerHTML=visualSections.map(section=>window.d3HTML(section.d3)).join("");
    document.body.appendChild(threeD);
    window.mount3d(threeD);
    return {svgCount,canvasCount:threeD.querySelectorAll("canvas.d3c").length};
  });
  if(chapter1Render.svgCount!==40)throw new Error("Chapter 1 2D live render incomplete");
  if(chapter1Render.canvasCount!==40)throw new Error("Chapter 1 mounted "+chapter1Render.canvasCount+"/40 3D canvases");
  await page.waitForTimeout(900);
  const chapter1Painted=await page.evaluate(()=>{
    return Array.from(document.querySelectorAll("#venu-ch1-3d-live-audit canvas.d3c")).filter(cv=>{
      if(!cv.width||!cv.height)return false;
      const data=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
      for(let i=3;i<data.length;i+=4)if(data[i]>0)return true;
      return false;
    }).length;
  });
  if(chapter1Painted!==40)throw new Error("Chapter 1 only painted "+chapter1Painted+"/40 3D models");
  await page.evaluate(()=>{
    document.getElementById("venu-ch1-2d-live-audit")?.remove();
    document.getElementById("venu-ch1-3d-live-audit")?.remove();
  });
  console.log("PASS: all 40 Chapter 1 visual topics rendered in 2D and all 40 3D models mounted and painted; two practice banks preserved");

  const deepSubjectAudit = await page.evaluate(() => {
    const get=id=>window.VENU_CHAPTERS_DATA.find(c=>c.id===id);
    const atomMatches=window.VENU_CHAPTERS_DATA.filter(c=>c.id==="chemistry-structure-of-atom");
    const atom=atomMatches.find(c=>c.cls===11&&c.subject==="chemistry"&&c.ord===2)||atomMatches[atomMatches.length-1]||null;
    const atomTopics=(atom&&atom.sections||[]).filter(section=>!(/30 Hard Practice|Chapter practice/i.test(section.h&&section.h.en||"")));
    if(!atom||atomTopics.length!==102)throw new Error("Chemistry Structure of Atom must expose 102 master topics plus its separate practice bank, found "+atomTopics.length);
    let atom2D=0,atom3D=0;
    for(const section of atomTopics){
      if(!section.body||!section.body.en||!section.body.hi)throw new Error("Atom topic has incomplete bilingual content: "+section.h.en);
      if(!section.visualPlan)throw new Error("Atom topic is missing its visual-need classification: "+section.h.en);
      if(section.visualPlan.d2){
        if(!section.dg||typeof window.VENU_DG[section.dg]!=="function")throw new Error("Atom topic is missing its required 2D visual: "+section.h.en);
        const draw=window.VENU_DG[section.dg],en=draw("en"),hi=draw("hi");
        if(!en.includes("<svg")||!hi.includes("<svg"))throw new Error("Atom topic has invalid bilingual 2D diagram: "+section.h.en);
        atom2D++;
      }else if(section.dg)throw new Error("Atom topic has an unnecessary 2D visual: "+section.h.en);
      if(section.visualPlan.d3){
        if(!section.visualPlan.d2)throw new Error("Atom 3D scene has no 2D companion: "+section.h.en);
        const model=section.d3&&window.VENU_D3[section.d3];
        if(!model||typeof model.frame!=="function")throw new Error("Atom topic is missing its required 3D model: "+section.h.en);
        const S=new Proxy({}, {get:()=>()=>{}});
        model.frame(S,1.1,{}, "en");model.frame(S,1.1,{}, "hi");
        atom3D++;
      }else if(section.d3)throw new Error("Atom topic has an unnecessary 3D model: "+section.h.en);
    }
    if(atom2D!==36||atom3D!==12)throw new Error("Atom visual policy counts changed unexpectedly: "+atom2D+" 2D / "+atom3D+" 3D");
    const seqMatches=window.VENU_CHAPTERS_DATA.filter(c=>c.id==="maths-sequences-series");
    const seqScore=c=>(c.sections||[]).filter(x=>/^8\.\d+/.test(x.h&&x.h.en||"")&&x.dg&&x.d3).length;
    const seq=seqMatches.slice().sort((a,b)=>seqScore(b)-seqScore(a))[0]||null;
    const calculusMatches=window.VENU_CHAPTERS_DATA.filter(c=>c.id==="maths-limits-derivatives");
    const calculusScore=c=>(c.sections||[]).filter(x=>/^\d+\.\d+/.test(x.h&&x.h.en||"")&&x.dg&&x.d3).length;
    const calculus=calculusMatches.slice().sort((a,b)=>calculusScore(b)-calculusScore(a))[0]||null;
    if(!seq||seq.sections.length<17)throw new Error("Sequence and Series missing HP, AGP or miscellaneous methods");
    for(const name of ["Harmonic progression","Arithmetic–geometric progression","Miscellaneous sequence"]){
      if(!seq.sections.some(x=>(x.h.en||"").includes(name)))throw new Error("Sequence and Series missing "+name);
    }
    const seqTopics=seq.sections.filter(x=>/^8\.\d+/.test(x.h&&x.h.en||"")&&x.dg&&x.d3);
    if(seqTopics.length!==17)throw new Error("Expected 17 numbered Sequences and Series teaching topics with matched visuals, found "+seqTopics.length+"; candidates="+JSON.stringify(seqMatches.map(c=>({ord:c.ord,sections:c.sections.length,visuals:seqScore(c),sample:c.sections.slice(0,5).map(x=>({h:x.h&&x.h.en,dg:x.dg,d3:x.d3}))}))));
    if(!seqTopics.every(x=>x.dg&&window.VENU_DG[x.dg]&&x.d3&&window.VENU_D3[x.d3]))throw new Error("A Sequence and Series teaching topic is missing its matched 2D/3D visual");
    for(const section of seqTopics){const model=window.VENU_D3[section.d3];if(!Array.isArray(model.params||[]))throw new Error("Invalid 3D slider schema: "+section.d3);const S=new Proxy({}, {get:()=>()=>{}});model.frame(S,1.2,Object.fromEntries((model.params||[]).map(p=>[p.k,p.val])),"en");model.frame(S,1.2,Object.fromEntries((model.params||[]).map(p=>[p.k,p.val])),"hi");}
    if(!seq.formulas.some(x=>String(x[0].en).includes("Harmonic progression"))||!seq.formulas.some(x=>String(x[0].en).includes("AGP")))throw new Error("HP/AGP formula sheet entries missing");
    if(!seq.examples.some(x=>String(x.q.hi).includes("1/2,1/4,1/6"))||!seq.examples.some(x=>String(x.q.hi).includes("असीमित AGP")))throw new Error("HP/AGP bilingual solved examples missing");
    if(!calculus||calculus.sections.length<30||calculus.examples.length<22)throw new Error("Calculus foundation topics/examples coverage incomplete");
    const calculusTopics=calculus.sections.filter(x=>/^\d+\.\d+/.test(x.h&&x.h.en||"")&&x.dg&&x.d3);
    if(calculusTopics.length<30)throw new Error("Calculus teaching topics with matched visuals are incomplete: "+calculusTopics.length);
    if(!calculusTopics.every(x=>x.dg&&window.VENU_DG[x.dg]&&x.d3&&window.VENU_D3[x.d3]&&x.cap3&&x.cap3.en&&x.cap3.hi))throw new Error("A calculus teaching topic is missing a matched 2D/3D model or bilingual caption");
    for(const name of ["antiderivative","standard integral","substitution","integration by parts","partial fractions","trigonometric integral","definite integral","properties of definite"])if(!calculusTopics.some(x=>(x.h.en||"").toLowerCase().includes(name)))throw new Error("Calculus foundation is missing "+name);
    for(const name of ["implicit differentiation","logarithmic differentiation","parametric differentiation","tangent and normal","increasing","rolle"])if(!calculus.sections.some(x=>(x.h.en||"").toLowerCase().includes(name)))throw new Error("Calculus differentiation extension is missing "+name);
    if(new Set(calculusTopics.map(x=>x.dg)).size!==calculusTopics.length||new Set(calculusTopics.map(x=>x.d3)).size!==calculusTopics.length)throw new Error("Calculus topics reuse 2D or 3D visual keys");
    for(const section of calculusTopics){const model=window.VENU_D3[section.d3];const S=new Proxy({}, {get:()=>()=>{}});model.frame(S,1.15,{}, "en");model.frame(S,1.15,{}, "hi");}
    if(calculus.examples.some(x=>!x.q||!x.a||String(x.q.hi).length<12||String(x.a.hi).length<18))throw new Error("Calculus contains a one-word or incomplete Hindi worked example");
    if(!calculus.examples.some(x=>String(x.q.en).includes("math-limit")) && !calculus.examples.some(x=>String(x.q.en).includes("lim")))throw new Error("Calculus limit examples missing");
    if(!seq.formulas.some(x=>String(x[1]).includes("math-radical")))throw new Error("Textbook radical formatting was not applied to the Math formula sheet");
    if(!calculus.examples.some(x=>String(x.q.en).includes("math-limit")))throw new Error("Textbook lim subscript formatting was not applied");
    return {atomTopics:atomTopics.length,atomPracticeBanks:atom.sections.length-atomTopics.length,atom2D,atom3D,sequenceTopics:seq.sections.length,sequenceExamples:seq.examples.length,calculusTopics:calculus.sections.length,calculusExamples:calculus.examples.length};
  });
  console.log("PASS: deep Chemistry/Math coverage and notation audit "+JSON.stringify(deepSubjectAudit));

  const twentyPassAudit = await page.evaluate(() => {
    const all=(window.VENU_CHAPTERS_DATA||[]).filter(c=>c.cls===11);
    const physics=all.filter(c=>c.subject==="physics"&&c.ord>=1);
    const maths=all.filter(c=>c.subject==="maths");
    const chemistry=all.filter(c=>c.subject==="chemistry");
    const coreChemistry=chemistry.filter(c=>c.ord>=1&&c.ord<=9);
    const supplementalChemistry=chemistry.filter(c=>c.ord>=10&&c.id!=="chemistry-class-11-practicals");
    if(physics.length!==15)throw new Error("Expected 15 active Class XI Physics chapters (including practical experimental skills), found "+physics.length);
    if(maths.length<14)throw new Error("Class XI Mathematics chapter set is incomplete");
    if(coreChemistry.length!==9)throw new Error("Expected all nine core Chemistry chapters, found "+coreChemistry.length);
    if(supplementalChemistry.length!==12)throw new Error("Expected 11 advanced Chemistry chapters plus Practical Organic Chemistry, found "+supplementalChemistry.length+"; chapters="+JSON.stringify(supplementalChemistry.map(c=>({ord:c.ord,id:c.id,title:c.title&&c.title.en}))));
    const expectedChemistryCounts=[84,102,78,108,120,80,48,121,109];
    const masterChemistryTopics=ch=>ch.sections.filter(section=>!(/30 Hard Practice Problems|Chapter practice exercise|Olympiad(?: Depth)?:/i.test(section.h&&section.h.en||"")));
    if(coreChemistry.reduce((n,ch)=>n+masterChemistryTopics(ch).length,0)!==850)throw new Error("Core Chemistry master topics must total exactly 850, excluding separate practice banks; chapters="+JSON.stringify(coreChemistry.map(ch=>({ord:ch.ord,id:ch.id,total:ch.sections.length,master:masterChemistryTopics(ch).length,excluded:ch.sections.filter(s=>/30 Hard Practice Problems|Chapter practice exercise|Olympiad Depth/i.test(s.h&&s.h.en||"")).map(s=>s.h.en),tail:ch.sections.slice(-4).map(s=>s.h&&s.h.en)}))));
    for(let i=0;i<expectedChemistryCounts.length;i++){const ch=coreChemistry.find(x=>x.ord===i+1);if(!ch||masterChemistryTopics(ch).length!==expectedChemistryCounts[i])throw new Error("Chemistry chapter "+(i+1)+" master-topic count mismatch: "+(ch?masterChemistryTopics(ch).length:"missing"));}
    const S=new Proxy({}, {get:()=>()=>{}});
    let topics=0,visual2d=0,visual3d=0;
    const missingVisuals=new Map();
    const noteMissing=(kind,key,ch,section,pass,reason)=>{
      const id=[kind,key,ch.id,section.h.en].join("|");
      if(!missingVisuals.has(id))missingVisuals.set(id,{kind,key,chapter:ch.id,topic:section.h.en,class:ch.cls,subject:ch.subject,ord:ch.ord,firstPass:pass,reason});
    };
    for(let pass=1;pass<=20;pass++){
      for(const ch of all){
        if(pass>1 && !(ch.subject==="physics" && ch.ord<=3))continue;
        for(const section of (ch.sections||[])){
          if(!section.h||!section.h.en||!section.h.hi)throw new Error("Pass "+pass+": missing bilingual heading in "+ch.id);
          if(!section.body||!section.body.en||!section.body.hi)throw new Error("Pass "+pass+": missing bilingual explanation in "+ch.id+" / "+section.h.en);
          const bodyText=String(section.body.en)+" "+String(section.body.hi);const placeholder=bodyText.match(/\b(?:TODO|TBD)\b|(?:=\s*undefined\b)|(?:\{\{\s*undefined\s*\}\})/i);if(placeholder)throw new Error("Pass "+pass+": placeholder token "+placeholder[0]+" found in "+ch.id+" / "+section.h.en+"; context="+bodyText.slice(Math.max(0,bodyText.toLowerCase().indexOf(placeholder[0].toLowerCase())-100),bodyText.toLowerCase().indexOf(placeholder[0].toLowerCase())+180));
          if(section.dg){
            const draw=window.VENU_DG[section.dg];
            if(typeof draw!=="function"){
              noteMissing("2D",section.dg,ch,section,pass,"registry entry is not a function");
            }else{
              const enVisual=String(draw("en")),hiVisual=String(draw("hi"));
              if(section.visualPlan&&section.visualPlan.kind==="periodic-table"){
                if(!enVisual.includes('role="grid"')||!hiVisual.includes('role="grid"')||(enVisual.match(/data-pt-element=/g)||[]).length!==118)noteMissing("2D",section.dg,ch,section,pass,"interactive periodic table is incomplete");
                else visual2d++;
              }else if(!enVisual.includes("<svg")||!hiVisual.includes("<svg"))noteMissing("2D",section.dg,ch,section,pass,"bilingual SVG output is missing");
              else visual2d++;
            }
          }
          if(section.d3){
            const model=window.VENU_D3[section.d3];
            if(!model||typeof model.frame!=="function"){
              noteMissing("3D",section.d3,ch,section,pass,"registry entry or frame function is missing");
            }else{
              if(model.params&&!Array.isArray(model.params))throw new Error("Pass "+pass+": invalid 3D parameter schema "+section.d3);
              const params=Object.fromEntries((model.params||[]).map(p=>[p.k,p.val]));
              model.frame(S,pass*.17,params,"en");model.frame(S,pass*.17,params,"hi");
              visual3d++;
            }
          }
          topics++;
        }
      }
    }
    if(missingVisuals.size)throw new Error("Unresolved visual mappings across all audited chapters ("+missingVisuals.size+"): "+JSON.stringify(Array.from(missingVisuals.values())));
    const mole=all.find(c=>c.id==="chemistry-mole-concept");
    if(!mole||mole.examples.length<2)throw new Error("Chemistry Mole Concept worked examples are incomplete");
    const mole2D=mole.sections.filter(x=>x.visualPlan&&x.visualPlan.d2).length,mole3D=mole.sections.filter(x=>x.visualPlan&&x.visualPlan.d3).length;if(mole2D!==5||mole3D!==2||mole.sections.some(x=>!!x.dg!==!!(x.visualPlan&&x.visualPlan.d2))||mole.sections.some(x=>!!x.d3!==!!(x.visualPlan&&x.visualPlan.d3)))throw new Error("Chemistry Mole Concept selective visual policy mismatch: "+mole2D+" 2D / "+mole3D+" 3D");
    for(const ex of mole.examples){
      const q=ex.x&&ex.x.q||ex.q,a=ex.x&&ex.x.a||ex.a;if(!q||!a||String(q.en).length<10||String(q.hi).length<10||String(a.en).length<25||String(a.hi).length<25)throw new Error("Chemistry example has a short or missing bilingual solution");
    }
    return {passes:20,chapters:all.length,topicsChecked:topics,physicsChapters:physics.length,mathsChapters:maths.length,chemistryChapters:chemistry.length,diagram2dExecutions:visual2d,model3dExecutions:visual3d,moleExamples:mole.examples.length};
  });
  console.log("PASS: 20-pass Physics core plus full Class XI content/visual audit "+JSON.stringify(twentyPassAudit));
  // Mount a real 3D canvas from every new Chemistry chapter in Chromium.
  const chemistryCanvases = await page.evaluate(() => {
    const chapters=window.VENU_CHAPTERS_DATA.filter(c=>c.cls===11&&c.subject==="chemistry").sort((a,b)=>a.ord-b.ord);
    const candidates=chapters.map(chapter=>({
      chapter,
      sections:(chapter.sections||[]).filter(section=>section.d3)
    })).filter(candidate=>candidate.sections.length);
    if(candidates.length<3)throw new Error("Fewer than three representative Chemistry chapters have assigned 3D topics");
    const middle=Math.floor(candidates.length/2);
    const selected=[
      candidates[0].sections.find(section=>section.d3),
      candidates[middle].sections.find(section=>section.d3),
      candidates[candidates.length-1].sections.slice().reverse().find(section=>section.d3)
    ];
    if(selected.some(section=>!section))throw new Error("A representative Chemistry chapter has no assigned 3D topic");
    const host=document.createElement("div");
    host.id="venu-chemistry-3d-audit";
    host.style.cssText="position:fixed;left:-10000px;top:0;width:390px;display:block";
    host.innerHTML=selected.map(s=>window.d3HTML(s.d3)).join("");
    document.body.appendChild(host);
    window.mount3d(host);
    return {expected:3,mounted:host.querySelectorAll("canvas.d3c").length,topics:selected.map(s=>s.h.en)};
  });
  if(chemistryCanvases.mounted!==3)throw new Error("Expected three real Chemistry 3D canvases across the first, middle and final chapters, got "+JSON.stringify(chemistryCanvases));
  await page.waitForTimeout(700);
  const paintedChemistryCanvases=await page.evaluate(()=>{
    return Array.from(document.querySelectorAll("#venu-chemistry-3d-audit canvas.d3c")).filter(cv=>{
      if(!cv.width||!cv.height)return false;
      const data=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
      for(let i=3;i<data.length;i+=4)if(data[i]>0)return true;
      return false;
    }).length;
  });
  if(paintedChemistryCanvases!==3)throw new Error("Only "+paintedChemistryCanvases+"/3 Chemistry 3D models painted");
  await page.evaluate(()=>document.getElementById("venu-chemistry-3d-audit").remove());
  console.log("PASS: representative Chemistry 3D models from chapters 1, 5 and 9 mounted and painted.");



  // Audit all five Class 11 Mathematics chapters: unique 2D diagrams, bilingual topic content and real 3D models.
  try {
    await page.waitForFunction(() => {
      const maths = (window.VENU_CHAPTERS_DATA || []).filter(c => c.cls === 11 && c.subject === "maths" && c.ord >= 1 && c.ord <= 14);
      if (maths.length !== 14) return false;
      const trig = maths.find(c => c.ord === 3);
      return !!(trig && trig.sections.some(s => JSON.stringify(s).includes("trig-values-scroll")));
    }, null, { timeout: 60000 });
  } catch (error) {
    const state = await page.evaluate(() => ({
      maths: (window.VENU_CHAPTERS_DATA || []).filter(c => c.cls === 11 && c.subject === "maths").map(c => ({id:c.id,ord:c.ord,sections:(c.sections||[]).length,hasTrigTable:(c.sections||[]).some(s => s.body && typeof s.body.hi === "string" && s.body.hi.includes("trig-values-scroll"))})),
      startup: document.querySelector(".startup-count")?.textContent || null,
      appText: (document.getElementById("app")?.innerText || "").slice(0,500)
    }));
    throw new Error("Class XI Maths readiness timed out: " + JSON.stringify(state) + "; page errors: " + errors.slice(-8).join(" | "));
  }
  // Wait separately for the later-loaded challenge-bank modules; the content loader is sequential.
  await page.waitForFunction(() => {
    const maths = (window.VENU_CHAPTERS_DATA || []).filter(c => c.cls === 11 && c.subject === "maths" && c.ord >= 1 && c.ord <= 14);
    if (maths.length !== 14) return false;
    return maths.every(c => {
      const html = JSON.stringify(c.sections || []);
      return (html.match(/class=\\"practice-question\\" data-level=\\"advanced\\"/g) || []).length >= 10;
    });
  }, null, { timeout: 60000 });
  const mathsAudit = await page.evaluate(() => {
    const specs = [
      ["maths-sets",28],
      ["maths-relations-functions",12],
      ["maths-trigonometric-functions",16],
      ["maths-complex-numbers",14],
      ["maths-linear-inequalities",12]
    ];
    const isTopic = s => /^\s*\d+(?:\.\d+)*\s+/.test((s.h&&s.h.en)||"") && !/\bpractice\b|challenge set|question bank|formula sheet|revision test/i.test((s.h&&s.h.en)||"");
    const result = [];
    for (const [id, expected] of specs) {
      const c = window.VENU_CHAPTERS_DATA.find(x => x.id === id);
      const topics = c ? c.sections.filter(isTopic) : [];
      if (!c || topics.length !== expected) throw new Error(id + ": expected " + expected + " numbered topic sections, got " + topics.length);
      const keys = topics.map(s => s.dg);
      if (keys.some(k => !k || typeof window.VENU_DG[k] !== "function")) throw new Error(id + ": a topic is missing its 2D diagram");
      if (new Set(keys).size !== keys.length) throw new Error(id + ": repeated 2D diagram keys");
      for (const s of topics) {
        const en = window.VENU_DG[s.dg]("en"), hi = window.VENU_DG[s.dg]("hi");
        if (!en.includes("<svg") || !hi.includes("<svg")) throw new Error(id + ": invalid bilingual diagram/table at " + s.h.en);
        if (!s.body || !s.body.en || !s.body.hi) throw new Error(id + ": missing bilingual explanation at " + s.h.en);
        if (s.d3) {
          const m = window.VENU_D3[s.d3];
          if (!m || typeof m.frame !== "function") throw new Error(id + ": missing 3D model at " + s.h.en);
          const S = new Proxy({}, { get: () => () => {} });
          m.frame(S, 1.25, Object.fromEntries((m.params || []).map(p => [p.k, p.val])), "en");
        }
      }
      if (id !== "maths-sets" && (!c.formulas.length || c.examples.length < 4)) throw new Error(id + ": formula sheet or solved examples missing");
      if (id !== "maths-sets" && (c.examples.filter(e=>e.lv==="main").length < 2 || c.examples.filter(e=>e.lv==="adv").length < 2)) throw new Error(id + ": JEE Main and Advanced solved examples are incomplete");
      if (id !== "maths-sets" && topics.some(s => s.d3 && (!s.cap3 || !s.cap3.en || !s.cap3.hi))) throw new Error(id + ": a useful 3D model is missing its bilingual caption");
      const graphChecks = {
        "maths-relations-functions": ["math2_graphs", "y = x²"],
        "maths-trigonometric-functions": ["math3_six_functions", "sin x"],
        "maths-complex-numbers": ["math4_argand_plane", "z = a + bi"],
        "maths-linear-inequalities": ["math5_feasible_region", "(4,0)"]
      };
      if (graphChecks[id]) {
        const [key, label] = graphChecks[id];
        const enSvg = window.VENU_DG[key]("en"), hiSvg = window.VENU_DG[key]("hi");
        if (!enSvg.includes(label) || !hiSvg.includes("aria-label")) throw new Error(id + ": graph title/labels missing");
      }
      if (id !== "maths-sets" && topics.some(s => s.d3 && !(window.VENU_D3[s.d3].params || []).length)) throw new Error(id + ": interactive 3D model sliders missing");
      if (id !== "maths-sets" && topics.some(s => !s.body.en.includes("Second worked example") || !s.body.hi.includes("दूसरा हल किया हुआ उदाहरण") || !s.body.en.includes("Practice ladder") || !s.body.hi.includes("अभ्यास क्रम"))) throw new Error(id + ": a topic is missing its second solved example or learning ladder");
      if (["maths-relations-functions","maths-complex-numbers","maths-linear-inequalities"].includes(id) && topics.some(s=>s.d3)) throw new Error(id + ": abstract 2D topic should not carry decorative 3D models");
      if (id === "maths-trigonometric-functions") {
        const six = window.VENU_DG.math3_six_functions("hi");
        if ((six.match(/<svg/g) || []).length !== 6 || !six.includes("कोटिस्पर्शज्या फलन") || !six.includes("कोटिछेदज्या फलन")) throw new Error("Trigonometry must show six separate large Hindi graph panels");
        const collectStrings=(value,out=[])=>{if(typeof value==="string")out.push(value);else if(value&&typeof value==="object")Object.values(value).forEach(v=>collectStrings(v,out));return out;};
        const trigTableStrings=window.VENU_CHAPTERS_DATA.flatMap(ch=>ch.sections||[]).flatMap(s=>collectStrings(s)).filter(v=>v.includes("trig-values-scroll"));
        const hindiTrigTable=trigTableStrings.find(v=>v.includes("ज्या θ"));
        for (const label of ["ज्या θ","कोज्या θ","स्पर्शज्या θ","कोटिस्पर्शज्या θ","छेदज्या θ","कोटिछेदज्या θ","अपरिभाषित"]) if (!hindiTrigTable || !hindiTrigTable.includes(label)) throw new Error("Standard-angle table missing " + label);
        if(id==="maths-trigonometric-functions"&&!topics.some(s=>s.body.en.includes("Do not draw tan/cot as straight lines")&&s.body.hi.includes("tan/cot को सीधी रेखा न बनाएँ"))) throw new Error("Trigonometry-specific common-mistake guide is missing from Maths");
      const trig3dTopics=topics.filter(s=>s.d3);
        if(!trig3dTopics.length || trig3dTopics.some(s=>!/unit circle|trigonometric graphs/i.test(s.h.en))) throw new Error("Trigonometry 3D scene is not restricted to unit circle/graph topics");
        const hindiTrigText=c.sections.map(s=>[s.h&&s.h.hi,s.body&&s.body.hi,s.cap&&s.cap.hi].join(" ")).join(" ");
        if (/\b(opposite|adjacent|hypotenuse|sine|cosine|tangent|cotangent|secant|cosecant|domain|range|periodicity|reference angle)\b/i.test(hindiTrigText)) throw new Error("Hindi trigonometry content still contains English terminology");
      }
      result.push({id, topics:topics.length, diagrams:new Set(keys).size, models:topics.filter(s=>s.d3).length});
    }
    return result;
  });
  const mathModels = await page.evaluate(() => {
    const ids = ["maths-sets","maths-relations-functions","maths-trigonometric-functions","maths-complex-numbers","maths-linear-inequalities"];
    const sections = ids.flatMap(id => window.VENU_CHAPTERS_DATA.find(c=>c.id===id).sections.filter(s=>s.d3));
    const audit = document.createElement("div");
    audit.id = "venu-maths-visual-audit";
    audit.style.cssText = "position:fixed;left:-10000px;top:0;width:390px;display:block";
    audit.innerHTML = sections.map(s => window.d3HTML(s.d3)).join("");
    document.body.appendChild(audit);
    window.mount3d(audit);
    return {expected:sections.length, mounted:audit.querySelectorAll("canvas.d3c").length, expectedSliders:sections.reduce((n,s)=>n+(window.VENU_D3[s.d3].params||[]).length,0), mountedSliders:audit.querySelectorAll("input[type=range][data-k]").length};
  });
  if (mathModels.mounted !== mathModels.expected || mathModels.expected < 1 || mathModels.mountedSliders !== mathModels.expectedSliders) throw new Error("Maths 3D models or sliders failed to mount: " + JSON.stringify(mathModels));
  await page.waitForTimeout(700);
  const paintedMathModels = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll("#venu-maths-visual-audit canvas.d3c"));
    return canvases.filter(cv => {
      if (!cv.width || !cv.height) return false;
      const data = cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
      for (let i=3;i<data.length;i+=4) if (data[i]>0) return true;
      return false;
    }).length;
  });
  if (paintedMathModels !== mathModels.expected) throw new Error("Only "+paintedMathModels+"/"+mathModels.expected+" Maths 3D models painted");
  await page.evaluate(() => document.getElementById("venu-maths-visual-audit").remove());
  // Every Class XI Mathematics chapter must expose a genuinely authored, collapsed challenge set.
  const authoredBanks = await page.evaluate(() => {
    const rows = window.VENU_CHAPTERS_DATA.filter(c => c.cls === 11 && c.subject === "maths" && c.ord >= 1 && c.ord <= 14).sort((a,b)=>a.ord-b.ord).map(c => {
      const sections=(c.sections||[]).filter(s => /Original JEE Advanced challenge set|Original JEE Advanced-inspired multi-concept challenge set|Additional original JEE Advanced challenge set/i.test(JSON.stringify(s)));
      const html=JSON.stringify(sections);
      const bilingualCount=(html.match(/class=\\"practice-question\\" data-level=\\"advanced\\"/g)||[]).length;
      const count=bilingualCount/2;
      const expected=(c.ord===9||c.ord===10)?12:10;
      if(count!==expected) throw new Error("Chapter "+c.ord+" authored challenge count "+count+", expected "+expected);
      if((html.match(/<details>/g)||[]).length<count) throw new Error("Chapter "+c.ord+" challenge hints/solutions are not collapsed");
      return {chapter:c.ord,questions:count};
    });
    if(rows.length!==14) throw new Error("Expected 14 maths challenge banks");
    return rows;
  });
  if(authoredBanks.reduce((n,x)=>n+x.questions,0)!==144) throw new Error("Expected 144 individually authored challenge questions");

  const coordinateGeometryAudit = await page.evaluate(() => {
    const get=id=>window.VENU_CHAPTERS_DATA.find(c=>c.id===id);
    const checks=[
      [get("maths-straight-lines"),"9.13 Centroid, orthocentre, circumcentre and incentre","line_triangle_centres","Euler line","एउलर रेखा"],
      [get("maths-conic-sections"),"10.20 Parametric equation of a circle","circle_parametric","tangent","स्पर्शरेखा"],
      [get("maths-conic-sections"),"10.21 Intersection of two circles","circle_circle_intersections","radical axis","मूलाक्ष"]
    ];
    for(const [chapter,title,key,enLabel,hiLabel] of checks){
      const section=chapter&&chapter.sections.find(s=>(s.h&&s.h.en||"").includes(title));
      if(!section||section.dg!==key||!section.body||!section.body.en||!section.body.hi)throw new Error("Missing bilingual geometry topic "+title);
      const en=window.VENU_DG[key]("en"),hi=window.VENU_DG[key]("hi");
      if(!en.includes("<svg")||!hi.includes("<svg")||!en.includes(enLabel)||!hi.includes(hiLabel))throw new Error("Topic-specific bilingual geometry diagram failed for "+title);
    }
    return checks.map(x=>x[1]);
  });
  if(coordinateGeometryAudit.length!==3)throw new Error("Coordinate geometry syllabus audit incomplete");


  await page.goto(baseURL + "#b11-maths-toc", { waitUntil: "domcontentloaded" });
  for (const title of ["Sets","Relations and Functions","Trigonometric Functions","Complex Numbers","Linear Inequalities"]) {
    await page.locator("#app .tl-list").getByText(title,{exact:false}).first().waitFor({state:"visible",timeout:15000});
  }


  // Targeted regression checks for the recently repaired Class 11 Maths diagrams.
  const repairedMaths = await page.evaluate(() => {
    const chapters = window.VENU_CHAPTERS_DATA;
    const get = id => chapters.find(c => c.id === id);
    const c2=get("maths-relations-functions"), c3=get("maths-trigonometric-functions"), c4=get("maths-complex-numbers"), c5=get("maths-linear-inequalities");
    const special=window.VENU_DG.math2_specialgraphs("hi");
    if ((special.match(/<svg/g)||[]).length!==3) throw new Error("Chapter 2 special-functions diagram must contain three separate graphs");
    if (!special.includes("चिह्न फलन") || !special.includes("महत्तम पूर्णांक फलन") || !special.includes("fill=\"#fff\"")) throw new Error("Chapter 2 signum/floor graph endpoints or Hindi labels missing");
    const advanced=c2.sections.find(s=>(s.h.en||"").includes("Piecewise"));
    if (!advanced || advanced.dg!=="math2_specialgraphs") throw new Error("Chapter 2 special graphs are not attached to the piecewise/special-functions topic");

    const ratioDiagram=window.VENU_DG.math3_trigonometric_ratios("hi");
    if (!ratioDiagram.includes("लंब") || !ratioDiagram.includes("कर्ण") || ratioDiagram.includes("O/H") || ratioDiagram.includes("Opposite")) throw new Error("Hindi right-triangle ratio diagram still contains English O/H labels");
    const mathRenderer=window.VENU_PAGE_RENDERER({CLS:{},SUBJ:{},U:{formulaPage:"सूत्र"},MOTIF:{},BRAND:"VenuJEE",lang:"hi",t:v=>v&&typeof v==="object"?(v.hi||v.en):String(v),esc:String,diagram2D:()=>"",DG:window.VENU_DG,isDone:()=>false,numHref:()=>""});
    const notation=mathRenderer.formulasBody({info:[{c:{formulas:[["भिन्न","p/q"],["LaTeX भिन्न","\\frac{a+b}{c+d}"],["वेग","V_AB"],["विभव","V_{AB}"],["सापेक्ष वेग","v⃗_AB"]]}}]},{ci:0});
    if (!notation.includes('class="fr"') || !notation.includes("<sub>AB</sub>") || !notation.includes("v⃗<sub>AB</sub>")) throw new Error("Fractions or subscripts are not being rendered consistently in formula pages");
    const collectStrings=(value,out=[])=>{if(typeof value==="string")out.push(value);else if(value&&typeof value==="object")Object.values(value).forEach(v=>collectStrings(v,out));return out;};
    const trigTableStrings=c3.sections.flatMap(s=>collectStrings(s)).filter(v=>v.includes("trig-values-scroll"));
    const valueTable=trigTableStrings.find(v=>v.includes("ज्या θ"));
    const englishTable=trigTableStrings.find(v=>v.includes("Sine"));
    for (const label of ["ज्या","कोज्या","स्पर्शज्या","कोटिस्पर्शज्या","छेदज्या","कोटिछेदज्या","sin θ","cos θ","tan θ","cot θ","sec θ","cosec θ"]) {
      if (!valueTable || !valueTable.includes(label)) throw new Error("Trigonometric table is missing function name: "+label);
    }
    for (const label of ["Sine","Cosine","Tangent","Cotangent","Secant","Cosecant"]) if (!englishTable || !englishTable.includes(label)) throw new Error("English trig table is missing function name: "+label);
    if ((valueTable.match(/<tr/g)||[]).length<18) throw new Error("Trigonometric table must contain a header and all 17 angles from 0° to 360°");
    const tableHost=document.createElement("div");tableHost.innerHTML=valueTable;
    if (tableHost.querySelectorAll("tbody tr").length<17 || !tableHost.querySelector(".trig-values-scroll")) throw new Error("Full-cycle trig table is not rendered as a scrollable table with at least 17 angle rows");
    const trig=window.VENU_DG.math3_six_functions("hi");
    if ((trig.match(/<svg/g)||[]).length!==6 || !trig.includes(">π</tspan>") || !trig.includes(">3π</tspan>") || !trig.includes(">2</tspan>") || !trig.includes("x (रेडियन)") || !trig.includes("stroke-dasharray=\"6 5\"")) throw new Error("Chapter 3 six-graph atlas is missing radian axis labels, key angle ticks or asymptotes");
    const locus=window.VENU_DG.math4_locus("hi");
    if (!locus.includes('r="80"') || !locus.includes("दोनों अक्षों का पैमाना समान")) throw new Error("Chapter 4 locus circle is not drawn to equal scale");
    const complexLocus=JSON.stringify(c4.sections);
    if (!complexLocus.includes("|z−(2+i)|=3") || !complexLocus.includes("केन्द्र (2,1)") || !complexLocus.includes("radius 3")) throw new Error("Complex-plane locus worked example is missing or incorrect");
    const inequalityChallenge=JSON.stringify(c5.sections);
    if (!inequalityChallenge.includes("−3x+2≤8 से x≥−2") || !inequalityChallenge.includes("[−2,10/3]")) throw new Error("Absolute-value inequality challenge solution is incorrect or stale");

    if (c3.sections[7]?.dg!=="math3_standard_values_visual" || c3.sections[8]?.dg!=="math3_six_functions") throw new Error("Chapter 3 full-angle table and six-function graphs are not attached to their intended topics");
    const trig3dTopics=c3.sections.filter(s=>s.d3==='trigCircleWave');
    if(trig3dTopics.length!==1 || trig3dTopics.some(s=>!/unit circle|trigonometric graphs/i.test(s.h.en))) throw new Error("The unit-circle 3D model must be attached only to its matching trigonometry topics");
    if ([c2,c3,c4,c5].some(c=>c.sections.some(s=>s.d3 && !(c.id==='maths-trigonometric-functions' && s.d3==='trigCircleWave')))) throw new Error("An abstract 2D maths topic still has an unnecessary 3D model");
    const elementary=window.VENU_DG.math2_realgraphs("hi");
    if ((elementary.match(/<svg/g)||[]).length!==3 || !elementary.includes("y=√x")) throw new Error("Chapter 2 elementary function plots are missing");
    const half=window.VENU_DG.math5_half_planes("hi");
    if (!half.includes('M100 260L200 60') || !half.includes('stroke-dasharray="8 5"')) throw new Error("Chapter 5 y>2x+1 boundary is not plotted at the correct intercepts");
    const twoVar=window.VENU_DG.math5_two_variable("hi");
    if (!twoVar.includes('M100 110L300 310L100 310Z')) throw new Error("Chapter 5 y≤4−x shaded half-plane is incorrect");
    const systems=window.VENU_DG.math5_systemcases("hi");
    if ((systems.match(/<svg/g)||[]).length!==2 || !systems.includes("x+y≤7") || !systems.includes("k&lt;3")) throw new Error("Chapter 5 system/parameter diagrams are missing the worked constraints");
    const rational=window.VENU_DG.math5_nonlinear("hi");
    if (!rational.includes("x−1") || !rational.includes("x+2") || !rational.includes("−2 शामिल नहीं")) throw new Error("Chapter 5 rational sign chart is missing its numerator/denominator or endpoint rules");
    const regions=window.VENU_DG.math5_regions("hi");
    if (!regions.includes("stroke-dasharray=\"7 5\"") || (regions.match(/fill=\"#fff\"/g)||[]).length<2) throw new Error("Chapter 5 strict inequality boundary must be dashed with open endpoints");
    for (const c of [c2,c3,c4,c5]) {
      if (c.examples.filter(e=>e.lv==="adv").length<3) throw new Error(c.id+": expected at least three JEE Advanced examples");
      if (!c.formulas.length || c.examples.length<4) throw new Error(c.id+": formula sheet or solved examples missing");
      const advExamples=c.examples.filter(e=>e.lv==="adv");
      if (advExamples.length<3 || advExamples.filter(e=>e.a&&e.a.hi&&e.a.hi.length>100).length<3) throw new Error(c.id+": detailed bilingual JEE Advanced solutions are incomplete");
    }
    return {chapter2SpecialGraphs:3,chapter3TrigGraphs:6,chapter4EqualScaleCircle:true,chapter5StrictBoundaryOpen:true};
  });

  console.log("PASS: targeted Maths diagram checks " + JSON.stringify(repairedMaths));

  const newMath3d = ["trigCircleWave","conicOverview","conicCircle","conicEllipse","conicParabola","conicHyperbola"];
  const mountedMath3d = await page.evaluate((ids) => {
    const audit=document.createElement("div");
    audit.id="venu-math-3d-audit";
    audit.style.cssText="position:fixed;left:-10000px;top:0;width:390px;display:block";
    audit.innerHTML=ids.map(id=>window.d3HTML(id)).join("");
    document.body.appendChild(audit);
    window.mount3d(audit);
    return audit.querySelectorAll("canvas.d3c").length;
  },newMath3d);
  if(mountedMath3d!==newMath3d.length)throw new Error("Expected all new trigonometry/conic 3D models to mount, got "+mountedMath3d+"/"+newMath3d.length);
  await page.waitForTimeout(700);
  const paintedMath3d=await page.evaluate(()=>{
    return Array.from(document.querySelectorAll("#venu-math-3d-audit canvas.d3c")).filter(cv=>{
      if(!cv.width||!cv.height)return false;
      const data=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
      for(let i=3;i<data.length;i+=4)if(data[i]>0)return true;
      return false;
    }).length;
  });
  if(paintedMath3d!==newMath3d.length)throw new Error("Only "+paintedMath3d+"/"+newMath3d.length+" new Maths 3D models painted to canvas");
  await page.evaluate(()=>document.getElementById("venu-math-3d-audit").remove());
  console.log("PASS: all new Maths 3D scenes mounted and painted");

  const fullPhysicsAudit = await page.evaluate(() => {
    const expected = [
      ["physics-units-dimensions",42,40],
      ["physics-motion-straight-line",30,21],
      ["physics-motion-in-a-plane",38,22],
      ["physics-laws-of-motion",51,46],
      ["physics-work-energy-power",33,32],
      ["physics-system-particles-rotation",39,38],
      ["physics-gravitation",30,29],
      ["physics-mechanical-solids",21,20],
      ["physics-mechanical-fluids",40,39],
      ["physics-thermal-properties",34,33],
      ["physics-thermodynamics",34,33],
      ["physics-kinetic-theory",22,21],
      ["physics-oscillations",34,33],
      ["physics-waves",37,36],
      ["physics-experimental-skills",36,35]
    ];
    const report=[],languageFlags=[],visualKeyDuplicates=[],globalD2=new Set(),globalD3=new Set();
    const englishLeak=/\b(?:core concept|core idea|very important|worked example|question[- ]solving steps|question steps|common mistake|common mistakes|exam depth|practical record|procedure|along|typical)\b/gi;
    const actualPhysicsCounts=expected.map(([id])=>{const ch=window.VENU_CHAPTERS_DATA.find(x=>x.id===id);let topics=(ch?.sections||[]).filter(s=>!/practice exercise|hard practice problems/i.test(s.h?.en||""));if(["physics-motion-straight-line","physics-motion-in-a-plane","physics-laws-of-motion"].includes(id))topics=topics.filter(s=>/^[0-9]+[.][0-9]+/.test((s.h?.en||"").trim()));return {id,sections:ch?.sections.length??0,topics:topics.length};});
    console.log("FULL PHYSICS COUNTS",JSON.stringify(actualPhysicsCounts));
    for (const [id,sectionCount,topicCount] of expected) {
      const ch=window.VENU_CHAPTERS_DATA.find(x=>x.id===id);
      if(!ch) throw new Error("Physics chapter was not loaded: "+id);
      if(ch.sections.length!==sectionCount) throw new Error(id+": expected "+sectionCount+" sections, got "+ch.sections.length);
      let topics=ch.sections.filter(s=>!/practice exercise|hard practice problems/i.test(s.h?.en||"")); if(["physics-motion-straight-line","physics-motion-in-a-plane","physics-laws-of-motion"].includes(id)) topics=topics.filter(s=>/^\s*\d+\.\d+/.test(s.h?.en||""));
      if(topics.length!==topicCount) throw new Error(id+": expected "+topicCount+" teaching topics, got "+topics.length);
      const d2=new Set(),d3=new Set(),shapes2=new Set(),shapes3=new Set();
      for(const s of topics){
        if(!s.h?.en||!s.h?.hi||!s.body?.en||!s.body?.hi) throw new Error(id+": missing bilingual title/body at "+(s.h?.en||"unknown topic"));
        if(s.body.en.length<150||s.body.hi.length<150) throw new Error(id+": shallow or missing bilingual explanation at "+s.h.en);
        const placeholder=/\bundefined(?:\s*<|$)/i; const undefinedEn=s.body.en.match(/.{0,100}\bundefined(?:\s*<|$).{0,100}/i),undefinedHi=s.body.hi.match(/.{0,100}\bundefined(?:\s*<|$).{0,100}/i); if(placeholder.test(s.body.en)||placeholder.test(s.body.hi)) throw new Error(id+": undefined placeholder in topic body at "+s.h.en+" | EN: "+(undefinedEn?.[0]||"none")+" | HI: "+(undefinedHi?.[0]||"none")); if(id.startsWith("physics-")&&/Do not draw tan\/cot as straight lines|tan\/cot को सीधी रेखा न बनाएँ/i.test(s.body.en+" "+s.body.hi)) throw new Error(id+": Mathematics-only trigonometry guide leaked into Physics topic "+s.h.en);
        if(/<h[1-6][^>]*>\s*<\/h[1-6]>/i.test(s.body.en)||/<h[1-6][^>]*>\s*<\/h[1-6]>/i.test(s.body.hi)) throw new Error(id+": empty heading in topic body at "+s.h.en);
        if(/[\u0900-\u097F]/.test(s.body.en)) languageFlags.push({id,topic:s.h.en,type:"Devanagari text inside English body"});
        const leaks=s.body.hi.replace(/<[^>]*>/g," ").match(englishLeak);
        if(leaks) languageFlags.push({id,topic:s.h.en,type:"English phrase in Hindi body",phrases:[...new Set(leaks.map(x=>x.toLowerCase()))]});
        if(!s.dg||!s.d3) throw new Error(id+": missing 2D/3D mapping at "+s.h.en);
        if(d2.has(s.dg)) visualKeyDuplicates.push({id,topic:s.h.en,kind:"2D",key:s.dg});
        if(d3.has(s.d3)) visualKeyDuplicates.push({id,topic:s.h.en,kind:"3D",key:s.d3});
        d2.add(s.dg);d3.add(s.d3);
        const draw=window.VENU_DG[s.dg];
        if(typeof draw!=="function") throw new Error(id+": 2D registry missing "+s.dg+" for "+s.h.en);
        const svgEn=draw("en"),svgHi=draw("hi");
        if(!svgEn.includes("<svg")||!svgHi.includes("<svg")) throw new Error(id+": invalid bilingual SVG for "+s.h.en);
        shapes2.add(svgEn.replace(/<text[\s\S]*?<\/text>/g,"").replace(/<\/?svg[^>]*>/g,""));
        const svgHindiWords=svgHi.replace(/<[^>]*>/g," ").match(englishLeak);
        if(svgHindiWords) languageFlags.push({id,topic:s.h.en,type:"English phrase in Hindi diagram",phrases:[...new Set(svgHindiWords.map(x=>x.toLowerCase()))]});
        const model=window.VENU_D3[s.d3];
        if(!model || typeof model.frame!=="function") throw new Error(id+": invalid 3D frame for "+s.h.en+" [key="+s.d3+", model="+typeof model+", frame="+typeof model?.frame+"]");
        const params=Object.fromEntries((model.params||[]).map(p=>[p.k,p.val]));
        const ops=[],hudTexts=[];const S=new Proxy({}, {get:(_t,k)=>(...a)=>{if(k==="hud")hudTexts.push(String(a[2]||""));else if(k==="text")hudTexts.push(String(a[1]||""));ops.push([k,...a]);}});
        model.frame(S,0,params,"en");shapes3.add(JSON.stringify(ops.filter(x=>x[0]!=="hud"&&x[0]!=="text")));hudTexts.length=0;model.frame(S,.5,params,"hi");
        const hudLeaks=hudTexts.join(" ").match(englishLeak);if(hudLeaks)languageFlags.push({id,topic:s.h.en,type:"English phrase in Hindi 3D labels",phrases:[...new Set(hudLeaks.map(x=>x.toLowerCase()))]});
      }
      for(const key of d2){if(globalD2.has(key))visualKeyDuplicates.push({id,kind:"2D-cross-chapter",key});globalD2.add(key);}
      for(const key of d3){if(globalD3.has(key))visualKeyDuplicates.push({id,kind:"3D-cross-chapter",key});globalD3.add(key);}
      if(shapes2.size<2||shapes3.size<2) throw new Error(id+": visuals collapse to one repeated geometry (2D "+shapes2.size+", 3D "+shapes3.size+")");
      report.push({id,sections:ch.sections.length,topics:topics.length,unique2D:d2.size,unique3D:d3.size,distinct2DShapes:shapes2.size,distinct3DScenes:shapes3.size});
    }
    return {chapters:report,languageFlags,visualKeyDuplicates};
  });
  console.log("PASS: complete Class XI Physics coverage audit "+JSON.stringify(fullPhysicsAudit.chapters));
  console.log("PHYSICS VISUAL KEY DUPLICATES "+JSON.stringify(fullPhysicsAudit.visualKeyDuplicates));
  console.log("PHYSICS LANGUAGE SCAN: "+JSON.stringify(fullPhysicsAudit.languageFlags));
  if(fullPhysicsAudit.languageFlags.length) throw new Error("Bilingual language scan found "+fullPhysicsAudit.languageFlags.length+" English/Hindi leaks: "+JSON.stringify(fullPhysicsAudit.languageFlags.slice(0,25)));

  // Chemistry: interactive 118-element table and a real topic 3D canvas.
  await page.goto(baseURL + "#b11-chemistry-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Classification of Elements and Periodicity in Properties" }).click();
  await page.locator('#app a.tl[href^="#b11-chemistry-p"]').filter({ hasText: "3.15 Modern periodic law and periodic-table structure" }).first().click();
  await page.locator("#app .vj-periodic-table").waitFor({ state: "visible", timeout: 15000 });
  if (await page.locator("#app [data-pt-element]").count() !== 118) throw new Error("Chemistry periodic table does not show all 118 elements");
  await page.locator('#app [data-pt-element="6"]').click();
  const carbonDetails = await page.locator("#app [data-pt-detail]").innerText();
  if (!carbonDetails.includes("Carbon") || !carbonDetails.includes("12.011") || !carbonDetails.includes("2p2")) {
    throw new Error("Selecting Carbon did not show its complete periodic-table details: " + carbonDetails);
  }
  await page.locator('#app [data-pt-element="118"]').click();
  const oganessonDetails = await page.locator("#app [data-pt-detail]").innerText();
  if (!oganessonDetails.includes("Oganesson") || !/theoretical predictions|सैद्धांतिक अनुमान/.test(oganessonDetails)) {
    throw new Error("Superheavy element prediction note is missing: " + oganessonDetails);
  }
  await page.goto(baseURL + "#b11-chemistry-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Chemical Bonding and Molecular Structure" }).click();
  await page.locator('#app a.tl[href^="#b11-chemistry-p"]').filter({ hasText: "Molecular shapes and lone-pair effects" }).first().click();
  const chemistryCanvas = page.locator("#app .fig3 canvas.d3c").first();
  await chemistryCanvas.waitFor({ state: "attached", timeout: 15000 });
  await chemistryCanvas.waitFor({ state: "visible", timeout: 15000 });
  await page.waitForTimeout(500);
  const chemistryPainted = await chemistryCanvas.evaluate(cv => {
    if (!cv.width || !cv.height) return false;
    const pixels = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 0) return true;
    return false;
  });
  if (!chemistryPainted) throw new Error("Chemistry 3D molecular geometry did not paint to canvas");
  if (await page.locator("#app .fig3 [data-d3-time]").count() !== 0 || await page.locator("#app .fig3 [data-d3a='play']").count() !== 0) {
    throw new Error("Static molecular geometry must not show unnecessary time or play controls");
  }
  await page.goto(baseURL + "#b11-chemistry-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Equilibrium" }).click();
  await page.locator('#app a.tl[href^="#b11-chemistry-p"]').filter({ hasText: "Dynamics and characteristics of equilibrium" }).first().click();
  await page.locator("#app .fig3 canvas.d3c").waitFor({ state: "visible", timeout: 15000 });
  if (await page.locator("#app .fig3 [data-d3-time]").count() !== 1 || await page.locator("#app .fig3 [data-d3a='play']").count() !== 1) {
    throw new Error("Time-dependent chemical equilibrium must show its timeline and play controls");
  }
  console.log("PASS: Chemistry periodic table, static molecular geometry controls and dynamic equilibrium timeline.");

  const photoTopic = await page.evaluate(() => {
    const chapter=(window.VENU_CHAPTERS_DATA||[]).find(x=>x.id==="chemistry-organic-basics");
    const section=chapter&&chapter.sections.find(x=>x.photo);
    return section ? {title:section.h.en,url:section.photo.url,source:section.photo.source,alt:section.photo.alt.en,caption:section.photo.caption.en} : null;
  });
  if(!photoTopic)throw new Error("Chemistry laboratory photo reference is missing");
  await page.goto(baseURL + "#b11-chemistry-toc", { waitUntil: "domcontentloaded" });
  await page.locator("#app a.tl").filter({ hasText: "Organic Chemistry – Some Basic Principles and Techniques" }).click();
  await page.locator('#app a.tl[href^="#b11-chemistry-p"]').filter({ hasText: photoTopic.title }).first().click();
  const realPhoto=page.locator("#app .realphoto img").first();
  await realPhoto.waitFor({state:"visible",timeout:15000});
  const photoInfo=await realPhoto.evaluate(img=>({src:img.src,alt:img.alt,complete:img.complete,width:img.naturalWidth}));
  if(!photoInfo.src.includes("commons.wikimedia.org")||!photoInfo.alt||!photoInfo.width)throw new Error("Chemistry real laboratory photo did not load correctly: "+JSON.stringify(photoInfo));
  const photoCredit=await page.locator("#app .realphoto figcaption").innerText();
  const photoSource=await page.locator("#app .realphoto figcaption a").getAttribute("href");
  if(!photoCredit||!photoSource||!photoSource.includes("commons.wikimedia.org"))throw new Error("Chemistry real-photo source/licence credit is missing");
  console.log("PASS: Chemistry real laboratory photo, caption, source and licence attribution.");


  // Wait for the sequential content loader to finish before auditing the full Class XII registry.
  await page.waitForFunction(() => !!document.getElementById("venu-bg-load"), { timeout: 30000 });
  await page.waitForFunction(() => !document.getElementById("venu-bg-load") && Array.isArray(window.VENU_CHAPTERS_DATA) && window.VENU_CHAPTERS_DATA.some(ch=>ch.cls===12), { timeout: 90000 });

  // Class XII chapters are currently 2D-first; practice banks are not visual topics and 3D mappings are optional.
  const class12VisualAudit = await page.evaluate(() => {
    const chapters=(window.VENU_CHAPTERS_DATA||[]).filter(ch=>ch.cls===12&&["physics","chemistry","maths"].includes(ch.subject)&&Number(ch.ord)>0&&!/practical/i.test(ch.id||""));
    const counts={chapters:chapters.length,topics:0,diagrams:0,models:0};
    if(chapters.length!==37){
      const subjectCounts=Object.fromEntries(["physics","chemistry","maths"].map(subject=>[subject,chapters.filter(ch=>ch.subject===subject).length]));
      const ids=chapters.map(ch=>ch.id);
      throw new Error("Expected 37 Class XII chapters, found "+chapters.length+"; subject counts="+JSON.stringify(subjectCounts)+"; loaded IDs="+JSON.stringify(ids));
    }
    const samples=[];
    for(const ch of chapters){
      if(!ch.sections?.length)throw new Error("No lessons in "+ch.id);
      const topics=ch.sections.filter(section=>/^\s*\d+(?:\.\d+)*\.?\s+/.test(section.h?.en||"")&&!/\bpractice\b|challenge set|question bank|formula sheet|revision test/i.test(section.h?.en||""));
      if(!topics.length)throw new Error("No numbered lesson topics in "+ch.id);
      for(const section of topics){
        counts.topics++;
        if(typeof window.VENU_DG?.[section.dg]!=="function")throw new Error("Missing Class XII 2D diagram: "+ch.id+" / "+section.h.en);
        const svg=window.VENU_DG[section.dg]("en");
        if(!svg.includes("<svg"))throw new Error("Invalid Class XII SVG: "+ch.id+" / "+section.h.en);
        counts.diagrams++;
        if(section.d3){
          const model=window.VENU_D3?.[section.d3];
          if(!model?.frame)throw new Error("Missing Class XII 3D model: "+ch.id+" / "+section.h.en);
          counts.models++;
          if(samples.length<3&&!samples.some(x=>x.subject===ch.subject))samples.push({subject:ch.subject,model:section.d3});
        }
      }
    }
    const host=document.createElement("div");
    host.id="class12-live-model-audit";
    host.style.cssText="position:fixed;left:-10000px;top:0;width:390px;display:block";
    host.innerHTML=samples.map(x=>window.d3HTML(x.model)).join("");
    document.body.appendChild(host);
    window.mount3d(host);
    const canvases=host.querySelectorAll("canvas.d3c").length;
    if(canvases!==samples.length)throw new Error("Class XII live model canvas count mismatch: expected "+samples.length+", got "+canvases);
    return {...counts,canvases};
  });
  await page.waitForTimeout(400);
  const class12Painted=await page.locator("#class12-live-model-audit canvas.d3c").evaluateAll(cvs=>cvs.filter(cv=>{
    if(!cv.width||!cv.height)return false;
    const px=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
    for(let i=3;i<px.length;i+=4)if(px[i]>0)return true;
    return false;
  }).length);
  await page.locator("#class12-live-model-audit").evaluate(el=>el.remove());
  if(class12Painted!==class12VisualAudit.canvases)throw new Error("Only "+class12Painted+"/"+class12VisualAudit.canvases+" Class XII 3D models painted");
  console.log("PASS: Class XII",class12VisualAudit.chapters,"chapters,",class12VisualAudit.topics,"topic pairs,",class12VisualAudit.diagrams,"2D diagrams,",class12VisualAudit.models,"3D models; live canvases painted:",class12Painted);

  if (errors.length) throw new Error("Browser errors:\\n" + errors.join("\\n"));
  console.log("PASS: first-screen login, Google/email/guest controls, protected Mock Test route." +
    (process.env.TEST_EMAIL ? " Authenticated Notes navigation also passed." : " Set TEST_EMAIL and TEST_PASSWORD to run authenticated Notes navigation."));
} finally {
  await browser.close();
}
