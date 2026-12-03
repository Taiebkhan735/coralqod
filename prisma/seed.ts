import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import { CORAL_APPS } from '../src/lib/apps-data';

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

async function main() {
  console.log('Planting Coralqod seed data...');

  await prisma.user.upsert({
    where: { email: 'admin@coralqod.com' },
    update: {},
    create: {
      email: 'admin@coralqod.com',
      name: 'Coralqod Curator',
      role: 'ADMIN',
      passwordHash: hashPassword('coralqod-admin'),
    },
  });

  await prisma.user.upsert({
    where: { email: 'grower@coralqod.com' },
    update: {},
    create: {
      email: 'grower@coralqod.com',
      name: 'Demo Grower',
      role: 'USER',
      passwordHash: hashPassword('coralqod-grower'),
    },
  });

  for (const app of CORAL_APPS) {
    const created = await prisma.appProduct.upsert({
      where: { slug: app.slug },
      update: {
        name: app.name,
        tagline: app.tagline,
        description: app.description,
        longDescription: app.longDescription,
        category: app.category,
        platforms: app.platforms,
        priceCents: app.priceCents,
        yearlyPriceCents: app.yearlyPriceCents ?? null,
        pricingModel: app.pricingModel,
        featured: app.featured,
        popularityScore: app.popularityScore,
        rating: app.rating,
        reviewCount: app.reviewCount,
        badge: app.badge ?? null,
        accentColor: app.accentColor,
        features: app.features as unknown as object,
        requirements: app.requirements as unknown as object,
        faqs: app.faqs as unknown as object,
        demoUrl: app.demoUrl,
        latestVersion: app.latestVersion,
      },
      create: {
        slug: app.slug,
        name: app.name,
        tagline: app.tagline,
        description: app.description,
        longDescription: app.longDescription,
        category: app.category,
        platforms: app.platforms,
        priceCents: app.priceCents,
        yearlyPriceCents: app.yearlyPriceCents ?? null,
        pricingModel: app.pricingModel,
        featured: app.featured,
        popularityScore: app.popularityScore,
        rating: app.rating,
        reviewCount: app.reviewCount,
        badge: app.badge ?? null,
        accentColor: app.accentColor,
        features: app.features as unknown as object,
        requirements: app.requirements as unknown as object,
        faqs: app.faqs as unknown as object,
        demoUrl: app.demoUrl,
        latestVersion: app.latestVersion,
      },
    });

    for (const rel of app.changelog) {
      await prisma.release.create({
        data: {
          appId: created.id,
          version: rel.version,
          notes: rel.notes.join('\n'),
          downloadKey: `releases/${app.slug}/${rel.version}/${app.slug}-${rel.version}.tar.gz`,
          fileSizeMb: rel.fileSizeMb,
        },
      });
    }
  }

  await prisma.coupon.upsert({
    where: { code: 'HARVEST20' },
    update: {},
    create: { code: 'HARVEST20', percentOff: 20, maxUses: 500, active: true },
  });

  await prisma.coupon.upsert({
    where: { code: 'SEEDLING10' },
    update: {},
    create: { code: 'SEEDLING10', percentOff: 10, maxUses: 1000, active: true },
  });

  console.log('Coralqod greenhouse seeded.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
