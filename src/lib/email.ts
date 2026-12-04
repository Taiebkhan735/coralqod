export interface OrderConfirmationPayload {
  to: string;
  customerName?: string;
  invoiceNumber: string;
  totalCents: number;
  items: { name: string; licenseKey: string; downloadUrl: string }[];
}

/**
 * Sends transactional order confirmation & license delivery email via Resend.
 * Gracefully logs structured preview in local development when RESEND_API_KEY is unset.
 */
export async function sendOrderConfirmationEmail(payload: OrderConfirmationPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'CoralQod Store <support@coralqod.com>';
  const subject = `Your CoralQod License & Download Is Ready — Invoice ${payload.invoiceNumber}`;

  const licenseRows = payload.items
    .map(
      (item) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #3a3f5c;">
          <strong style="color:#f6f7fb;">${item.name}</strong><br/>
          <code style="color:#f0674a;font-size:13px;">${item.licenseKey}</code>
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #3a3f5c;text-align:right;">
          <a href="${item.downloadUrl}" style="color:#f0674a;text-decoration:none;">Download Build &rarr;</a>
        </td>
      </tr>`
    )
    .join('');

  const html = `
  <div style="background:#1f2340;color:#f6f7fb;font-family:Inter,system-ui,sans-serif;padding:32px;border-radius:16px;">
    <h1 style="margin:0 0 8px;font-size:22px;">CoralQod Order Receipt</h1>
    <p style="color:#b6bbd4;margin:0 0 24px;">Hi ${payload.customerName || 'Builder'}, thank you for choosing CoralQod Software Solutions. Invoice <strong>${payload.invoiceNumber}</strong> ($${(payload.totalCents / 100).toFixed(2)}) is confirmed.</p>
    <table style="width:100%;border-collapse:collapse;">${licenseRows}</table>
    <p style="margin-top:24px;font-size:13px;color:#b6bbd4;">Manage your keys anytime inside your <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/dashboard" style="color:#f0674a;">Customer Dashboard</a>.</p>
  </div>`;

  if (!apiKey) {
    console.info('[CoralQod Email Preview]', { to: payload.to, subject, items: payload.items.length });
    return { delivered: false, preview: true };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: payload.to, subject, html }),
  });

  return { delivered: res.ok, status: res.status };
}
