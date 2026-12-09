/**
 * York Rite Leander - payment notice emailer
 *
 * The /pay/ page posts the details of each completed PayPal payment here,
 * and this script emails them to the Secretary/Recorder.
 *
 * Setup (signed in as secretarycojones@gmail.com):
 *   1. script.google.com > New project. Paste this file in as Code.gs.
 *   2. Deploy > New deployment > type "Web app".
 *        Execute as: Me
 *        Who has access: Anyone
 *   3. Authorize when asked, then copy the Web app URL.
 *   4. Put that URL in pay/index.html as CONFIG.notifyUrl.
 *
 * To add the Treasurer later, add the address to RECIPIENTS.
 * After any change here: Deploy > Manage deployments > edit > New version.
 */

const RECIPIENTS = ['secretarycojones@gmail.com'];

const FIELDS = [
  ['Item', 'item'],
  ['Body', 'body'],
  ['Amount for the body', 'amount_for_body'],
  ['Fee added by payer', 'fee_added'],
  ['Total charged', 'total_charged'],
  ['PayPal fee', 'paypal_fee'],
  ['Net received', 'net_received'],
  ['Member name', 'member_name'],
  ['Member email', 'member_email'],
  ['Member phone', 'member_phone'],
  ['Note', 'note'],
  ['Payer PayPal email', 'payer_paypal_email'],
  ['PayPal transaction ID', 'paypal_transaction_id'],
  ['Mode', 'mode'],
];

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return ContentService.createTextOutput('bad request');
  }

  // Basic sanity checks so random posts don't turn into emails
  const txn = String(d.paypal_transaction_id || '');
  if (!/^[A-Z0-9]{10,25}$/.test(txn) || !d.item || !d.member_name) {
    return ContentService.createTextOutput('ignored');
  }

  const clean = (v) => String(v == null ? '' : v).slice(0, 500);
  const test = d.mode === 'sandbox';
  const subject = (test ? '[TEST] ' : '') +
    'Payment received: ' + clean(d.item) + ' - ' + clean(d.member_name);

  const rows = FIELDS
    .filter(([, k]) => clean(d[k]) !== '')
    .map(([label, k]) => label + ': ' + clean(d[k]));

  const body = [
    test ? 'TEST PAYMENT (PayPal Sandbox). No real money moved.\n' : '',
    'A payment was made on yorkriteleander.org/pay/.',
    '',
    ...rows,
    '',
    'Before crediting the member, confirm the transaction ID in the PayPal account.',
  ].join('\n');

  MailApp.sendEmail({
    to: RECIPIENTS.join(','),
    subject: subject,
    body: body,
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(d.member_email)) ? clean(d.member_email) : undefined,
    name: 'York Rite Leander Payments',
  });

  return ContentService.createTextOutput('ok');
}

// Run this once from the editor to check that email works.
function testEmail() {
  doPost({ postData: { contents: JSON.stringify({
    item: 'Chapter annual dues 2027', body: 'Chapter 141',
    amount_for_body: '$42.00', fee_added: '$2.03', total_charged: '$44.03',
    paypal_fee: '$2.03', net_received: '$42.00',
    member_name: 'Test Companion', member_email: 'secretarycojones@gmail.com',
    paypal_transaction_id: 'TEST1234567890', mode: 'sandbox',
  }) } });
}
