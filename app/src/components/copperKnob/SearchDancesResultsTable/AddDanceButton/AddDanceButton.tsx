import { api } from '#/queries/honoClient.ts'
import { libraryQueryOptions } from '#/queries/library.ts'
import { HttpError } from '#/queries/retry.ts'
import type { CopperKnobDance } from '#shared/copperKnob.ts'
import {
  CheckCircleIcon,
  EllipsisHorizontalCircleIcon,
  ExclamationCircleIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/solid'
import { Button, toast, Tooltip } from '@heroui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const addDance = api.dances.add.$post
const removeDance = api.dances[':id'].$delete

type AddDanceProps = {
  dance: CopperKnobDance
}

const AddDanceButton = ({ dance }: AddDanceProps) => {
  const queryClient = useQueryClient()
  const { data: savedId } = useQuery({
    ...libraryQueryOptions,
    select: (dances) => dances.find((saved) => saved.url === dance.url)?.id,
  })

  const { mutate: toggleDance, isPending } = useMutation({
    mutationFn: async (idToRemove: number | undefined) => {
      const res =
        idToRemove === undefined
          ? await addDance({ json: { dance } })
          : await removeDance({ param: { id: String(idToRemove) } })
      if (!res.ok)
        throw new HttpError(res.status, `Library update failed: ${res.status}`)
    },
    onSuccess: (_data, idToRemove) => {
      const id = toast('Success!', {
        actionProps: {
          children: 'Dismiss',
          onPress: () => toast.close(id),
          variant: 'tertiary',
        },
        description: `${dance.title} was ${idToRemove === undefined ? 'added to' : 'removed from'} your collection.`,
        indicator: <CheckCircleIcon />,
        variant: 'success',
      })
      // Returned so the button stays pending until the library has refreshed
      return queryClient.invalidateQueries({
        queryKey: libraryQueryOptions.queryKey,
      })
    },
    onError: (_error, idToRemove) => {
      const id = toast('Error!', {
        actionProps: {
          children: 'Dismiss',
          onPress: () => toast.close(id),
          variant: 'tertiary',
        },
        description: `${dance.title} was not ${idToRemove === undefined ? 'added to' : 'removed from'} your collection`,
        indicator: <ExclamationCircleIcon />,
        variant: 'danger',
      })
    },
  })

  const isSaved = savedId !== undefined
  const label = isSaved ? 'Remove dance from library' : 'Add dance to library'

  return (
    <Tooltip delay={0}>
      <Button
        isIconOnly
        aria-label={label}
        isDisabled={isPending}
        size="sm"
        variant={isSaved ? 'danger' : 'primary'}
        onClick={() => toggleDance(savedId)}
      >
        {isPending ? (
          <EllipsisHorizontalCircleIcon />
        ) : isSaved ? (
          <TrashIcon />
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
