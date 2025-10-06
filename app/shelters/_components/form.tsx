"use client"

import {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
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

export default function ShelterForm() {
  const form = useForm<ShelterInput, any, ShelterOutput | any>({
    resolver: zodResolver(ShelterSchema),
    defaultValues: {
      name: "",
      status: "OPEN",
      lat: "",
      lng: "",
      capacity: "",
      currentOccupancy: "",
      description: "",
    },
  })

  function onSubmit(values: Shelter) {
    console.log("Values ", values)
    form.reset()
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="relative z-[1200] space-y-8"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label className="text-lg font-thin">Person info</Label>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      className="w-full max-w-[50%]"
                      placeholder="John Doe"
                      type="text"
                      {...field}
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
            <Label className="text-lg font-thin">Shelter condition</Label>
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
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
                  <FormDescription>
                    Current status of the shelter
                  </FormDescription>
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label className="text-lg font-thin">Location details</Label>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="lat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Latitude</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="0"
                      type="text"
                      inputMode="decimal"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    X axis coordinate of the shelter
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lng"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Longitude</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="0"
                      type="text"
                      inputMode="decimal"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Y axis coordinate of the shelter
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label className="text-lg font-thin">Availability status</Label>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="capacity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacity</FormLabel>
                  <FormControl>
                    <Input placeholder="0" type="number" min={0} {...field} />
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
                  <FormLabel>Current Occupants</FormLabel>
                  <FormControl>
                    <Input placeholder="0" type="number" min={0} {...field} />
                  </FormControl>
                  <FormDescription>
                    No. of residents in the shelter
                  </FormDescription>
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
                  <FormLabel>Description</FormLabel>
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
