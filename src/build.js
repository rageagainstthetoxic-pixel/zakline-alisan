import fs from "fs";
import path from "path";

// baca file JSON produk
const produk = JSON.parse(fs.readFileSync("./src/data/produk.json", "utf8"));

// baca template
const layout = fs.readFileSync("./src/templates/layout.html", "utf8");

// generate detail produk
produk.forEach(p => {
  const content = `
    <h2>${p.name}</h2>
    <p>${p.description}</p>
    <p>Ukuran: ${p.sizes.join(", ")}</p>
  `;
  const page = layout
    .replace("{{title}}", p.name)
    .replace("{{content}}", content);

  const dir = "./public/detail";
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(path.join(dir, `${p.slug}.html`), page);
});

console.log("Halaman produk berhasil dibuat!");
