import { useCallback, useState } from 'react'

import { APIError, type InferOutput } from '@lifeforge/api'
import { useModuleTranslation } from '@lifeforge/localization'
import { Card, Flex, NotFoundScreen } from '@lifeforge/ui'

import { forgeAPI } from '@/manifest'

import { SharePasswordGate } from './components/SharePasswordGate'
import { SharedChecklist } from './components/SharedChecklist'

type SharedChecklistData = InferOutput<
  typeof forgeAPI.schematics.accessShared
>

export default function SharedPage() {
  const { t } = useModuleTranslation()
  const [token] = useState(
    () => new URLSearchParams(window.location.search).get('token')?.trim() ?? ''
  )
  const [session, setSession] = useState<{
    password: string
    data: SharedChecklistData
  } | null>(null)
  const [error, setError] = useState<
    'unavailable' | 'wrongPassword' | 'failed' | null
  >(token ? null : 'unavailable')

  const handleUnlock = async (password: string) => {
    if (!token) {
      return
    }

    setError(null)

    try {
      const data = await forgeAPI.schematics.accessShared.mutateRaw({
        token,
        password
      })

      setSession({ password, data })
    } catch (unlockError) {
      if (unlockError instanceof APIError) {
        if (unlockError.status === 404) {
          setError('unavailable')
        } else if (unlockError.status === 401) {
          setError('wrongPassword')
        } else {
          setError('failed')
        }
      } else {
        setError('failed')
      }
    }
  }

  const handleInvalid = useCallback(() => {
    setSession(null)
    setError('unavailable')
  }, [])

  return (
    <Flex
      align="center"
      justify="center"
      minHeight="100dvh"
      overflowY="auto"
      p="lg"
      width="100%"
    >
      <Card maxWidth={session ? '56em' : '40em'} p="2xl" r="xl" width="100%">
        {error === 'unavailable' ? (
          <NotFoundScreen
            message={t('publicShare.unavailable.description')}
            title={t('publicShare.unavailable.title')}
          />
        ) : session ? (
          <SharedChecklist
            data={session.data}
            password={session.password}
            token={token}
            onInvalid={handleInvalid}
          />
        ) : (
          <SharePasswordGate error={error} onUnlock={handleUnlock} />
        )}
      </Card>
    </Flex>
  )
}
