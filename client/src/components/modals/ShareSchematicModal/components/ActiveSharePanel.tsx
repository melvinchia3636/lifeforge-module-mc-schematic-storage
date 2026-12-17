import { useModuleTranslation } from '@lifeforge/localization'
import { Box, Button, Flex, Text, toast } from '@lifeforge/ui'

import { getShareUrl } from '@/utils/share'

export function ActiveSharePanel({
  token,
  revoking,
  onRevoke
}: {
  token: string
  revoking: boolean
  onRevoke: () => void
}) {
  const { t } = useModuleTranslation()
  const url = getShareUrl(token)

  const copyLink = () => {
    void navigator.clipboard.writeText(url)
    toast.success(t('share.copied'))
  }

  return (
    <Flex direction="column" gap="md">
      <Text color="muted">{t('share.activeDescription')}</Text>
      <Flex direction="column" gap="xs">
        <Text size="sm" weight="medium">
          {t('share.linkLabel')}
        </Text>
        <Box
          bg={{ base: 'bg-100', dark: 'bg-800' }}
          p="md"
          r="lg"
          style={{ fontFamily: 'monospace', wordBreak: 'break-all' }}
        >
          <Text size="sm">{url}</Text>
        </Box>
      </Flex>
      <Text color="muted" size="sm">
        {t('share.passwordNote')}
      </Text>
      <Flex gap="sm" wrap="wrap">
        <Button flex="1" icon="tabler:copy" onClick={copyLink}>
          share.copy
        </Button>
        <Button
          flex="1"
          dangerous
          disabled={revoking}
          icon="tabler:link-off"
          loading={revoking}
          variant="secondary"
          onClick={onRevoke}
        >
          share.revoke
        </Button>
      </Flex>
    </Flex>
  )
}
