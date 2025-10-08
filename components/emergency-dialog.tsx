import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function EmergencyResources() {
  return (
    <Dialog>
      <DialogTrigger className="px-6 py-3 rounded-full bg-red-600 text-white font-medium shadow hover:bg-red-700">
        Emergency Resources
      </DialogTrigger>

      <DialogContent className="z-[700] bg-neutral-50 max-w-lg p-6 rounded-xl shadow-xl overflow-y-auto max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-lg text-black font-bold">
            Emergency Resources
          </DialogTitle>
          <DialogDescription>
            Quick access to critical information during <b>earthquakes</b>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-sm mt-4">
          {/* Hotlines */}
          <section>
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              🚨 Hotlines
            </h3>
            <ul className="mt-2 space-y-2 text-gray-700">
              <li>
                📞 Emergency (Police/Ambulance/Rescue):{" "}
                <a
                  href="tel:911"
                  className="font-bold text-blue-600 hover:underline"
                >
                  911
                </a>
              </li>
              <li>
                🏥 Philippine Red Cross Cebu:{" "}
                <a
                  href="tel:+63323289238"
                  className="font-bold text-blue-600 hover:underline"
                >
                  (032) 328 9238
                </a>
                <p className="text-xs text-gray-500">
                  Source:{" "}
                  <a
                    href="https://redcross.org.ph/"
                    target="_blank"
                    className="underline"
                  >
                    Philippine Red Cross
                  </a>{" "}
                  • Last verified: Jan 2025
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
                🔥 Fire Dept (in case of fires):{" "}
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
              🏠 Nearest Shelters
            </h3>
            <p className="text-gray-600">
              Showing 3 nearest shelters (demo only):
            </p>
            <ul className="mt-2 space-y-1 text-gray-700 list-disc list-inside">
              <p>Feature to be implemented...</p>
            </ul>
            <p className="text-xs text-gray-500 mt-1">
              *Actual shelter data will be loaded from local authorities in
              future updates.
            </p>
          </section>

          {/* Safety Guide */}
          <section>
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              📖 Quick Earthquake Safety Guide
            </h3>
            <ul className="mt-2 space-y-1 text-gray-700 list-disc list-inside">
              <li>
                <b>Drop, Cover, Hold On</b> during shaking.
              </li>
              <li>Stay away from windows and heavy objects.</li>
              <li>Do not use elevators.</li>
              <li>
                After shaking stops, move to an open area away from buildings.
              </li>
              <li>Check for injuries, fire, or gas leaks before leaving.</li>
              <li>Head to designated shelters and follow local officials.</li>
            </ul>
          </section>

          {/* Disclaimer */}
          <section className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              ⚠️ Disclaimer: We do our best to keep emergency contact details
              accurate. Numbers may change during disasters. If in doubt, call{" "}
              <b>911</b> or your local authorities. Please report incorrect
              information to help us improve.
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
