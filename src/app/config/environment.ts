import { z } from 'zod';

const schema = z.object({
    API_URL: z.string().url(),
});

export const environment = schema.parse({
    API_URL: 'http://localhost:8080/api',
});