import { useIntl } from "@/app/[lang]/intl-provider"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { X } from "lucide-react"

export default function EmergencyResources() {
  const { t } = useIntl()

  if (!t) return <div>Loading translations...</div>

  return (
    <Dialog>
      <DialogTrigger className="px-6 py-3 rounded-full bg-red-600 text-white font-medium shadow hover:bg-red-700 text-xs md:text-lg">
        {t.components.emergencyDialog.trigger_button}
      </DialogTrigger>

      <DialogContent className="z-[1000] bg-neutral-50 max-w-lg p-6 rounded-none md:rounded-xl shadow-xl overflow-y-auto max-h-[90vh] max-h-full md:max-h-fit">
        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none">
          <X className="h-4 w-4 text-black" />
        </DialogClose>
        <DialogHeader>
          <DialogTitle className="text-lg text-black font-bold">
            {t.components.emergencyDialog.title}
          </DialogTitle>
          <DialogDescription>
            {t.components.emergencyDialog.description}{" "}
            <b>{t.commons.earthquakes}</b>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-sm mt-4">
          {/* Hotlines */}
          <section>
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              🚨 {t.components.emergencyDialog.hotlines_title}
            </h3>
            <ul className="mt-2 space-y-2 text-gray-700">
              <li>
                📞 {t.components.emergencyDialog.emergency_number_label}:{" "}
                <a
                  href="tel:911"
                  className="font-bold text-blue-600 hover:underline"
                >
                  911
                </a>
              </li>
              <li>
                🏥 {t.components.emergencyDialog.red_cross_label}:{" "}
                <a
                  href="tel:+63323289238"
                  className="font-bold text-blue-600 hover:underline"
                >
                  (032) 328 9238
                </a>
                <p className="text-xs text-gray-500">
                  {t.commons.source}:{" "}
                  <a
                    href="https://redcross.org.ph/"
                    target="_blank"
                    className="underline"
                  >
                    Philippine Red Cross
                  </a>{" "}
                  • {t.components.emergencyDialog.last_verified_label}: Jan 2025
                </p>
              </li>
              <li>
                🛠 CDRRMO / NDRRMC:{" "}
                <a
                  href="tel:+63289115061"
                  className="font-bold text-blue-600 hover:underline"
                >
                  (02) 8911-5061
                </a>
              </li>
              <li>
                🔥 {t.components.emergencyDialog.fire_dept_label}:{" "}
                <a
                  href="tel:160"
                  className="font-bold text-blue-600 hover:underline"
                >
                  160
                </a>
              </li>
            </ul>
          </section>

          {/* Nearest shelters */}
          <section>
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              🏠 {t.components.emergencyDialog.nearest_shelters_title}
            </h3>
            <p className="text-gray-600">
              {t.components.emergencyDialog.nearest_shelters_description}:
            </p>
            <ul className="mt-2 space-y-1 text-gray-700 list-disc list-inside">
              <p>{t.components.emergencyDialog.feature_not_implemented}</p>
            </ul>
            <p className="text-xs text-gray-500 mt-1">
              {t.components.emergencyDialog.actual_shelter_data_note}
            </p>
          </section>

          {/* Safety Guide */}
          <section>
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              📖 {t.components.emergencyDialog.safety_guide_title}
            </h3>
            <ul className="mt-2 space-y-1 text-gray-700 list-disc list-inside">
              <li>
                <b>{t.components.emergencyDialog.safety_guide_item_1}</b>{" "}
                {t.components.emergencyDialog.safety_guide_item_1_2}
              </li>
              <li>{t.components.emergencyDialog.safety_guide_item_2}</li>
              <li>{t.components.emergencyDialog.safety_guide_item_3}</li>
              <li>{t.components.emergencyDialog.safety_guide_item_4}</li>
              <li>{t.components.emergencyDialog.safety_guide_item_5}</li>
              <li>{t.components.emergencyDialog.safety_guide_item_6}</li>
            </ul>
          </section>

          {/* Disclaimer */}
          <section className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              ⚠️ {t.commons.disclaimer}:{" "}
              {t.components.emergencyDialog.disclaimer_text} <b>911</b>{" "}
              {t.components.emergencyDialog.disclaimer_text_2}
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
