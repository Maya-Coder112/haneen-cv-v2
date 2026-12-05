// زر تنزيل السيرة الذاتية: يفتح نافذة الطباعة، ويمكن اختيار "Save as PDF".
document.addEventListener("DOMContentLoaded", () => {
  const downloadButton = document.getElementById("downloadBtn");

  if (downloadButton) {
    downloadButton.addEventListener("click", () => {
      window.print();
    });
  }
});
