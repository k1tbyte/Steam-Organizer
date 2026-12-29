<script setup lang="ts">
import { TwButton, TwCallout, TwIconTile, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { useBackupLabels } from '../composables/useBackupLabels'
import type { RestoreBackup } from '../composables/useRestoreBackup'

const props = defineProps<{ restore: RestoreBackup }>()

const { t } = useI18n()
const { accountsOf } = useBackupLabels()
const { open, summary, vault, problem, busy, done } = props.restore
</script>

<template>
    <TwModal
        v-model:open="open"
        :title="t('Restore backup')"
        :persistent="busy"
        class="max-w-120!">
        <template v-if="summary && vault">
            <div v-if="!done" class="flex flex-col gap-4">
                <div class="flex flex-col gap-3 rounded bg-neutral-soft p-3.5">
                    <div class="flex items-center gap-3">
                        <TwIconTile :icon="summary.icon" size="sm" class="bg-panel!" />
                        <div class="flex min-w-0 flex-1 flex-col gap-px">
                            <span class="truncate font-semibold text-14 text-fg-1">{{ summary.title }}</span>
                            <span class="text-12.5 text-fg-3">{{ summary.when }}</span>
                        </div>
                    </div>
                    <dl class="grid grid-cols-2 gap-2 border-stroke-1 border-t border-dashed pt-3">
                        <div class="flex flex-col gap-0.5">
                            <dt class="text-12 text-fg-3">{{ t('Accounts') }}</dt>
                            <dd class="font-mono font-semibold text-15 text-fg-1">{{ summary.accounts }}</dd>
                        </div>
                        <div class="flex flex-col gap-0.5">
                            <dt class="text-12 text-fg-3">{{ t('Size') }}</dt>
                            <dd class="font-mono font-semibold text-15 text-fg-1">{{ summary.size }}</dd>
                        </div>
                    </dl>
                </div>
                <TwCallout tone="warning" icon="icon-[lucide--triangle-alert]">
                    {{ t('Replaces everything in {name} ({accounts} now). Changes made after this backup are lost.', { name: vault.name, accounts: accountsOf(vault.accounts) }) }}
                </TwCallout>
                <TwCallout
                    v-if="problem"
                    tone="danger"
                    role="alert"
                    icon="icon-[lucide--circle-alert]"
                    :title="problem.title"
                    :description="problem.description" />
                <span class="text-12 text-fg-3">{{ t('The vault keeps your current master password') }}</span>
            </div>
            <div v-else class="flex flex-col items-center gap-2.5 px-3 pt-4 pb-1 text-center">
                <TwIconTile size="lg" tone="success" icon="icon-[lucide--circle-check]" />
                <span class="font-semibold text-16 text-fg-1">
                    {{ t('Restored {count} account | Restored {count} accounts', summary.accounts) }}
                </span>
                <span class="text-13 text-fg-3 leading-normal text-pretty">
                    {{ t('From the backup of {date}. Other devices get it on their next sync.', { date: summary.date }) }}
                </span>
            </div>
        </template>

        <template #actions>
            <template v-if="!done">
                <TwButton
                    variant="outline"
                    :disabled="busy"
                    :label="t('Cancel')"
                    @click="restore.close" />
                <TwButton
                    tone="accent"
                    :variant="busy ? 'soft' : 'solid'"
                    :loading="busy"
                    :label="busy ? t('Restoring…') : t('Restore')"
                    @click="restore.submit" />
            </template>
            <TwButton
                v-else
                tone="accent"
                :label="t('Done')"
                @click="restore.close" />
        </template>
    </TwModal>
</template>
