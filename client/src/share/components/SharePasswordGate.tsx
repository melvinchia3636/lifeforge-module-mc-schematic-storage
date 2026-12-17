import { useState } from 'react'

import { useModuleTranslation } from '@lifeforge/localization'
import { Button, Flex, Icon, Text, TextInput } from '@lifeforge/ui'

export function SharePasswordGate({
  error,
  onUnlock
}: {
  error: 'wrongPassword' | 'failed' | null
  onUnlock: (password: string) => Promise<void>
}) {
  const { t } = useModuleTranslation()
  const [password, setPassword] = useState('')
  const [unlocking, setUnlocking] = useState(false)

  const submit = async () => {
    if (!password || unlocking) {
      return
    }

    setUnlocking(true)

    try {
      await onUnlock(password)
    } finally {
      setUnlocking(false)
    }
  }

  return (
    <Flex direction="column" gap="md" width="100%">
      <Flex align="center" gap="sm">
        <Icon color="primary" icon="ph:blueprint-bold" size="2em" />
        <Text as="h1" size="xl" weight="semibold">
          {t('publicShare.title')}
        </Text>
      </Flex>
      <Text color="muted">{t('publicShare.passwordDescription')}</Text>
      <TextInput
        required
        autoFocus
        disabled={unlocking}
        errorMsg={
          error === 'wrongPassword'
            ? t('publicShare.wrongPassword')
            : error === 'failed'
              ? t('publicShare.failed')
              : undefined
        }
        icon="tabler:lock"
        isPassword
        label="publicShare.password"
        placeholder={t('publicShare.passwordPlaceholder')}
        value={password}
        onChange={setPassword}
        onEnter={() => {
          void submit()
        }}
      />
      <Button
        disabled={!password || unlocking}
        icon="tabler:lock-open"
        loading={unlocking}
        onClick={() => {
          void submit()
        }}
      >
        publicShare.unlock
      </Button>
    </Flex>
  )
}
