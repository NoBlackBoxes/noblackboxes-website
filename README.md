# noblackboxes-website
The website of No Black Boxes — https://noblackboxes.org

## How the site is organised

| Folder / file | What it holds |
|---|---|
| `index.html` | The home page |
| `nbb-foundation/`, `order-kit/`, … | One folder per page. The folder name is the web address, so don't rename them |
| `_includes/head.html` | Analytics, fonts and the link to the shared stylesheet |
| `_includes/nav.html` | The menu (desktop and mobile), shared by every page |
| `_includes/footer.html` | The footer, shared by every page |
| `assets/css/style.css` | Shared styles: colours, fonts, menu, footer, buttons |
| `assets/js/main.js` | Shared scripts: mobile menu and scroll fade-in |
| `image/` | All images |
| `archived/` | Old pages that are no longer linked |

## How pages are put together

GitHub Pages builds the site with Jekyll each time a change is committed.
Every page starts with two lines of `---` and pulls in the three shared pieces
(head, nav and footer) with one `include` line each.

- To change the **menu or footer** on every page, edit the file in `_includes/`.
- To change **colours or fonts** across the site, edit the `:root` block at the top of `assets/css/style.css`.
- Styles used by only one page stay in that page's own `<style>` block.

To make a new page, copy an existing page folder, rename it, and edit the content between the menu and the footer.
