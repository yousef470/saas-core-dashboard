export function downloadDemoTemplate() {
  const content = `
Thank you for trying SaaS Core Pro.

This is a demo download.

Replace this service with your real downloadable ZIP file.
`;

  const blob = new Blob([content], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "SaaS-Core-Pro-Demo.txt";

  link.click();

  URL.revokeObjectURL(url);
}