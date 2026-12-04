/**
 * Order & Return logger for your store.
 *
 * Setup:
 * 1. Create a new Google Sheet, then open Extensions > Apps Script.
 * 2. Delete the sample code, paste this whole file, and click Save.
 * 3. (Optional) Put your alert email in ALERT_EMAIL. Leave it empty to use your own Gmail.
 * 4. Click Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone. Click Deploy and allow the permissions.
 * 5. Copy the Web app URL (ends with /exec) and add it in v0 as GOOGLE_SHEET_WEBHOOK_URL.
 *
 * If you edit this script later, use Deploy > Manage deployments > Edit > New version
 * so the same URL keeps working.
 */

const ALERT_EMAIL = '' // e.g. 'you@gmail.com'

const ORDER_HEADERS = [
  'Date', 'Order ID', 'Status', 'Customer Name', 'Mobile', 'Email', 'Street Address', 'City', 'State',
  'Pincode', 'Items', 'Total Qty', 'Subtotal', 'Coupon', 'Discount', 'Shipping', 'Grand Total', 'Payment',
]

const RETURN_HEADERS = [
  'Date', 'Ticket', 'Status', 'Order ID', 'Mobile', 'Item', 'Request Type', 'New Size', 'Reason',
  'UPI ID / Bank Details', 'Photo File Name',
]

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  try {
    const data = JSON.parse(e.postData.contents)
    if (data.type === 'order') handleOrder(data)
    else if (data.type === 'return') handleReturn(data)
    else throw new Error('Unknown type')
    return json({ ok: true })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

function doGet() {
  return json({ ok: true, message: 'Order logger is running.' })
}

function handleOrder(d) {
  const c = d.customer
  const itemsText = d.items
    .map((i) => i.title + ' (' + i.optionLabel + ': ' + i.option + ') x ' + i.qty + ' @ ' + i.price)
    .join('\n')
  const totalQty = d.items.reduce((s, i) => s + i.qty, 0)
  const date = new Date(d.placedAt)

  sheet('Orders', ORDER_HEADERS).appendRow(safe([
    date, d.orderId, 'New', c.name, "'" + c.mobile, c.email, c.street, c.city, c.state, "'" + c.pincode,
    itemsText, totalQty, d.subtotal, d.coupon, d.discount, d.shipping, d.total, d.payment,
  ]))

  const rows = d.items
    .map((i) => '<tr><td>' + esc(i.title) + '</td><td>' + esc(i.option) + '</td><td>' + i.qty + '</td><td>' + esc(i.price) + '</td></tr>')
    .join('')

  MailApp.sendEmail({
    to: alertEmail(),
    subject: 'New COD Order #' + d.orderId + ' - ' + c.name + ' (' + rupees(d.total) + ')',
    htmlBody:
      '<h2 style="margin:0 0 8px">New order #' + esc(d.orderId) + '</h2>' +
      '<p style="margin:0 0 16px;color:#555">' + esc(date.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })) + ' &middot; Cash on Delivery</p>' +
      '<table cellpadding="6" style="border-collapse:collapse;border:1px solid #ddd">' +
      '<tr style="background:#f3f4f6"><th align="left">Item</th><th align="left">Size/Variant</th><th>Qty</th><th>Price</th></tr>' +
      rows + '</table>' +
      '<p>Subtotal: ' + rupees(d.subtotal) +
      (d.coupon ? '<br>Coupon ' + esc(d.coupon) + ': -' + rupees(d.discount) : '') +
      '<br>Shipping: ' + rupees(d.shipping) +
      '<br><b>Collect on delivery: ' + rupees(d.total) + '</b></p>' +
      '<h3 style="margin:16px 0 4px">Deliver to</h3>' +
      '<p style="margin:0">' + esc(c.name) + '<br>' + esc(c.street) + '<br>' + esc(c.city) + ', ' + esc(c.state) + ' - ' + esc(c.pincode) +
      '<br>Mobile / WhatsApp: <a href="https://wa.me/91' + esc(c.mobile) + '">+91 ' + esc(c.mobile) + '</a>' +
      (c.email ? '<br>Email: ' + esc(c.email) : '') + '</p>' +
      '<p style="margin-top:16px"><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '">Open order sheet</a></p>',
  })
}

function handleReturn(d) {
  const date = new Date(d.submittedAt)
  sheet('Returns', RETURN_HEADERS).appendRow(safe([
    date, d.ticket, 'New', d.orderId, "'" + d.mobile, d.item, d.requestType, d.newSize, d.reason, d.refundDetails, d.photoName,
  ]))

  MailApp.sendEmail({
    to: alertEmail(),
    subject: d.requestType + ' request ' + d.ticket + ' for order #' + d.orderId,
    htmlBody:
      '<h2 style="margin:0 0 8px">' + esc(d.requestType) + ' request ' + esc(d.ticket) + '</h2>' +
      '<p>Order ID: #' + esc(d.orderId) +
      '<br>Mobile: <a href="https://wa.me/91' + esc(d.mobile) + '">+91 ' + esc(d.mobile) + '</a>' +
      '<br>Item: ' + esc(d.item) +
      (d.newSize ? '<br>New size: ' + esc(d.newSize) : '') +
      '<br>Reason: ' + esc(d.reason) +
      (d.refundDetails ? '<br><b>Refund to (UPI / Bank): ' + esc(d.refundDetails) + '</b>' : '') +
      (d.photoName ? '<br>Photo: ' + esc(d.photoName) + ' (customer will share on WhatsApp)' : '') + '</p>' +
      '<p><a href="' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '">Open sheet</a></p>',
  })
}

function sheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sh = ss.getSheetByName(name)
  if (!sh) {
    sh = ss.insertSheet(name)
    sh.appendRow(headers)
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#f3f4f6')
    sh.setFrozenRows(1)
  }
  return sh
}

// Stops customer text that starts with = + - @ from being run as a spreadsheet formula.
function safe(values) {
  return values.map((v) => (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v))
}

function alertEmail() {
  return ALERT_EMAIL || Session.getEffectiveUser().getEmail()
}

function rupees(v) {
  return typeof v === 'number' ? '&#8377;' + v.toLocaleString('en-IN') : esc(String(v))
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
