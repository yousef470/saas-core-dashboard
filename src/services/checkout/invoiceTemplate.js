export function createInvoiceHTML(invoice) {
  return `
<!DOCTYPE html>
<html>

<head>

<meta charset="UTF-8"/>

<title>${invoice.invoiceNumber}</title>

<style>

body{
font-family:Arial,sans-serif;
padding:40px;
background:#f8fafc;
color:#111827;
}

.container{
max-width:800px;
margin:auto;
background:#fff;
padding:40px;
border-radius:16px;
box-shadow:0 10px 30px rgba(0,0,0,.08);
}

h1{
margin-bottom:30px;
}

table{
width:100%;
border-collapse:collapse;
margin-top:20px;
}

td{
padding:12px 0;
border-bottom:1px solid #e5e7eb;
}

.total{
font-size:20px;
font-weight:bold;
}

.footer{
margin-top:50px;
font-size:13px;
color:#6b7280;
text-align:center;
}

</style>

</head>

<body>

<div class="container">

<h1>SaaS Core Pro Invoice</h1>

<table>

<tr>
<td>Invoice</td>
<td>${invoice.invoiceNumber}</td>
</tr>

<tr>
<td>Order</td>
<td>${invoice.orderId}</td>
</tr>

<tr>
<td>Transaction</td>
<td>${invoice.transactionId}</td>
</tr>

<tr>
<td>Customer</td>
<td>${invoice.customer?.fullName || "-"}</td>
</tr>

<tr>
<td>Email</td>
<td>${invoice.customer?.email || "-"}</td>
</tr>

<tr>
<td>Plan</td>
<td>
${
  typeof invoice.plan === "object"
    ? typeof invoice.plan?.name === "object"
      ? invoice.plan.name?.en || invoice.plan.name?.ar || "-"
      : invoice.plan?.name || "-"
    : invoice.plan || "-"
}
</td>
</tr>

<tr>
<td>Payment</td>
<td>${invoice.paymentMethod}</td>
</tr>

<tr>
<td>Subtotal</td>
<td>$${invoice.subtotal.toFixed(2)}</td>
</tr>

<tr>
<td>Discount</td>
<td>$${invoice.discount.toFixed(2)}</td>
</tr>

<tr class="total">
<td>Total</td>
<td>$${invoice.total.toFixed(2)}</td>
</tr>

<tr>
<td>Date</td>
<td>${invoice.issueDate}</td>
</tr>

<tr>
<td>Time</td>
<td>${invoice.issueTime}</td>
</tr>

</table>

<div class="footer">

Thank you for purchasing SaaS Core Pro.

</div>

</div>

</body>

</html>
`;
}