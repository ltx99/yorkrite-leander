# York Rite Leander

Website for C.O. Jones Chapter No. 141, C.O. Jones Council No. 86, and Leander Commandery No. 118 (yorkriteleander.org). Static site served by GitHub Pages.

## Online payments (`pay/`)

Dues, degree fees, and donations for the Chapter and Council use PayPal Checkout. All settings are in the `CONFIG` block near the bottom of `pay/index.html`:

- `clientId` / `sandbox`: PayPal app Client ID. Use the Sandbox ID while testing, then the Live ID with `sandbox: false`. Only the public Client ID belongs in this repo.
- `feePercent` / `feeFixed`: the account's PayPal rate, used for the optional "cover the fee" amount.
- `notifyUrl`: the Google Apps Script web app that emails the Secretary/Recorder a copy of each payment. The script is in `apps-script/Code.gs`.
- `duesYear` and the `ITEMS` list: prices and the dues year.

Links can preselect an item: `pay/?item=dues-chapter`, `pay/?item=donation&body=Council`.

Until the new checkout goes live, the site links to `dues/`, which uses the existing PayPal buttons.

## To do

- [ ] Switch `pay/index.html` to the Live PayPal Client ID (`sandbox: false`) and run one small real payment.
- [ ] Point the home page Pay Dues buttons and the Chapter/Council Pay Dues and Donate buttons at `pay/` instead of `dues/`, and remove the `noindex` tag from `pay/index.html`.
- [ ] Set the thank-you page as the return URL on the PayPal Donate button.
