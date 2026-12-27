LIFE HUB: deploy and install
============================

FILES
  index.html            the app
  manifest.webmanifest  install info (name, icon, colours)
  sw.js                 makes it work offline
  icons/                app icons
  .nojekyll             tells GitHub Pages to serve files as-is

OPTION A: NETLIFY (about 1 minute)
  1. Go to https://app.netlify.com/drop
  2. Drag the whole life-hub folder (or the unzipped contents) onto the page.
  3. Netlify gives you a https link. Open it on your phone.

OPTION B: GITHUB PAGES
  1. Create a new GitHub repository (it can be private if your plan allows Pages, otherwise public).
  2. Upload every file and the icons folder (including .nojekyll) to the repository root.
  3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
  4. After a minute your app is at https://YOUR-NAME.github.io/REPO-NAME/

INSTALL ON PHONE
  iPhone (Safari):  Share button > Add to Home Screen
  Android (Chrome): menu (3 dots) > Install app / Add to Home screen

MOVING YOUR DATA
  Data is stored in each browser on each device. Use Backup on your computer,
  then Restore inside the installed app on your phone.

UPDATING LATER
  Upload the new index.html and change VERSION in sw.js (e.g. lifehub-v2).

SYNC & SAFETY (new)
  Settings > "Sync devices" connects an encrypted private GitHub repo.
  Settings > "Safety copies" lists automatic restore points kept on this device.
  Use a SEPARATE private repository for sync data, never the repository that serves this app.

PERFORMANCE (new)
  Net Worth > Equities now starts with a Performance panel: total return per position,
  closed positions with holding period, annualised return, results by year.
  To add past buys without changing holdings, tick "log only" in the Trade Log.

BILL ESTIMATOR (new)
  Home > Utils now starts with a Monthly bill estimator for electricity and gas:
  enter usage (or meter readings) and your tariff to see the expected bill.

WORK TAB
  The Work tab (schedule, pay, pay calculator, tasks, leave and sick days, Lithuanian
  public holidays) is the 5th tab. Its data is included in Backup, Safety copies and Sync.

SWIPE & MOBILE LAYOUT
  On phones and tablets, swipe left or right to move between Life Hub, Home, Net, School and Work.
  Swipes that start on a scrolling strip, a chart, a form field or the very edge of the screen are ignored.
  Home > Utils: the utility log shows the latest two months, with a button for older months.
  Net Worth on phones: Snapshot, Report, API keys, exchange rates and Reset live under the ... menu.

LATEST CHANGES
  Home > Utils: redesigned utility log (colour-coded water / electricity / gas cards on phones,
  full-width table on desktop, latest two months shown with a button for older months).
  Net Worth on phones: smaller "+ Add" button; the ... menu opens as a sheet that is always on screen.

IMPORT TRADES (Net Worth > Equities > "Import trades & check your history")
  Drop Trading 212 trade-confirmation PDFs (many at once), a Trading 212 history CSV, or a Degiro
  Transactions CSV. Rows are previewed first; nothing changes until you press Import.
  Imports go into the trade log only (holdings and cash are not changed).
  Stock splits are applied to earlier trades from the "Stock splits" list.
  degiro_closed_positions.csv (separate file) can be dropped in the same box.

IMPORTING TRADES (Net > Equities > "Import trades & check your history")
  Drop Trading 212 trade-confirmation PDFs (many at once), a Trading 212 history CSV, or a Degiro
  Transactions CSV. Review the preview, then Import. Imports go into the trade log only: holdings
  and cash are not changed. Stock splits are handled in the "Stock splits" section.
  degiro_closed_positions.csv (separate file) holds closed-position results read from screenshots.

UPDATE (v11)
  - Trading 212 sell confirmations: reads "Total Amount" correctly and uses Trading 212's own "Total result" as the realised profit.
  - Net Worth remembers the tab you were on after a refresh; on phones the currency list shows only the symbol.
  - Home > Utils: desktop card view (with cost-split bars and a monthly trend chart) plus a Table/Card toggle.
  - New app icon.

ICON FILES (v12)
  The icons now have new file names (icons/hub-*.png) so old cached copies can never be served.
  Upload the whole icons folder together with index.html, sw.js and manifest.webmanifest.
  Check: open  YOUR-SITE/icons/hub-512.png  in a browser. You should see the four-tile icon.

UPDATE (v13)
  - Net > Equities: trade log now has search, filters, paging and Edit; stock names are saved with trades.
  - Click a flagged position ("Review ->") to see its problem log: every trade with the running share count after splits,
    likely causes and one-click fixes (already-adjusted trades, duplicates, missing buys / sells).
  - Import shows an audit (rows read / ready / skipped and why) and fills Degiro tickers from the ISIN.
  - Trading 212 PDFs of any size are read (fixes the Nike PDF). Open positions show P/L in dollars and euros.

UPDATE (v14) - Degiro files
  Net > Equities > Import: drop BOTH Degiro files (Account statement and Transactions CSV) at once.
  - Transactions: Degiro's own split and listing-change rows are recognised and no longer counted as trades
    (this was the cause of the wrong GOOG / GOOGL totals); free shares (spin-offs) are kept; wrapped names are joined.
  - Account statement: dividends (net of tax, in EUR), deposits and withdrawals, splits. Fees and interest are summarised.
  - Performance shows a "Degiro account" card (money in, money out, worth now).
  - Already imported the old way? Open the flagged GOOGL row and press "Remove them (keeps the split)".

UPDATE (v15) - Dividends, tax and fees
  Net > Equities > Trade Log:
  - Add dividends, returns of capital and free (spin-off / bonus) shares by hand; the list now shows dividends too, with Gross, Tax withheld and Net, and totals for whatever you filter.
  - Dividends can be edited (amounts, broker, type). Import preview: pick the broker per row or for all rows.
  - Performance: Fees paid now includes Degiro connection fees and ADR fees (interest shown separately), and a table of dividends and tax withheld by year and country with CSV export for your tax return.
  - Degiro dividend total is now net of tax reversals and ADR fees, at Degiro's real dollars-to-euro rates.
