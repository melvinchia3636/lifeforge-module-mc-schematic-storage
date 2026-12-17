import { useCallback, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

import { useModuleTranslation } from '@lifeforge/localization'
import { Flex, Icon, Text } from '@lifeforge/ui'

import { ChecklistProgress } from '@/components/modals/SchematicMaterialsModal/components/ChecklistProgress'
import { MaterialsTable } from '@/components/modals/SchematicMaterialsModal/components/MaterialsTable'
import { APIError, type InferOutput } from '@lifeforge/api'

import { forgeAPI } from '@/manifest'

import {
  SHARE_CHECKLIST_EVENT,
  SHARE_SOCKET_CHANNEL,
  SHARE_SOCKET_NAMESPACE
} from '../../../../lib/share'

type SharedChecklistData = InferOutput<
  typeof forgeAPI.schematics.accessShared
>

const API_HOST = (import.meta.env.VITE_API_HOST ?? '').replace(/\/$/, '')

export function SharedChecklist({
  token,
  password,
  data,
  onInvalid
}: {
  token: string
  password: string
  data: SharedChecklistData
  onInvalid: () => void
}) {
  const { t } = useModuleTranslation()
  const [checkedMaterials, setCheckedMaterials] = useState<Set<string>>(
    () => new Set(data.checkedMaterials)
  )
  const [pendingMaterial, setPendingMaterial] = useState<string | null>(null)
  const [toggleFailed, setToggleFailed] = useState(false)
  const pendingRef = useRef(false)

  useEffect(() => {
    pendingRef.current = pendingMaterial !== null
  }, [pendingMaterial])

  useEffect(() => {
    const socket = io(
      `${API_HOST || window.location.origin}${SHARE_SOCKET_NAMESPACE}`,
      {
        auth: { channel: SHARE_SOCKET_CHANNEL, token, password },
        transports: ['websocket', 'polling']
      }
    )

    const handleChecklistUpdate = (payload: {
      checkedMaterials?: unknown
    }) => {
      if (!Array.isArray(payload.checkedMaterials)) {
        return
      }

      setCheckedMaterials(
        new Set(
          payload.checkedMaterials.filter(
            (material): material is string => typeof material === 'string'
          )
        )
      )
    }

    socket.on(SHARE_CHECKLIST_EVENT, handleChecklistUpdate)

    return () => {
      socket.off(SHARE_CHECKLIST_EVENT, handleChecklistUpdate)
      socket.disconnect()
    }
  }, [password, token])

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (pendingRef.current) {
        return
      }

      void forgeAPI.schematics.syncShared
        .mutateRaw({ token, password })
        .then(result => {
          setCheckedMaterials(new Set(result.checkedMaterials))
        })
        .catch(error => {
          if (error instanceof APIError && error.status === 404) {
            onInvalid()
          }
        })
    }, 5000)

    return () => {
      window.clearInterval(interval)
    }
  }, [onInvalid, password, token])

  const toggleMaterial = useCallback(
    async (material: string, checked: boolean) => {
      if (pendingMaterial !== null) {
        return
      }

      const previous = checkedMaterials
      const next = new Set(previous)

      if (checked) {
        next.add(material)
      } else {
        next.delete(material)
      }

      setCheckedMaterials(next)
      setPendingMaterial(material)
      setToggleFailed(false)

      try {
        const result = await forgeAPI.schematics.toggleSharedMaterial.mutateRaw(
          {
            token,
            password,
            material,
            checked
          }
        )

        setCheckedMaterials(new Set(result.checkedMaterials))
      } catch (error) {
        if (error instanceof APIError && error.status === 404) {
          onInvalid()

          return
        }

        setCheckedMaterials(previous)
        setToggleFailed(true)
      } finally {
        setPendingMaterial(null)
      }
    },
    [checkedMaterials, onInvalid, password, pendingMaterial, token]
  )

  const gatheredCount = data.materials.filter(material =>
    checkedMaterials.has(material.id)
  ).length
  const totalItems = data.materials.reduce(
    (sum, material) => sum + material.count,
    0
  )

  return (
    <>
      <Flex align="center" gap="sm" mb="md" minWidth="0">
        <Icon color="primary" icon="ph:blueprint-bold" size="2em" />
        <Flex direction="column" minWidth="0">
          <Text as="h1" size="xl" truncate weight="semibold">
            {data.name}
          </Text>
          {data.materials.length > 0 && (
            <Text color="muted" size="sm">
              {t('materials.summary', {
                types: data.materials.length,
                blocks: totalItems.toLocaleString()
              })}
            </Text>
          )}
        </Flex>
      </Flex>
      {data.materials.length > 0 && (
        <ChecklistProgress
          checked={gatheredCount}
          total={data.materials.length}
        />
      )}
      <MaterialsTable
        checkedMaterials={checkedMaterials}
        materials={data.materials}
        pendingMaterial={pendingMaterial}
        onToggle={(material, checked) => {
          void toggleMaterial(material, checked)
        }}
      />
      {toggleFailed && (
        <Text color="rose-500" mt="sm" size="sm">
          {t('publicShare.toggleFailed')}
        </Text>
      )}
    </>
  )
}
