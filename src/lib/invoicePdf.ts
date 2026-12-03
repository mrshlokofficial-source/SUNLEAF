import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Order, QuoteRequest, SiteSettings } from '@/types/database';

export function generateOrderInvoicePdf(
  order: Order,
  settings: SiteSettings,
  mode: 'tax_invoice' | 'proforma' | 'packing_slip' = 'tax_invoice'
) {
  const doc = new jsPDF();
  const title =
    mode === 'proforma'
      ? 'PROFORMA INVOICE'
      : mode === 'packing_slip'
        ? 'PACKING SLIP'
        : 'TAX INVOICE (GST)';

  doc.setFillColor(15, 74, 42);
  doc.rect(0, 0, 210, 34, 'F');
  doc.setTextColor(251, 246, 233);
  doc.setFontSize(18);
  doc.text(settings.company_name, 14, 15);
  doc.setFontSize(10);
  doc.text(`${settings.brand_name} · ${settings.tagline}`, 14, 22);
  doc.text(`GSTIN: ${settings.gst_no} | FSSAI: ${settings.fssai_no}`, 14, 28);

  doc.setTextColor(43, 42, 37);
  doc.setFontSize(14);
  doc.text(title, 14, 46);

  doc.setFontSize(9.5);
  doc.text(`Order No: ${order.order_no}`, 14, 54);
  doc.text(`Date: ${new Date(order.created_at).toLocaleDateString('en-IN')}`, 14, 60);
  doc.text(`Payment: ${order.payment_method.toUpperCase()} (${order.payment_status})`, 14, 66);

  const addr = order.address_snapshot;
  doc.text('Bill / Ship To:', 120, 54);
  doc.text(order.guest_name, 120, 60);
  doc.text(`${addr.line1}${addr.line2 ? `, ${addr.line2}` : ''}`, 120, 66);
  doc.text(`${addr.city}, ${addr.state} - ${addr.pincode}`, 120, 72);
  doc.text(`Phone: ${order.guest_phone}`, 120, 78);

  const rows = (order.items ?? []).map((item, idx) => [
    String(idx + 1),
    `${item.product_name} (${item.pack_label})`,
    item.sku,
    String(item.qty),
    mode === 'packing_slip' ? '-' : `Rs ${Number(item.unit_price).toFixed(2)}`,
    mode === 'packing_slip' ? '-' : `${item.gst_rate}%`,
    mode === 'packing_slip' ? '-' : `Rs ${Number(item.line_total).toFixed(2)}`,
  ]);

  autoTable(doc, {
    startY: 86,
    head: [['#', 'Product & Pack', 'SKU', 'Qty', 'Unit Price', 'GST', 'Total']],
    body: rows,
    headStyles: { fillColor: [15, 74, 42], textColor: [251, 246, 233] },
    styles: { fontSize: 9 },
  });

  if (mode !== 'packing_slip') {
    const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 150;
    doc.setFontSize(10);
    doc.text(`Subtotal (incl. GST): Rs ${Number(order.subtotal).toFixed(2)}`, 132, finalY + 12);
    doc.text(`Discount: - Rs ${Number(order.discount).toFixed(2)}`, 132, finalY + 18);
    doc.text(`Shipping: Rs ${Number(order.shipping).toFixed(2)}`, 132, finalY + 24);
    doc.text(`Included GST Component: Rs ${Number(order.gst).toFixed(2)}`, 132, finalY + 30);
    doc.setFontSize(12);
    doc.text(`Grand Total: Rs ${Number(order.total).toFixed(2)}`, 132, finalY + 39);

    if (mode === 'proforma') {
      doc.setFontSize(9);
      doc.text('Bank Transfer Details:', 14, finalY + 16);
      doc.text(`Account Name: ${settings.bank_account_name}`, 14, finalY + 22);
      doc.text(`Bank: ${settings.bank_name}`, 14, finalY + 28);
      doc.text(`A/C No: ${settings.bank_account_no} | IFSC: ${settings.bank_ifsc}`, 14, finalY + 34);
    }
  }

  doc.save(`${order.order_no}-${mode}.pdf`);
}

export function generateQuotePdf(quote: QuoteRequest, settings: SiteSettings) {
  const doc = new jsPDF();
  doc.setFillColor(15, 74, 42);
  doc.rect(0, 0, 210, 34, 'F');
  doc.setTextColor(251, 246, 233);
  doc.setFontSize(18);
  doc.text(settings.company_name, 14, 15);
  doc.setFontSize(10);
  doc.text(`B2B / Export Quotation · ${settings.site_url}`, 14, 22);
  doc.text(`Email: ${settings.email} | Website: ${settings.site_url}`, 14, 28);

  doc.setTextColor(43, 42, 37);
  doc.setFontSize(14);
  doc.text(`QUOTATION: ${quote.ref_no}`, 14, 46);

  doc.setFontSize(9.5);
  doc.text(`Status: ${quote.status.toUpperCase()}`, 14, 54);
  doc.text(`Valid Until: ${quote.valid_until || '14 days from issue'}`, 14, 60);
  doc.text(`Private Label: ${quote.private_label ? 'Yes' : 'Standard Sunleaf Pack'}`, 14, 66);

  doc.text(`Buyer: ${quote.company_name}`, 115, 54);
  doc.text(`Attn: ${quote.contact_name} (${quote.buyer_type})`, 115, 60);
  doc.text(`Delivery: ${quote.delivery_city}, ${quote.delivery_country}`, 115, 66);
  if (quote.gst_no) doc.text(`Buyer GSTIN: ${quote.gst_no}`, 115, 72);

  const rows = (quote.items ?? []).map((item, idx) => {
    const unit = item.quoted_unit_price ?? item.indicative_unit_price;
    return [
      String(idx + 1),
      `${item.product_name} (${item.pack_label})`,
      String(item.qty),
      `Rs ${Number(unit).toFixed(2)}`,
      `${item.gst_rate}%`,
      `Rs ${(Number(unit) * item.qty).toFixed(2)}`,
    ];
  });

  autoTable(doc, {
    startY: 82,
    head: [['#', 'Item & Pack', 'Qty', 'Unit Price', 'GST', 'Line Total']],
    body: rows,
    headStyles: { fillColor: [15, 74, 42], textColor: [251, 246, 233] },
    styles: { fontSize: 9 },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 150;
  doc.setFontSize(10);
  doc.text(`Subtotal: Rs ${Number(quote.quoted_subtotal ?? 0).toFixed(2)}`, 132, finalY + 12);
  doc.text(`Shipping / Freight: Rs ${Number(quote.quoted_shipping ?? 0).toFixed(2)}`, 132, finalY + 18);
  doc.text(`GST: Rs ${Number(quote.quoted_gst ?? 0).toFixed(2)}`, 132, finalY + 24);
  doc.setFontSize(12);
  doc.text(`Total Quote Value: Rs ${Number(quote.quoted_total ?? 0).toFixed(2)}`, 132, finalY + 33);

  doc.save(`${quote.ref_no}-quotation.pdf`);
}
