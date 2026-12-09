# York Rite Leander

Website for C.O. Jones Chapter No. 141, C.O. Jones Council No. 86, and Leander Commandery No. 118 (yorkriteleander.org). Static site served by GitHub Pages.

## Online payments (`pay/`)

Dues, degree fees, and donations for the Chapter and Council use PayPal Checkout. All settings are in the `CONFIG` block near the bottom of `pay/index.html`:

- `clientId` / `sandbox`: PayPal app Client ID. Use the Sandbox ID while testing, then the Live ID with `sandbox: false`. The Client ID is public; the Secret never goes in this repo.
- `feePercent` / `feeFixed`: the account's PayPal rate, used for the optional "cover the fee" amount.
- `notifyUrl`: Google Apps Script web app that emails the Secretary/Recorder (secretarycojones@gmail.com) a copy of each payment. The script and its setup steps are in `apps-script/Code.gs`.
- `duesYear` and the `ITEMS` list: prices and the dues year.

Links can preselect an item: `pay/?item=dues-chapter`, `pay/?item=donation&body=Council`.
