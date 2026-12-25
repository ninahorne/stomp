import { api } from '#/queries/honoClient.ts'
import { libraryQueryOptions } from '#/queries/library.ts'
import { HttpError } from '#/queries/retry.ts'
import type { CopperKnobDance } from '#shared/copperKnob.ts'
import {
  CheckCircleIcon,
  EllipsisHorizontalCircleIcon,
  ExclamationCircleIcon,
  PlusIcon,
} from '@heroicons/react/24/solid'
import { Button, toast, Tooltip } from '@heroui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const addDance = api.dances.add.$post

type AddDanceProps = {
  dance: CopperKnobDance
}

const AddDanceButton = ({ dance }: AddDanceProps) => {
  const queryClient = useQueryClient()
  const { data: isSaved = false } = useQuery({
    ...libraryQueryOptions,
    select: (dances) => dances.some((saved) => saved.url === dance.url),
  })

  
  const {
    mutate: addDanceMutation,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: async () => {
      const res = await addDance({ json: { dance } })
      if (!res.ok) throw new HttpError(res.status, `Add failed: ${res.status}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: libraryQueryOptions.queryKey })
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
  const isAdded = isSaved || isSuccess
  const label = isAdded ? 'Dance is in your library' : 'Add dance to library'

  return (
    <Tooltip delay={0}>
      <Button
        isIconOnly
        aria-label={label}
        isDisabled={isAdded || isPending}
        size="sm"
        variant="primary"
        onClick={() => handleAddDance()}
      >
        {isPending ? (
          <EllipsisHorizontalCircleIcon />
        ) : isAdded ? (
          <CheckCircleIcon />
        ) : (
          <PlusIcon />
        )}
      </Button>{' '}
      <Tooltip.Content>
        <p>{label}</p>
      </Tooltip.Content>
    </Tooltip>
  )
}

export default AddDanceButton
