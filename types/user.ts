import { z } from "zod"

const userSchema = z.object({
  id: z.uuid(),
  phone: z.string().optional(),
  role: z.string().optional(),
  email: z.email().optional(),
})

type User = z.infer<typeof userSchema>

export { userSchema, type User }
