import useToast from '#/components/hooks/useToast.ts'
import { api } from '#/queries/honoClient.ts'
import type { CopperKnobDance } from '#shared/copperKnob.ts'
import {
  CheckCircleIcon,
  EllipsisHorizontalCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/solid'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid/esm/index'
import { Button, Tooltip } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'

const addDance = api.dances.add.$post

const AddDanceButton = (dance: CopperKnobDance) => {
  const {
    mutate: addDanceMutation,
    isPending,
    isError,
    isSuccess,
  } = useMutation({
    mutationFn: () => {
      return addDance({ json: { dance } })
    },
  })

  useToast({
    message: 'Error',
    description: 'There was an error adding this dance',
    icon: <ExclamationCircleIcon />,
    enabled: isError,
    variant: 'danger',
  })

  const handleAddDance = async () => {
    addDanceMutation()
  }
  return (
    <Tooltip delay={0}>
      <Button
        isIconOnly
        aria-label="Add dance to library"
        size="sm"
        variant="primary"
        onClick={() => handleAddDance()}
      >
        {isPending ? (
          <EllipsisHorizontalCircleIcon />
        ) : isSuccess ? (
          <CheckCircleIcon />
        ) : (
          <PlusIcon />
        )}
      </Button>{' '}
      <Tooltip.Content>
        <p>Add dance to library</p>
      </Tooltip.Content>
    </Tooltip>
  )
}

export default AddDanceButton
