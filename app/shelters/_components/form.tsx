"use client"

import { useShelters } from "@/app/shelters-provider"
import {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
} from "@/app/types/shelter"
import AlertButton from "@/components/alert-button"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { camelToSnake } from "@/utils/caseConverter"
import { zodResolver } from "@hookform/resolvers/zod"
import { Construction, DoorClosed, DoorOpen } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"

interface FormProps {
  displayShelterModal: React.Dispatch<React.SetStateAction<boolean>>
  latitude: number
  longitude: number
}

export default function ShelterForm({
  displayShelterModal,
  latitude,
  longitude,
}: FormProps) {
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const { addShelter, postNewShelter } = useShelters()

  const form = useForm<ShelterInput, any, ShelterOutput | any>({
    resolver: zodResolver(ShelterSchema),
    defaultValues: {
      name: "",
      address: "",
      status: "OPEN",
      lat: latitude,
      lng: longitude,
      capacity: "",
      currentOccupancy: "",
      description: "",
    },
  })

  function onSubmit(values: Shelter) {
    const newShelter = {
      ...values,
      isVerified: false,
      confirmations: 0,
    }

    const snakedCasedShelter = camelToSnake(newShelter)
    postNewShelter(snakedCasedShelter)
    addShelter(newShelter)
    form.reset()
    displayShelterModal(false)
  }

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setIsOpenConfirm(true)
          }}
          className="relative z-[1200] space-y-8 bg-white p-6 rounded-2xl w-full mx-auto"
        >
          {/* Shelter Name + Address */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-black">
                    Shelter Name *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="text-black"
                      placeholder="Ex. Barangay Hall"
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-black">
                    Address *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="text-black"
                      placeholder="123 Main Street, City"
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Status */}
          <div>
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-black">
                    Status *
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    required
                  >
                    <FormControl>
                      <SelectTrigger className="!bg-white text-black">
                        <SelectValue placeholder="Select shelter status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="relative left-5 z-[500] bg-white cursor-pointer">
                      <SelectItem
                        className="text-green-600 font-medium cursor-pointer flex"
                        value={ShelterStatusEnum.enum.OPEN}
                      >
                        Open
                      </SelectItem>
                      <SelectItem
                        className="text-yellow-600 font-medium cursor-pointer"
                        value={ShelterStatusEnum.enum.MAINTENANCE}
                      >
                        Maintenance
                      </SelectItem>
                      <SelectItem
                        className="text-red-600 font-medium cursor-pointer flex"
                        value={ShelterStatusEnum.enum.CLOSED}
                      >
                        Closed
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Capacity + Occupancy */}
          <div className="grid grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="capacity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-black">
                    Capacity *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-inner-spin-button]:appearance-none text-black"
                      type="number"
                      min={0}
                      placeholder="0"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    Maximum number of people the shelter can hold
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentOccupancy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-black">
                    Current Occupants *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-inner-spin-button]:appearance-none text-black"
                      type="number"
                      min={0}
                      placeholder="0"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    People currently inside
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-black">
                  Description
                </FormLabel>
                <FormControl>
                  <Textarea
                    rows={4}
                    placeholder="Notes, caretaker info, contact no., conditions..."
                    className="resize-none text-black !bg-white
                    !focus-visible:outline-none !focus-visible:ring-0 !focus-visible:border-black !border-black !outline-none !outline-black !outline-0
                    "
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit */}
          <div className="w-full flex justify-end">
            <Button className="px-6 py-2 text-white rounded-lg bg-green-600 hover:bg-green-700">
              Submit
            </Button>
          </div>
        </form>
      </Form>

      {/* Confirmation Modal */}
      <AlertButton
        dialogOpen={isOpenConfirm}
        dialogOpenChange={setIsOpenConfirm}
        title="Share this shelter with the community?"
        description="By adding this shelter, you help neighbors find a safe place during emergencies. You can edit or remove it later if needed."
        cancelText="Not yet"
        actionText="Yes, share shelter"
        action={form.handleSubmit(onSubmit)}
      />
    </>
  )
}
