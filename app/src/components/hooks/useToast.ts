import { toast } from '@heroui/react/toast'
import type { ToastVariants } from '@heroui/styles'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

type UseToastProps = {
  message: string
  description: string
  icon: ReactNode
  enabled: boolean
  variant: ToastVariants['variant']
}
const useToast = ({
  message,
  description,
  icon,
  enabled,
  variant = 'default',
}: UseToastProps) => {
  useEffect(() => {
    if (enabled) {
      const id = toast(message, {
        actionProps: {
          children: 'Dismiss',
          onPress: () => toast.close(id),
          variant: 'tertiary',
        },
        description: description,
        indicator: icon,
        variant,
      })
    }
  }, [enabled])
}

export default useToast
