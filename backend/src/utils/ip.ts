import { FastifyRequest } from 'fastify';

export function getClientIp(req: FastifyRequest) {
  const xff = (req.headers['x-forwarded-for'] as string) || '';
  const ipFromXff = xff.split(',')[0]?.trim();
  return ipFromXff || (req.ip as string) || '';
}
