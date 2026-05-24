# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: feedback_wall_ai.spec.js >> Submitting Feedback >> feedback count increments after posting
- Location: tests\feedback_wall_ai.spec.js:69:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=/(80)/')
Expected: visible
Error: strict mode violation: locator('text=/(80)/') resolved to 2 elements:
    1) <span class="text-xs text-gray-400">24/280</span> aka getByText('/280')
    2) <p class="text-xs text-gray-400 mt-3">80d ago</p> aka getByText('80d ago')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=/(80)/')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Feedback Wall" [level=1] [ref=e5]
    - paragraph [ref=e6]: Share your thoughts — no login needed
  - main [ref=e7]:
    - generic [ref=e8]:
      - heading "Post Your Feedback" [level=2] [ref=e9]
      - generic [ref=e10]:
        - textbox "Your name (optional)" [ref=e11]
        - textbox "Your feedback... (required, max 280 characters)" [ref=e12]
        - generic [ref=e13]:
          - generic [ref=e14]: 0/280
          - button "Post Feedback" [ref=e15] [cursor=pointer]
    - generic [ref=e16]:
      - heading "Recent Feedbacks(80)" [level=2] [ref=e17]:
        - text: Recent Feedbacks
        - generic [ref=e18]: (80)
      - generic [ref=e19]:
        - combobox [ref=e20]:
          - option "Last 7 Days"
          - option "Last 1 Month"
          - option "Last 3 Months" [selected]
          - option "Last 6 Months"
          - option "Year to Date"
        - button "Summarize" [ref=e21] [cursor=pointer]
    - generic [ref=e22]:
      - generic [ref=e23]:
        - paragraph [ref=e24]: Anonymous
        - paragraph [ref=e25]: Count test 1778404224491
        - paragraph [ref=e26]: 0s ago
      - generic [ref=e27]:
        - paragraph [ref=e28]: Tester_1778404222227
        - paragraph [ref=e29]: Named feedback test 1778404222227
        - paragraph [ref=e30]: 2s ago
      - generic [ref=e31]:
        - paragraph [ref=e32]: Anonymous
        - paragraph [ref=e33]: Clear test message
        - paragraph [ref=e34]: 2s ago
      - generic [ref=e35]:
        - paragraph [ref=e36]: Anonymous
        - paragraph [ref=e37]: Anonymous test 1778404221664
        - paragraph [ref=e38]: 3s ago
      - generic [ref=e39]:
        - paragraph [ref=e40]: Anonymous
        - paragraph [ref=e41]: Summary reset test 1778404002727
        - paragraph [ref=e42]: 3m ago
      - generic [ref=e43]:
        - paragraph [ref=e44]: Anonymous
        - paragraph [ref=e45]: Grid test 1778403997399
        - paragraph [ref=e46]: 3m ago
      - generic [ref=e47]:
        - paragraph [ref=e48]: Anonymous
        - paragraph [ref=e49]: Count test 1778403993789
        - paragraph [ref=e50]: 3m ago
      - generic [ref=e51]:
        - paragraph [ref=e52]: Anonymous
        - paragraph [ref=e53]: Clear test message
        - paragraph [ref=e54]: 3m ago
      - generic [ref=e55]:
        - paragraph [ref=e56]: Tester_1778403987957
        - paragraph [ref=e57]: Named feedback test 1778403987957
        - paragraph [ref=e58]: 3m ago
      - generic [ref=e59]:
        - paragraph [ref=e60]: Anonymous
        - paragraph [ref=e61]: Anonymous test 1778403986544
        - paragraph [ref=e62]: 3m ago
      - generic [ref=e63]:
        - paragraph [ref=e64]: Anonymous
        - paragraph [ref=e65]: Summary reset test 1778403955901
        - paragraph [ref=e66]: 4m ago
      - generic [ref=e67]:
        - paragraph [ref=e68]: Anonymous
        - paragraph [ref=e69]: Grid test 1778403953689
        - paragraph [ref=e70]: 4m ago
      - generic [ref=e71]:
        - paragraph [ref=e72]: Anonymous
        - paragraph [ref=e73]: Count test 1778403952043
        - paragraph [ref=e74]: 4m ago
      - generic [ref=e75]:
        - paragraph [ref=e76]: Anonymous
        - paragraph [ref=e77]: Clear test message
        - paragraph [ref=e78]: 4m ago
      - generic [ref=e79]:
        - paragraph [ref=e80]: Anonymous
        - paragraph [ref=e81]: Anonymous test 1778403949092
        - paragraph [ref=e82]: 4m ago
      - generic [ref=e83]:
        - paragraph [ref=e84]: Tester_1778403949690
        - paragraph [ref=e85]: Named feedback test 1778403949690
        - paragraph [ref=e86]: 4m ago
      - generic [ref=e87]:
        - paragraph [ref=e88]: Anonymous
        - paragraph [ref=e89]: Summary reset test 1778403909305
        - paragraph [ref=e90]: 5m ago
      - generic [ref=e91]:
        - paragraph [ref=e92]: Anonymous
        - paragraph [ref=e93]: Grid test 1778403904421
        - paragraph [ref=e94]: 5m ago
      - generic [ref=e95]:
        - paragraph [ref=e96]: Anonymous
        - paragraph [ref=e97]: Count test 1778403900542
        - paragraph [ref=e98]: 5m ago
      - generic [ref=e99]:
        - paragraph [ref=e100]: Anonymous
        - paragraph [ref=e101]: Clear test message
        - paragraph [ref=e102]: 5m ago
      - generic [ref=e103]:
        - paragraph [ref=e104]: Tester_1778403896364
        - paragraph [ref=e105]: Named feedback test 1778403896364
        - paragraph [ref=e106]: 5m ago
      - generic [ref=e107]:
        - paragraph [ref=e108]: Anonymous
        - paragraph [ref=e109]: Anonymous test 1778403894658
        - paragraph [ref=e110]: 5m ago
      - generic [ref=e111]:
        - paragraph [ref=e112]: Anonymous
        - paragraph [ref=e113]: Summary reset test 1778403862435
        - paragraph [ref=e114]: 6m ago
      - generic [ref=e115]:
        - paragraph [ref=e116]: Anonymous
        - paragraph [ref=e117]: Grid test 1778403860060
        - paragraph [ref=e118]: 6m ago
      - generic [ref=e119]:
        - paragraph [ref=e120]: Anonymous
        - paragraph [ref=e121]: Count test 1778403858226
        - paragraph [ref=e122]: 6m ago
      - generic [ref=e123]:
        - paragraph [ref=e124]: Anonymous
        - paragraph [ref=e125]: Clear test message
        - paragraph [ref=e126]: 6m ago
      - generic [ref=e127]:
        - paragraph [ref=e128]: Anonymous
        - paragraph [ref=e129]: Anonymous test 1778403854585
        - paragraph [ref=e130]: 6m ago
      - generic [ref=e131]:
        - paragraph [ref=e132]: Tester_1778403855494
        - paragraph [ref=e133]: Named feedback test 1778403855494
        - paragraph [ref=e134]: 6m ago
      - generic [ref=e135]:
        - paragraph [ref=e136]: Test User
        - paragraph [ref=e137]: This is a test feedback for the wall!
        - paragraph [ref=e138]: 1d ago
      - generic [ref=e139]:
        - paragraph [ref=e140]: Ashok
        - paragraph [ref=e141]: Need to improve the quality
        - paragraph [ref=e142]: 1d ago
      - generic [ref=e143]:
        - paragraph [ref=e144]: Divya Menon
        - paragraph [ref=e145]: Would like to see a history feature so past sessions can be revisited and compared.
        - paragraph [ref=e146]: 1d ago
      - generic [ref=e147]:
        - paragraph [ref=e148]: Anonymous
        - paragraph [ref=e149]: Outstanding tool! The AI summary nailed all the key themes from our 50-person session.
        - paragraph [ref=e150]: 2d ago
      - generic [ref=e151]:
        - paragraph [ref=e152]: Rajesh Nayak
        - paragraph [ref=e153]: The auto-refresh every 5 seconds is great but could be configurable — maybe 10s or 30s for large groups.
        - paragraph [ref=e154]: 3d ago
      - generic [ref=e155]:
        - paragraph [ref=e156]: Isha Goswami
        - paragraph [ref=e157]: Clean, fast, and no-fuss. Exactly what we needed for quick team retrospectives.
        - paragraph [ref=e158]: 4d ago
      - generic [ref=e159]:
        - paragraph [ref=e160]: Anonymous
        - paragraph [ref=e161]: Would be great to have a presenter mode — full screen wall with no form visible.
        - paragraph [ref=e162]: 5d ago
      - generic [ref=e163]:
        - paragraph [ref=e164]: Naveen Bhat
        - paragraph [ref=e165]: Very impressed with the overall quality. Used it in back-to-back workshops with 0 issues.
        - paragraph [ref=e166]: 6d ago
      - generic [ref=e167]:
        - paragraph [ref=e168]: Anonymous
        - paragraph [ref=e169]: Feedback wall is great but I wish it had a countdown timer so participants know when to stop posting.
        - paragraph [ref=e170]: 7d ago
      - generic [ref=e171]:
        - paragraph [ref=e172]: Pallavi Tiwari
        - paragraph [ref=e173]: The AI categories are accurate and clearly labelled. Makes debriefing sessions much faster.
        - paragraph [ref=e174]: 9d ago
      - generic [ref=e175]:
        - paragraph [ref=e176]: Chirag Shah
        - paragraph [ref=e177]: The summarize button is one of the best features. It saves so much analysis time after a session.
        - paragraph [ref=e178]: 9d ago
      - generic [ref=e179]:
        - paragraph [ref=e180]: Anonymous
        - paragraph [ref=e181]: Would benefit from a word cloud visualisation of the most common words in feedback.
        - paragraph [ref=e182]: 13d ago
      - generic [ref=e183]:
        - paragraph [ref=e184]: Usha Menon
        - paragraph [ref=e185]: Absolutely loved the live wall experience. It encourages real-time participation!
        - paragraph [ref=e186]: 16d ago
      - generic [ref=e187]:
        - paragraph [ref=e188]: Farhan Qureshi
        - paragraph [ref=e189]: The API error messages are not very user-friendly. Could use better wording.
        - paragraph [ref=e190]: 19d ago
      - generic [ref=e191]:
        - paragraph [ref=e192]: Anonymous
        - paragraph [ref=e193]: Best tool for collecting post-session reflections. Will definitely recommend to colleagues.
        - paragraph [ref=e194]: 22d ago
      - generic [ref=e195]:
        - paragraph [ref=e196]: Rekha Nath
        - paragraph [ref=e197]: Wish feedbacks could be grouped by topic automatically — the AI feature partially does this but it is manual.
        - paragraph [ref=e198]: 26d ago
      - generic [ref=e199]:
        - paragraph [ref=e200]: Aditya Mishra
        - paragraph [ref=e201]: Love how fast the form submits. No noticeable lag at all.
        - paragraph [ref=e202]: 30d ago
      - generic [ref=e203]:
        - paragraph [ref=e204]: Anonymous
        - paragraph [ref=e205]: The app went down during our session due to a server timeout. Very inconvenient!
        - paragraph [ref=e206]: 34d ago
      - generic [ref=e207]:
        - paragraph [ref=e208]: Sneha Jain
        - paragraph [ref=e209]: Would love a QR code generator so participants can scan and post directly from their phones.
        - paragraph [ref=e210]: 37d ago
      - generic [ref=e211]:
        - paragraph [ref=e212]: Girish Kumar
        - paragraph [ref=e213]: AI summary should also show percentage breakdown per sentiment — would make reports more useful.
        - paragraph [ref=e214]: 40d ago
      - generic [ref=e215]:
        - paragraph [ref=e216]: Anonymous
        - paragraph [ref=e217]: The colours of the cards are lovely. Feels like actual sticky notes on a board!
        - paragraph [ref=e218]: 43d ago
      - generic [ref=e219]:
        - paragraph [ref=e220]: Shweta Bansal
        - paragraph [ref=e221]: "Feature request: allow images or emojis in feedbacks. Would make it more expressive."
        - paragraph [ref=e222]: 46d ago
      - generic [ref=e223]:
        - paragraph [ref=e224]: Varun Khanna
        - paragraph [ref=e225]: Really clean and intuitive. No tutorial needed — I figured it out in under a minute.
        - paragraph [ref=e226]: 49d ago
      - generic [ref=e227]:
        - paragraph [ref=e228]: Anonymous
        - paragraph [ref=e229]: The wall takes too long to load when there are more than 100 feedbacks. Please add lazy loading.
        - paragraph [ref=e230]: 54d ago
      - generic [ref=e231]:
        - paragraph [ref=e232]: Lalita Nambiar
        - paragraph [ref=e233]: Used this at a faculty development programme — extremely smooth experience from start to finish.
        - paragraph [ref=e234]: 56d ago
      - generic [ref=e235]:
        - paragraph [ref=e236]: Manish Tiwari
        - paragraph [ref=e237]: Would appreciate timestamps that show the actual date and time, not just relative time.
        - paragraph [ref=e238]: 60d ago
      - generic [ref=e239]:
        - paragraph [ref=e240]: Anonymous
        - paragraph [ref=e241]: Sometimes feedback cards overlap on smaller screens. Please test on different devices.
        - paragraph [ref=e242]: 64d ago
      - generic [ref=e243]:
        - paragraph [ref=e244]: Pooja Reddy
        - paragraph [ref=e245]: The AI summary grouped our product feedback perfectly into relevant themes. Very useful!
        - paragraph [ref=e246]: 67d ago
      - generic [ref=e247]:
        - paragraph [ref=e248]: Anonymous
        - paragraph [ref=e249]: App loads fine on desktop but feels cramped on a phone. Needs a better mobile layout.
        - paragraph [ref=e250]: 70d ago
      - generic [ref=e251]:
        - paragraph [ref=e252]: Siddharth Bose
        - paragraph [ref=e253]: Would love a moderator view to delete spam or offensive posts.
        - paragraph [ref=e254]: 73d ago
      - generic [ref=e255]:
        - paragraph [ref=e256]: Kavita Singh
        - paragraph [ref=e257]: The anonymous posting option is key for honest feedback. Great decision to keep login out of scope.
        - paragraph [ref=e258]: 77d ago
      - generic [ref=e259]:
        - paragraph [ref=e260]: Anonymous
        - paragraph [ref=e261]: Please add an export to CSV feature so we can analyse feedbacks offline.
        - paragraph [ref=e262]: 80d ago
      - generic [ref=e263]:
        - paragraph [ref=e264]: Arjun Verma
        - paragraph [ref=e265]: The 5-second auto-refresh is perfect. I can see new feedbacks appear live without refreshing.
        - paragraph [ref=e266]: 85d ago
      - generic [ref=e267]:
        - paragraph [ref=e268]: Nisha Chandran
        - paragraph [ref=e269]: Search or filter by name would make it easier to track specific participant feedback.
        - paragraph [ref=e270]: 87d ago
      - generic [ref=e271]:
        - paragraph [ref=e272]: Anonymous
        - paragraph [ref=e273]: Fantastic app! Used it during an IIM workshop and got 40+ responses in 10 minutes.
        - paragraph [ref=e274]: 91d ago
      - generic [ref=e275]:
        - paragraph [ref=e276]: Tanvir Ahmed
        - paragraph [ref=e277]: The form validation is strict. Would appreciate a friendlier error message when the message is too long.
        - paragraph [ref=e278]: 96d ago
      - generic [ref=e279]:
        - paragraph [ref=e280]: Ananya Gupta
        - paragraph [ref=e281]: Simple and effective. Perfect for quick pulse checks in team meetings.
        - paragraph [ref=e282]: 98d ago
      - generic [ref=e283]:
        - paragraph [ref=e284]: Rohit Desai
        - paragraph [ref=e285]: Please add pagination — loading hundreds of feedbacks at once makes the page very slow.
        - paragraph [ref=e286]: 102d ago
      - generic [ref=e287]:
        - paragraph [ref=e288]: Anonymous
        - paragraph [ref=e289]: AI categorisation is spot on! It correctly identified all the themes from our session.
        - paragraph [ref=e290]: 106d ago
      - generic [ref=e291]:
        - paragraph [ref=e292]: Sunita Patel
        - paragraph [ref=e293]: Wish there was a way to filter feedbacks by category or keyword.
        - paragraph [ref=e294]: 109d ago
      - generic [ref=e295]:
        - paragraph [ref=e296]: Vivek Rao
        - paragraph [ref=e297]: The colour-coded cards make it so easy to scan feedback at a glance. Love this feature.
        - paragraph [ref=e298]: 113d ago
      - generic [ref=e299]:
        - paragraph [ref=e300]: Anonymous
        - paragraph [ref=e301]: Backend crashes when too many people post at the same time. Not great for large events.
        - paragraph [ref=e302]: 117d ago
      - generic [ref=e303]:
        - paragraph [ref=e304]: Deepa Krishnan
        - paragraph [ref=e305]: Character counter on the message box would be very helpful. Hard to know when I am hitting the limit.
        - paragraph [ref=e306]: 121d ago
      - generic [ref=e307]:
        - paragraph [ref=e308]: Aarav Joshi
        - paragraph [ref=e309]: Excellent tool for classroom feedback. Students loved the anonymity feature.
        - paragraph [ref=e310]: 126d ago
      - generic [ref=e311]:
        - paragraph [ref=e312]: Anonymous
        - paragraph [ref=e313]: The AI summary feature is impressive but it takes too long to load.
        - paragraph [ref=e314]: 130d ago
      - generic [ref=e315]:
        - paragraph [ref=e316]: Meera Pillai
        - paragraph [ref=e317]: Would love the ability to upvote or like feedbacks that resonate.
        - paragraph [ref=e318]: 134d ago
      - generic [ref=e319]:
        - paragraph [ref=e320]: Suresh Iyer
        - paragraph [ref=e321]: Great concept for collecting real-time feedback. We used it in our workshop and it worked brilliantly.
        - paragraph [ref=e322]: 138d ago
      - generic [ref=e323]:
        - paragraph [ref=e324]: Anonymous
        - paragraph [ref=e325]: The app sometimes freezes on mobile. Please fix the responsiveness issues.
        - paragraph [ref=e326]: 143d ago
      - generic [ref=e327]:
        - paragraph [ref=e328]: Priya Nair
        - paragraph [ref=e329]: Would really appreciate a dark mode option. Eyes get tired in bright mode at night.
        - paragraph [ref=e330]: 145d ago
      - generic [ref=e331]:
        - paragraph [ref=e332]: Karan Mehta
        - paragraph [ref=e333]: Love the sticky-note style cards! Very creative design choice.
        - paragraph [ref=e334]: 149d ago
      - generic [ref=e335]:
        - paragraph [ref=e336]: Anonymous
        - paragraph [ref=e337]: Response times are too slow when loading the feedback list. Please optimise!
        - paragraph [ref=e338]: 153d ago
      - generic [ref=e339]:
        - paragraph [ref=e340]: Riya Sharma
        - paragraph [ref=e341]: The interface feels a bit cluttered. Would love a cleaner dashboard layout.
        - paragraph [ref=e342]: 157d ago
