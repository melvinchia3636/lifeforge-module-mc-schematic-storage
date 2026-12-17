import type { SchematicEntry } from '@'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useModuleTranslation } from '@lifeforge/localization'
import { Box, ModalHeader, WithQuery, toast } from '@lifeforge/ui'

import { forgeAPI } from '@/manifest'

import { ActiveSharePanel } from './components/ActiveSharePanel'
import { CreateShareForm } from './components/CreateShareForm'

export function ShareSchematicModal({
  data: { entry },
  onClose
}: {
  data: { entry: SchematicEntry }
  onClose: () => void
}) {
  const { t } = useModuleTranslation()
  const queryClient = useQueryClient()

  const shareQuery = useQuery(
    forgeAPI.schematics.getShare.input({ id: entry.id }).queryOptions()
  )

  const invalidateShare = () =>
    queryClient.invalidateQueries({
      queryKey: forgeAPI.schematics.getShare.input({ id: entry.id }).key
    })

  const createMutation = useMutation(
    forgeAPI.schematics.createShare.input({ id: entry.id }).mutationOptions({
      onSuccess: () => {
        void invalidateShare()
        toast.success(t('share.created'))
      },
      onError: () => {
        toast.error(t('share.failed'))
      }
    })
  )

  const revokeMutation = useMutation(
    forgeAPI.schematics.revokeShare.input({ id: entry.id }).mutationOptions({
      onSuccess: () => {
        void invalidateShare()
        toast.success(t('share.revoked'))
      },
      onError: () => {
        toast.error(t('share.failed'))
      }
    })
  )

  return (
    <Box minWidth="40vw" width="100%">
      <ModalHeader icon="tabler:share" title="modals.share" onClose={onClose} />
      <WithQuery query={shareQuery}>
        {({ token }) =>
          token ? (
            <ActiveSharePanel
              revoking={revokeMutation.isPending}
              token={token}
              onRevoke={() => {
                revokeMutation.mutate({})
              }}
            />
          ) : (
            <CreateShareForm
              creating={createMutation.isPending}
              onCreate={password => {
                createMutation.mutate({ password })
              }}
            />
          )
        }
      </WithQuery>
    </Box>
  )
}
