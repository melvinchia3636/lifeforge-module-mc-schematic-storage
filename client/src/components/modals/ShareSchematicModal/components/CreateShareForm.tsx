import { useState } from 'react'

import { useModuleTranslation } from '@lifeforge/localization'
import { Button, Flex, Text, TextInput } from '@lifeforge/ui'

export function CreateShareForm({
  creating,
  onCreate
}: {
  creating: boolean
  onCreate: (password: string) => void
}) {
  const { t } = useModuleTranslation()
  const [password, setPassword] = useState('')

  const submit = () => {
    if (password.trim() && !creating) {
      onCreate(password)
    }
  }

  return (
    <Flex direction="column" gap="md">
      <Text color="muted">{t('share.description')}</Text>
      <TextInput
        required
        isPassword
        icon="tabler:lock"
        label="share.password"
        placeholder={t('share.passwordPlaceholder')}
        value={password}
        onChange={setPassword}
        onEnter={submit}
      />
      <Button
        disabled={!password.trim() || creating}
        icon="tabler:link"
        loading={creating}
        onClick={submit}
      >
        share.create
      </Button>
    </Flex>
  )
}
