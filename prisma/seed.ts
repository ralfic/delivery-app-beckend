import { mockCoupons, mockProducts, mockShops } from './constant.ts';
import { prisma } from './prisma.ts';

async function up() {
  console.log('🌱 Seeding database...');

  console.log('🏪 Seeding Shops...');
  await prisma.shop.createMany({
    data: mockShops,
  });

  console.log('🍔 Seeding Products...');
  await prisma.product.createMany({
    data: mockProducts,
  });

  console.log('🎟️ Seeding Coupons...');
  await prisma.coupon.createMany({
    data: mockCoupons,
  });

  console.log('✅ Seeding finished.');
}

async function down() {
  console.log('🧹 Cleaning database...');

  const tableNames = [
    'order_items',
    'orders',
    'products',
    'shops',
    'users',
    'coupons',
  ];
  await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SET FOREIGN_KEY_CHECKS = 0;`;

    for (const tableName of tableNames) {
      await tx.$executeRawUnsafe(`TRUNCATE TABLE ${tableName};`);
    }

    await tx.$executeRaw`SET FOREIGN_KEY_CHECKS = 1;`;
  });
}

async function main() {
  try {
    await down();
    await up();
  } catch (e) {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
