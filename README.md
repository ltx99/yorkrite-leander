# York Rite Leander

Website for C.O. Jones Chapter No. 141, C.O. Jones Council No. 86, and Leander Commandery No. 118 (yorkriteleander.org). Static site served by GitHub Pages.

## Online payments (`pay/`)

Dues, degree fees, and donations for the Chapter and Council use PayPal Checkout. All settings are in the `CONFIG` block near the bottom of `pay/index.html`:

- `clientId` / `sandbox`: PayPal app Client ID. Use the Sandbox ID while testing, then the Live ID with `sandbox: false`. The Client ID is public; the Secret never goes in this repo.
- `feePercent` / `feeFixed`: the account's PayPal rate, used for the optional "cover the fee" amount.
- `notifyUrl`: Google Apps Script web app that emails the Secretary/Recorder (secretarycojones@gmail.com) a copy of each payment. The script and its setup steps are in `apps-script/Code.gs`.
- `duesYear` and the `ITEMS` list: prices and the dues year.

Links can preselect an item: `pay/?item=dues-chapter`, `pay/?item=donation&body=Council`.

## To do

Go live with the new checkout:
- [ ] Create the Live PayPal app and put the Live Client ID in `pay/index.html` (`sandbox: false`).
- [ ] Run one small real payment and confirm the Sec/Rec email shows the right PayPal fee and net amount.
- [ ] Point the home page Pay Dues buttons and the Chapter/Council Donate buttons at `pay/` instead of `dues/`, and remove the `noindex` tag from `pay/index.html`.
- [ ] Set the thank-you page (https://yorkriteleander.org/thank-you/) as the return URL on the Donate button in PayPal.

Domain move cleanup:
- [x] Turn on Enforce HTTPS in Settings > Pages once GitHub issues the certificate.
- [ ] Verify yorkriteleander.org in GitHub account Settings > Pages (TXT record in Fastmail DNS).
- [ ] Point the old cojonesyorkrite.org dues page at https://yorkriteleander.org/dues/.
- [ ] Remove the old site files from Fastmail once the GitHub site has run without problems for a while.

Security housekeeping:
- [ ] Restrict the Formspree contact form to the yorkriteleander.org domain.
- [ ] Remove secretarycojones@gmail.com from code comments and this README (the address only needs to live in the Apps Script project).
- [ ] Confirm the published events Google Sheet tab holds only event listings.
- [ ] Optional: have the Apps Script check each transaction with PayPal before emailing, so fake notices are ignored. The PayPal Secret would live only in Apps Script's Script Properties, never in this repo.
- [ ] Add the Treasurer to `RECIPIENTS` in the Apps Script when ready (then Deploy > Manage deployments > edit > New version).
