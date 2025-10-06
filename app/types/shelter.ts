import { z } from "zod"

const ShelterStatusEnum = z.enum(["OPEN", "CLOSED", "MAINTENANCE"])

const ShelterSchema = z
  .object({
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
  })
  .refine((data) => data.currentOccupancy <= data.capacity, {
    message: "Occupancy cannot exceed capacity",
    path: ["currentOccupancy"],
  })

type Shelter = z.infer<typeof ShelterSchema>
type ShelterInput = z.input<typeof ShelterSchema>
type ShelterOutput = z.output<typeof ShelterSchema>
type ShelterStatus = z.infer<typeof ShelterStatusEnum>

export {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
  type ShelterStatus,
}
