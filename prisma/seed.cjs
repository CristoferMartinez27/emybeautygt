// prisma/seed.cjs
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  // Admin
  const email = process.env.ADMIN_EMAIL || "admin@emybeautygt.com";
  const pass  = process.env.ADMIN_PASSWORD || "Admin123!";
  const hash  = await bcrypt.hash(pass, 10);

  await prisma.user.upsert({
    where: { email },
    create: { email, passwordHash: hash, role: "ADMIN" },
    update: {},
  });

  // Categorías
  const categories = ["Labiales", "Sombras", "Skincare", "Delineadores"];
  const catRecords = [];
  for (const c of categories) {
    const rec = await prisma.category.upsert({
      where: { slug: slugify(c) },
      update: {},
      create: { name: c, slug: slugify(c) },
    });
    catRecords.push(rec);
  }

  // Productos de ejemplo (precios en centavos GTQ)
  const sample = [
    { name: "Italian Deluxe Labial Mate 01", short: "Labial Mate 01", price: 3995, stock: 12, cat: "Labiales", img: "/products/labial01.jpg" },
    { name: "Italian Deluxe Labial Mate 02", short: "Labial Mate 02", price: 3995, stock: 8,  cat: "Labiales", img: "/products/labial02.jpg" },
    { name: "Italian Deluxe Sombras Nude",   short: "Sombras Nude",  price: 6495, stock: 5,  cat: "Sombras",  img: "/products/sombras-nude.jpg" },
    { name: "Serum Hidratante",              short: "Serum",         price: 5595, stock: 10, cat: "Skincare", img: "/products/serum.jpg" },
    { name: "Delineador Waterproof",         short: "Delineador",    price: 2995, stock: 15, cat: "Delineadores", img: "/products/delineador.jpg" },
  ];

  for (const p of sample) {
    const category = catRecords.find(x => x.name === p.cat);
    const product = await prisma.product.upsert({
      where: { slug: slugify(p.name) },
      update: {},
      create: {
        name: p.name,
        shortName: p.short,
        slug: slugify(p.name),
        description: "",
        priceCents: p.price,
        stock: p.stock,
        categoryId: category.id,
      },
    });
    await prisma.image.create({ data: { url: p.img, productId: product.id } });
  }

  console.log("Seed completado. Admin:", email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
