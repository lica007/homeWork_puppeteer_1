let page;

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto("https://github.com/team", {
      waitUntil: 'networkidle0',
      timeout: 15000
    });
  });

  test("The h1 header content'", async () => {
    const title = "GitHub · Change is constant. GitHub keeps you ahead. · GitHub";
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const title2 = await page.title();
    expect(title2).toEqual(title);
  }, 15000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 3000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    const nameButton = "Get started with Team";
    await page.waitForSelector(btnSelector, {
      visible: true,
      timeout: 10000,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain(nameButton);
  }, 15000);
});

describe("Page titles Github", () => {

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto("https://github.com/features/copilot", {
      waitUntil: 'networkidle0',
      timeout: 15000
    });
  });
  
  test("The 'For Business' header content", async () => {
    const nameTitle = "GitHub Copilot Business · GitHub";
    const btnSelector = await page.$("a[data-testid='SubNav-root-link'][data-analytics-event*='for_business']");
    await btnSelector.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const actual = await page.title();
    expect(actual).toContain(nameTitle);
  }, 15000);

  test("The title of the start button page", async () => {
    const nameTitle = "Signup to GitHub Copilot Pro · GitHub";
    const btnSelector = await page.$("[data-analytics-event*='get_started_for_free']");
    await btnSelector.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const actual = await page.title();
    expect(actual).toContain(nameTitle);
  }, 15000)

  test("The title of the blog page Github", async () => {
    const nameTitle = "GitHub Copilot Archives - The GitHub Blog";
    const btnSelector = await page.$("[data-analytics-event*='explore_the_github_blog'] a");
    await btnSelector.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const actual = await page.title();
    expect(actual).toContain(nameTitle);
  }, 15000);
});