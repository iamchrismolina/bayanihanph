import { z } from "zod"

const ShelterStatusEnum = z.enum(["OPEN", "CLOSED", "MAINTENANCE"])

const ShelterSchema = z
  .object({
    public_id: z.uuid().optional(),
    name: z.string(),
    address: z.string(),
    status: ShelterStatusEnum,
    lat: z.number().refine((val) => val >= -90 && val <= 90, {
      message: "Latitude must be between -90 and 90",
    }),
    lng: z.number().refine((val) => val >= -180 && val <= 180, {
      message: "Longitude must be between -180 and 180",
    }),
    capacity: z.coerce
      .number<string>()
      .refine((val) => !isNaN(val) && val >= 0, {
        message: "Capacity must be a number ≥ 0",
      }),
    currentOccupancy: z.coerce
      .number<string>()
      .refine((val) => !isNaN(val) && val >= 0, {
        message: "Occupancy must be a number ≥ 0",
      }),
    description: z.string().optional(),
    isVerified: z.boolean().default(false),
    confirmations: z.number().default(0),
  })
  .refine((data) => data.currentOccupancy <= data.capacity, {
    message: "Occupancy cannot exceed capacity",
    path: ["currentOccupancy"],
  })

const shelterWithConfirmationsSchema = ShelterSchema.safeExtend({
  shelterConfirmations: z.array(
    z.object({
      id: z.number(),
      createdAt: z.string(),
      shelterId: z.string(),
      userId: z.string(),
    })
  ),
})

type Shelter = z.infer<typeof ShelterSchema>
type ShelterInput = z.input<typeof ShelterSchema>
type ShelterOutput = z.output<typeof ShelterSchema>
type ShelterStatus = z.infer<typeof ShelterStatusEnum>
type UIShelter = Shelter & {
  id?: number | string
  isSyncing?: boolean
  tempId?: string
}
type ShelterWithConfirmations = z.infer<typeof shelterWithConfirmationsSchema>

export {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
  type ShelterStatus,
  type ShelterWithConfirmations,
  type UIShelter,
}
