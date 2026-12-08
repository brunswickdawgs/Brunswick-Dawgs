# Brunswick Dawgs website

Your website uses your original bulldog logo and supplied flyers, with red, black, and silver branding. It is a static website: no installation, build command, or paid website builder is required.

## Preview on your computer

Unzip the package and open index.html in a browser. Keep the assets folder, styles.css, and script.js alongside it. On phones, a hosted website is the easiest way to preview the complete experience.

## Publish on GitHub Pages

1. Create a GitHub repository for the website, for example brunswick-dawgs. A public repository works with GitHub Free.
2. Upload the extracted files and assets folder into the repository root. Upload the contents, not the ZIP or an extra enclosing folder. index.html must be at the top level.
3. Commit your files to main.
4. Open Settings → Pages. Choose Deploy from a branch, main, and / (root), then Save.
5. Wait for deployment and open the website address GitHub provides.

## Connect your GoDaddy domain

After purchasing your domain, add it under GitHub repository Settings → Pages → Custom domain first. In the domain's GoDaddy DNS management, use these records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

Replace YOUR-GITHUB-USERNAME with the actual account or organization name; do not include the repository name. Replace conflicting website records only; preserve email records. Allow DNS propagation, then enable Enforce HTTPS in GitHub Pages when available.

Official setup references (checked November 17, 2026):
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## What works now

- Navigation to football, cheer, about, sponsors, updates, and contact.
- Four sponsorship levels with the benefits from the supplied flyer.
- Selecting a sponsorship updates the contact area and prepares a text message.
- Call and text buttons open a visitor's device apps; nothing sends automatically.
- Expandable FAQs and links to full-size flyers.
- Responsive styles and a collapsible phone navigation menu.

## Content to add when confirmed

- Registration dates, fees, registration link, age cutoff rules, and required paperwork.
- Cheer eligibility, coordinator, and program details.
- Practice locations and game schedule.
- Team email, official social accounts, and approved sponsor logos/names.
- Payment link if you want online sponsorship payments later.

The site currently directs inquiries to Coach Tipp at 912-818-9290. It does not process registrations, collect payments, store inquiries, or send messages itself. There is no backend or account system. Confirm affiliation wording in the supplied logo/flyers before public launch. No tax-exempt or tax-deductibility claims were added.

## Edit your website

index.html contains all text and section content. styles.css contains colors and responsive layouts. script.js handles the menu and sponsorship selection. The assets folder contains your unmodified images. Replace coming-soon information directly in index.html as details become available. Add confirmed supporters in the supporters section, and place top-tier sponsor logos prominently on the homepage.

## Validation

JavaScript syntax and local image/anchor references checked. Desktop browser preview verified; sponsor selection, navigation, and FAQ expansion tested. Responsive breakpoints are included; physical-phone call/text behavior and production hosting require checking after launch. No GitHub repository, domain, or production deployment was configured in this delivery.


## Board update — November 29, 2026
Added about.html and board.html, an About Us submenu, supplied Dawgs logo without Pop Warner, and BYSA logo in each footer. Board portraits and biographies are explicitly pending. Replace portrait placeholders with approved images and biographies. The letterhead provides the board-page background, with opaque panels protecting legibility. The logo keeps FOOTBALL exactly as supplied.
