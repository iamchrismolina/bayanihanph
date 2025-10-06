"use client"

import {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
  type ShelterStatus,
} from "@/app/types/shelter"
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
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

interface ShelterFormProps {
  setName: React.Dispatch<React.SetStateAction<string>>
  setAddress: React.Dispatch<React.SetStateAction<string>>
  setStatus: React.Dispatch<React.SetStateAction<ShelterStatus>>
  setCapacity: React.Dispatch<React.SetStateAction<number>>
  setCurrentOccupancy: React.Dispatch<React.SetStateAction<number>>
  setDescription: React.Dispatch<React.SetStateAction<string | undefined>>
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>
}

interface FormProps {
  formSetter: ShelterFormProps
  latitude: number
  longitude: number
}

export default function ShelterForm({
  formSetter,
  latitude,
  longitude,
}: FormProps) {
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

  function onSubmit({
    name,
    address,
    status,
    lat,
    lng,
    capacity,
    currentOccupancy,
    description,
  }: Shelter) {
    console.log("Values ", {
      name,
      address,
      status,
      lat,
      lng,
      capacity,
      currentOccupancy,
      description,
    })
    formSetter.setName(name)
    formSetter.setAddress(address)
    formSetter.setStatus(status)
    formSetter.setCapacity(capacity)
    formSetter.setCurrentOccupancy(currentOccupancy)
    formSetter.setDescription(description)
    formSetter.setIsSubmitted(true)
    form.reset()
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="relative z-[1200] space-y-8"
      >
        <div className="flex flex-col gap-2">
          <Label className="text-lg font-thin">Personal details *</Label>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name *</FormLabel>
                <FormControl>
                  <Input
                    className="w-full max-w-[50%]"
                    placeholder="John Doe"
                    type="text"
                    {...field}
                    required
                  />
                </FormControl>
                <FormDescription>
                  This is your public display name.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label className="text-lg font-thin">Shelter info *</Label>
          <div>
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="123 Main Street"
                      type="text"
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormDescription>
                    Detailed information of the residence
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div>
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status *</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  required
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select shelter status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="relative z-[2000] left-5">
                    <SelectItem
                      className="cursor-pointer"
                      value={ShelterStatusEnum.enum.OPEN}
                    >
                      Open
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer"
                      value={ShelterStatusEnum.enum.MAINTENANCE}
                    >
                      Maintenance
                    </SelectItem>
                    <SelectItem
                      className="cursor-pointer"
                      value={ShelterStatusEnum.enum.CLOSED}
                    >
                      Closed
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>Current status of the shelter</FormDescription>
              </FormItem>
            )}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label className="text-lg font-thin">Availability status *</Label>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="capacity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacity</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="0"
                      type="number"
                      min={0}
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormDescription>Shelter maximum capacity</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentOccupancy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Occupants *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="0"
                      type="number"
                      min={0}
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormDescription>
                    No. of residents in the shelter
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="mt-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description *</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={7}
                      placeholder="Comments/notes about the shelter"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="w-full flex justify-center">
          <Button className="text-center" type="submit">
            Submit
          </Button>
        </div>
      </form>
    </Form>
  )
}
