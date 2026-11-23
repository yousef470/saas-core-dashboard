import { createInvoiceHTML } from "./invoiceTemplate";

export function downloadInvoicePDF(invoice) {

const html = createInvoiceHTML(invoice);

const win = window.open("", "_blank");

win.document.write(html);

win.document.close();

win.focus();

setTimeout(() => {
    win.print();
}, 500);

}