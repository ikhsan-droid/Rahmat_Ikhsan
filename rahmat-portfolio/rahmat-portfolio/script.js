
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

const projects = {
  warung: {
    label: "WEB APPLICATION · SISTEM PENJUALAN",
    title: "WARUNG BAROKAH",
    text: "Sistem kasir dan penjualan untuk WARUNG BAROKAH di Tegineneng, Lampung Selatan. Proyek ini dirancang untuk mengelola produk, stok, transaksi, pesanan online, dan laporan penjualan. Saat ini masih dalam tahap pengembangan."
  },
  cleanhome: {
    label: "MOBILE APPLICATION · PEMBELAJARAN",
    title: "CLEANHOME",
    text: "Konsep aplikasi jasa kebersihan rumah menggunakan Flutter dan Firebase. Aplikasi ini menjadi sarana belajar membangun alur layanan, autentikasi pengguna, dan pengelolaan data."
  },
  tic: {
    label: "WEB GAME · PROYEK LATIHAN",
    title: "TIC TAC TOE",
    text: "Game Tic Tac Toe menggunakan HTML, CSS, dan JavaScript. Memiliki mode dua pemain dan lawan komputer dengan beberapa tingkat kesulitan AI."
  }
};

const dialog = document.getElementById("projectDialog");

document.querySelectorAll(".detail-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];

    document.getElementById("dialogLabel").textContent = project.label;
    document.getElementById("dialogTitle").textContent = project.title;
    document.getElementById("dialogText").textContent = project.text;

    dialog.showModal();
  });
});

document.getElementById("closeDialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