```

# Test source

```ts
  1   | // @ts-check
  2   | import { test, expect } from '@playwright/test';
  3   | 
  4   | test.describe('Page Load', () => {
  5   |   test('shows the header and subtitle', async ({ page }) => {
  6   |     await page.goto('/');
  7   |     await expect(page.getByRole('heading', { name: 'Feedback Wall' })).toBeVisible();
  8   |     await expect(page.getByText('Share your thoughts — no login needed')).toBeVisible();
  9   |   });
  10  | 
  11  |   test('shows the feedback form', async ({ page }) => {
  12  |     await page.goto('/');
  13  |     await expect(page.getByPlaceholder('Your name (optional)')).toBeVisible();
  14  |     await expect(page.getByPlaceholder(/Your feedback/)).toBeVisible();
  15  |     await expect(page.getByRole('button', { name: 'Post Feedback' })).toBeVisible();
  16  |   });
  17  | 
  18  |   test('shows summarize button and period selector', async ({ page }) => {
  19  |     await page.goto('/');
  20  |     await expect(page.getByRole('button', { name: 'Summarize' })).toBeVisible();
  21  |     await expect(page.locator('select')).toBeVisible();
  22  |   });
  23  | });
  24  | 
  25  | test.describe('Feedback Form Validation', () => {
  26  |   test('shows error when submitting empty message', async ({ page }) => {
  27  |     await page.goto('/');
  28  |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  29  |     await expect(page.getByText('Message is required.')).toBeVisible();
  30  |   });
  31  | 
  32  |   test('character counter updates as user types', async ({ page }) => {
  33  |     await page.goto('/');
  34  |     const textarea = page.getByPlaceholder(/Your feedback/);
  35  |     await expect(page.getByText('0/280')).toBeVisible();
  36  |     await textarea.fill('Hello world');
  37  |     await expect(page.getByText('11/280')).toBeVisible();
  38  |   });
  39  | });
  40  | 
  41  | test.describe('Submitting Feedback', () => {
  42  |   test('anonymous feedback appears on the wall', async ({ page }) => {
  43  |     await page.goto('/');
  44  |     const msg = `Anonymous test ${Date.now()}`;
  45  |     await page.getByPlaceholder(/Your feedback/).fill(msg);
  46  |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  47  |     await expect(page.getByText(msg)).toBeVisible();
  48  |   });
  49  | 
  50  |   test('named feedback shows the author name', async ({ page }) => {
  51  |     await page.goto('/');
  52  |     const name = `Tester_${Date.now()}`;
  53  |     const msg = `Named feedback test ${Date.now()}`;
  54  |     await page.getByPlaceholder('Your name (optional)').fill(name);
  55  |     await page.getByPlaceholder(/Your feedback/).fill(msg);
  56  |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  57  |     await expect(page.getByText(msg)).toBeVisible();
  58  |     await expect(page.getByText(name)).toBeVisible();
  59  |   });
  60  | 
  61  |   test('form clears after successful submission', async ({ page }) => {
  62  |     await page.goto('/');
  63  |     const textarea = page.getByPlaceholder(/Your feedback/);
  64  |     await textarea.fill('Clear test message');
  65  |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  66  |     await expect(textarea).toHaveValue('');
  67  |   });
  68  | 
  69  |   test('feedback count increments after posting', async ({ page }) => {
  70  |     await page.goto('/');
  71  | 
  72  |     // Wait for feedbacks to load and get initial count
  73  |     await page.waitForTimeout(1000);
  74  |     const countText = await page.locator('text=/\\(\\d+\\)/').textContent().catch(() => null);
  75  |     const before = countText ? parseInt(countText.replace(/[()]/g, '')) : 0;
  76  | 
  77  |     await page.getByPlaceholder(/Your feedback/).fill(`Count test ${Date.now()}`);
  78  |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  79  | 
> 80  |     await expect(page.locator(`text=/(${before + 1})/`)).toBeVisible({ timeout: 5000 });
      |                                                          ^ Error: expect(locator).toBeVisible() failed
  81  |   });
  82  | });
  83  | 
  84  | test.describe('Feedback Wall Display', () => {
  85  |   test('shows empty state message when no feedbacks exist', async ({ page }) => {
  86  |     // This test is skipped if feedbacks already exist in the DB
  87  |     await page.goto('/');
  88  |     await page.waitForTimeout(1000);
  89  |     const cards = page.locator('.grid > div');
  90  |     const count = await cards.count();
  91  |     if (count === 0) {
  92  |       await expect(page.getByText('No feedbacks yet. Be the first to post!')).toBeVisible();
  93  |     }
  94  |   });
  95  | 
  96  |   test('feedback cards are displayed in a grid', async ({ page }) => {
  97  |     await page.goto('/');
  98  |     // Post a feedback to ensure at least one exists
  99  |     await page.getByPlaceholder(/Your feedback/).fill(`Grid test ${Date.now()}`);
  100 |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  101 |     await expect(page.locator('.grid')).toBeVisible();
  102 |     await expect(page.locator('.grid > div').first()).toBeVisible();
  103 |   });
  104 | });
  105 | 
  106 | test.describe('AI Summarize Feature', () => {
  107 |   test('period selector has correct options', async ({ page }) => {
  108 |     await page.goto('/');
  109 |     const select = page.locator('select');
  110 |     await expect(select.locator('option[value="7d"]')).toHaveText('Last 7 Days');
  111 |     await expect(select.locator('option[value="1m"]')).toHaveText('Last 1 Month');
  112 |     await expect(select.locator('option[value="3m"]')).toHaveText('Last 3 Months');
  113 |     await expect(select.locator('option[value="6m"]')).toHaveText('Last 6 Months');
  114 |     await expect(select.locator('option[value="ytd"]')).toHaveText('Year to Date');
  115 |   });
  116 | 
  117 |   test('summarize button is disabled when there are no feedbacks', async ({ page }) => {
  118 |     await page.goto('/');
  119 |     await page.waitForTimeout(1000);
  120 |     const cards = page.locator('.grid > div');
  121 |     const count = await cards.count();
  122 |     if (count === 0) {
  123 |       await expect(page.getByRole('button', { name: 'Summarize' })).toBeDisabled();
  124 |     }
  125 |   });
  126 | 
  127 |   test('changing period resets existing summary', async ({ page }) => {
  128 |     await page.goto('/');
  129 |     // Post a feedback so summarize is enabled
  130 |     await page.getByPlaceholder(/Your feedback/).fill(`Summary reset test ${Date.now()}`);
  131 |     await page.getByRole('button', { name: 'Post Feedback' }).click();
  132 |     await page.waitForTimeout(500);
  133 | 
  134 |     // Click summarize and wait for result or loading state
  135 |     const summarizeBtn = page.getByRole('button', { name: /Summarize|Analyzing/ });
  136 |     await summarizeBtn.click();
  137 |     await page.waitForTimeout(500);
  138 | 
  139 |     // Change period — summary panel should disappear
  140 |     await page.locator('select').selectOption('7d');
  141 |     await expect(page.getByRole('heading', { name: /AI Summary/ })).toBeHidden({ timeout: 3000 });
  142 |   });
  143 | });
  144 | 
```