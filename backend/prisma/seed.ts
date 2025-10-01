import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.idea.createMany({
    data: [
      { title: 'Новые логические уровни' },
      { title: 'Развитие мультиплеера' },
      { title: 'Интеграция с платформами' },
      { title: 'Добавить поддержку модов' },
      { title: 'Улучшить графику' },
      { title: 'Новый саундтрек' },
      { title: 'Больше кастомизации персонажа' },
      { title: 'Ежедневные задания' },
      { title: 'Сезонные события' },
      { title: 'Достижения' },
    ],
    skipDuplicates: true,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
