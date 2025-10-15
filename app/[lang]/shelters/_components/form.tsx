"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import { useShelters } from "@/app/[lang]/shelters-provider"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  ShelterSchema,
  ShelterStatusEnum,
  type Shelter,
  type ShelterInput,
  type ShelterOutput,
} from "@/types/shelter"
import { camelToSnake } from "@/utils/caseConverter"
import { zodResolver } from "@hookform/resolvers/zod"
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
  const { t } = useIntl()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  if (!t) return <div>Loading Translations...</div>

  function onSubmit(values: Shelter) {
    const newShelter = {
      ...values,
      isVerified: false,
      confirmations: 0,
    }

    console.log("HERE")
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
          className="relative z-[1200] space-y-3 lg:space-y-8 bg-white px-4 py-2 lg:p-6 lg:rounded-2xl w-full mx-auto"
        >
          {/* Shelter Name + Address */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm md:text-base font-medium text-black">
                    {t.components.shelterForm.shelter_name_label} *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="text-black text-sm md:text-base"
                      placeholder={t.components.shelterForm.shelter_name_label}
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm md:text-base font-medium text-black">
                    {t.commons.address} *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="text-black text-sm md:text-base"
                      placeholder={t.components.shelterForm.address_placeholder}
                      {...field}
                      required
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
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
                  <FormLabel className="text-sm md:text-base font-medium text-black">
                    {t.commons.status} *
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    required
                  >
                    <FormControl>
                      <SelectTrigger className="!bg-white text-black text-sm md:text-base">
                        <SelectValue
                          placeholder={
                            t.components.shelterForm
                              .select_shelter_status_placeholder
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="relative left-10 z-[2500] bg-white cursor-pointer">
                      <SelectItem
                        className="text-green-600 font-medium cursor-pointer flex"
                        value={ShelterStatusEnum.enum.OPEN}
                      >
                        {t.commons.open}
                      </SelectItem>
                      <SelectItem
                        className="text-yellow-600 font-medium cursor-pointer"
                        value={ShelterStatusEnum.enum.MAINTENANCE}
                      >
                        {t.commons.maintenance}
                      </SelectItem>
                      <SelectItem
                        className="text-red-600 font-medium cursor-pointer flex"
                        value={ShelterStatusEnum.enum.CLOSED}
                      >
                        {t.commons.closed}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-xs" />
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
                  <FormLabel className="text-sm md:text-base font-medium text-black">
                    {t.commons.capacity} *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-inner-spin-button]:appearance-none text-black text-sm md:text-base"
                      type="number"
                      min={0}
                      placeholder="0"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    {t.components.shelterForm.capacity_description}
                  </FormDescription>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentOccupancy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm md:text-base font-medium text-black whitespace-nowrap">
                    {t.components.shelterForm.current_occupants_label} *
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-inner-spin-button]:appearance-none text-black text-sm md:text-base"
                      type="number"
                      min={0}
                      placeholder="0"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    {t.components.shelterForm.current_occupants_description}
                  </FormDescription>
                  <FormMessage className="text-xs" />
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
                <FormLabel className="text-sm md:text-base font-medium text-black">
                  {t.commons.description}
                </FormLabel>
                <FormControl>
                  <Textarea
                    rows={4}
                    placeholder={
                      t.components.shelterForm.description_placeholder
                    }
                    className="text-sm md:text-base resize-none text-black !bg-white
                    !focus-visible:outline-none !focus-visible:ring-0 !focus-visible:border-black !border-black !outline-none !outline-black !outline-0
                    "
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          {/* Submit */}
          <div className="mt-4 lg:mt-0 w-full flex justify-end">
            <Button className="px-4 py-1 md:px-6 md:py-2 text-white rounded-lg bg-green-600 hover:bg-green-700">
              {t.commons.submit}
            </Button>
          </div>
        </form>
      </Form>

      {/* Confirmation Modal */}
      <AlertButton
        dialogOpen={isOpenConfirm}
        dialogOpenChange={setIsOpenConfirm}
        title={t.components.shelterForm.confirm_dialog_title}
        description={t.components.shelterForm.confirm_dialog_description}
        cancelText={t.components.shelterForm.confirm_dialog_cancel}
        actionText={t.components.shelterForm.confirm_dialog_action}
        action={form.handleSubmit(onSubmit)}
      />
    </>
  )
}
