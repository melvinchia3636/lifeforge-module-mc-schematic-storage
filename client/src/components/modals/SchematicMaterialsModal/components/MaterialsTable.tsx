import { Fragment, useState } from 'react'

import { useModuleTranslation } from '@lifeforge/localization'
import {
  Box,
  Button,
  Checkbox,
  EmptyStateScreen,
  Flex,
  IconTooltip,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Text
} from '@lifeforge/ui'

import { MaterialIcon } from '@/components/modals/SchematicMaterialsModal/components/MaterialIcon'
import formatMaterialCount from '@/utils/formatMaterialCount'
import type { MaterialCount } from '@/utils/materials'
import { getMaterialName } from '@/utils/mcAssets'
import { summarizeRawMaterials } from '@/utils/recipes'

export function MaterialsTable({
  checkedMaterials,
  materials,
  pendingMaterial,
  onToggle
}: {
  checkedMaterials: Set<string>
  materials: MaterialCount[]
  pendingMaterial: string | null
  onToggle: (material: string, checked: boolean) => void
}) {
  const { t } = useModuleTranslation()
  const [expandedMaterials, setExpandedMaterials] = useState<Set<string>>(
    () => new Set()
  )

  const toggleExpanded = (id: string) => {
    setExpandedMaterials(previous => {
      const next = new Set(previous)

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  if (materials.length === 0) {
    return (
      <EmptyStateScreen
        smaller
        icon="tabler:package-off"
        message={{ id: 'materials' }}
        py="2xl"
      />
    )
  }

  return (
    <Box maxHeight="60vh" overflowY="auto">
      <Table width="100%">
        <TableHeader>
          <TableRow>
            <TableHeaderCell
              nowrap
              align="center"
              style={{ paddingLeft: '0.25em', paddingRight: 0, width: '1px' }}
            />
            <TableHeaderCell align="left">
              {t('materials.material')}
            </TableHeaderCell>
            <TableHeaderCell align="right">
              {t('materials.count')}
            </TableHeaderCell>
            <TableHeaderCell nowrap align="center" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {materials.map(material => {
            const isChecked = checkedMaterials.has(material.id)
            const rawMaterials = summarizeRawMaterials(
              material.id,
              material.count
            )
            const isExpanded =
              rawMaterials.length > 0 && expandedMaterials.has(material.id)

            return (
              <Fragment key={material.id}>
                <TableRow>
                  <TableCell
                    nowrap
                    align="center"
                    style={{
                      paddingLeft: '0.5em',
                      paddingRight: 0,
                      width: '1px'
                    }}
                  >
                    {rawMaterials.length > 0 && (
                      <Button
                        icon={
                          isExpanded
                            ? 'tabler:chevron-down'
                            : 'tabler:chevron-right'
                        }
                        iconProps={{ size: '1.25em' }}
                        p="sm"
                        variant="plain"
                        onClick={() => {
                          toggleExpanded(material.id)
                        }}
                        aria-label={t('materials.toggleRawMaterials')}
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <Flex align="center" gap="sm" minWidth="0">
                      <MaterialIcon id={material.id} />
                      <Text
                        truncate
                        color={isChecked ? 'muted' : 'inherit'}
                        decoration={isChecked ? 'line-through' : 'none'}
                      >
                        {getMaterialName(material.id)}
                      </Text>
                    </Flex>
                  </TableCell>
                  <TableCell nowrap align="right">
                    <Flex align="center" gap="sm" justify="end">
                      <Text
                        color={isChecked ? 'muted' : 'inherit'}
                        decoration={isChecked ? 'line-through' : 'none'}
                        weight="medium"
                      >
                        {material.count.toLocaleString()}
                      </Text>
                      <IconTooltip
                        icon="tabler:info-circle"
                        iconProps={{ size: '1em' }}
                        id={`material-${material.id}`}
                      >
                        {formatMaterialCount(material.count)}
                      </IconTooltip>
                    </Flex>
                  </TableCell>
                  <TableCell nowrap align="center">
                    <Flex justify="center">
                      <Checkbox
                        checked={isChecked}
                        disabled={pendingMaterial !== null}
                        onCheckedChange={checked => {
                          onToggle(material.id, checked)
                        }}
                      />
                    </Flex>
                  </TableCell>
                </TableRow>
                {isExpanded && (
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Flex
                        direction="column"
                        gap="sm"
                        style={{ paddingLeft: '4.5em' }}
                      >
                        {rawMaterials.map(rawMaterial => (
                          <Flex
                            key={rawMaterial.id}
                            align="center"
                            gap="sm"
                            justify="between"
                          >
                            <Flex align="center" gap="sm" minWidth="0">
                              <MaterialIcon id={rawMaterial.id} />
                              <Text truncate>
                                {getMaterialName(rawMaterial.id)}
                              </Text>
                            </Flex>
                            <Flex align="center" gap="sm" justify="end">
                              <Text color="muted" weight="medium">
                                {rawMaterial.count.toLocaleString()}
                              </Text>
                              <IconTooltip
                                icon="tabler:info-circle"
                                iconProps={{ size: '1em' }}
                                id={`raw-material-${material.id}-${rawMaterial.id}`}
                              >
                                {formatMaterialCount(rawMaterial.count)}
                              </IconTooltip>
                            </Flex>
                          </Flex>
                        ))}
                      </Flex>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            )
          })}
        </TableBody>
      </Table>
    </Box>
  )
}
