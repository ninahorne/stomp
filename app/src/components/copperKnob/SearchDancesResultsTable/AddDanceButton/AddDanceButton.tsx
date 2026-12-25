import { api } from '#/queries/honoClient.ts'
import type { CopperKnobDance } from '#shared/copperKnob.ts'
import {
  CheckCircleIcon,
  EllipsisHorizontalCircleIcon,
  ExclamationCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/solid'
import { Button, toast, Tooltip } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'

const addDance = api.dances.add.$post

type AddDanceProps = {
  dance: CopperKnobDance
}

const AddDanceButton = ({ dance }: AddDanceProps) => {
  const {
    mutate: addDanceMutation,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: () => {
      return addDance({ json: { dance } })
    },
    onSuccess: () => {
      const id = toast('Success!', {
        actionProps: {
          children: 'Dismiss',
          onPress: () => toast.close(id),
          variant: 'tertiary',
        },
        description: `${dance.title} was added to your collection.`,
        indicator: <CheckCircleIcon />,
        variant: 'success',
      })
    },
    onError: () => {
      const id = toast('Error!', {
        actionProps: {
          children: 'Dismiss',
          onPress: () => toast.close(id),
          variant: 'tertiary',
        },
        description: `${dance.title} was not added to your collection`,
        indicator: <ExclamationCircleIcon />,
        variant: 'danger',
      })
    },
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
