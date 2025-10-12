import { z } from 'zod'

// Define environment schema
const envSchema = z.object({
  VITE_API_BASE_URL: z.url().default('http://localhost:3333'),
})

const env = envSchema.parse(import.meta.env)

export { env }
