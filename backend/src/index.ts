import Fastify, { FastifyRequest } from 'fastify';
import cors from '@fastify/cors';
import { PrismaClient, Prisma } from '@prisma/client';
import { getClientIp } from './utils/ip';

const prisma = new PrismaClient();
const app = Fastify({ logger: true });

app.register(cors, {
  origin: '*', // В продакшене лучше указать конкретный домен фронтенда
});

// Пример эндпоинта
app.get('/api/ideas', async (req, reply) => {
  const ideas = await prisma.idea.findMany({
    orderBy: {
      votesCount: 'desc',
    },
  });
  return reply.send(ideas);
});

app.post('/api/ideas/:id/vote', async (req: FastifyRequest<{ Params: { id: string } }>, reply) => {
  const ideaId = Number(req.params.id);
  const ip = getClientIp(req);

  if (!ip) {
    return reply.code(400).send({ error: 'Could not determine IP address' });
  }

  const distinctIdeaVotes = await prisma.vote.groupBy({
    by: ['ideaId'],
    where: { ip },
  });
  const totalVotes = distinctIdeaVotes.length;

  if (totalVotes >= 10) {
    return reply.code(409).send({ error: 'Vote limit exceeded' });
  }

  try {
    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      await tx.vote.create({
        data: {
          ideaId,
          ip,
        },
      });
      await tx.idea.update({
        where: { id: ideaId },
        data: { votesCount: { increment: 1 } },
      });
    });

    return reply.send({ success: true });
  } catch (err) {
    return reply.code(409).send({ error: 'Already voted for this idea' });
  }
});

const start = async () => {
  try {
    await app.listen({ port: 3001 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
