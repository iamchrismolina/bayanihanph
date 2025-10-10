import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"
import { type BaseSyntheticEvent } from "react"

interface AlertButtonProps {
  dialogOpen?: boolean
  dialogOpenChange?: React.Dispatch<React.SetStateAction<boolean>>
  trigger?: string | React.ReactNode
  triggerClass?: string
  title: string
  description: string
  cancelText: string
  actionText: string
  cancel?: <T, U>(...args: T[]) => U
  action: <T extends BaseSyntheticEvent<object, any, any>>(...args: T[]) => void
}

export default function AlertButton({
  dialogOpen,
  dialogOpenChange,
  trigger,
  triggerClass,
  title,
  description,
  cancelText,
  actionText,
  cancel,
  action,
}: AlertButtonProps) {
  return (
    <AlertDialog open={dialogOpen} onOpenChange={dialogOpenChange}>
      <AlertDialogTrigger
        className={cn(
          `focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${
            trigger ? "" : "hidden"
          } bg-green-500`,
          triggerClass
        )}
      >
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogContent className="z-[3000] data-[state=open]:!animate-none data-[state=closed]:!animate-none bg-amber-50">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-black">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-gray-700">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="cursor-pointer bg-gray-200 text-gray-700"
            onClick={cancel}
          >
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            className="cursor-pointer bg-green-600 hover:bg-green-700 text-white"
            onClick={action}
          >
            {actionText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
