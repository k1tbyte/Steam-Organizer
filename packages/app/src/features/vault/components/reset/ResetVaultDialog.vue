<script setup lang="ts">
import { TwButton, TwCallout, TwCheckbox, TwHoldButton, TwIcon, TwInput, TwModal } from '@tweak/ui'
import { toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import SegmentedMeter from '#components/SegmentedMeter.vue'

import { useHelloLabel } from '../../composables/useHelloLabel'
import { useResetVault } from '../../composables/useResetVault'

const props = defineProps<{ vault?: { id: string; name: string } }>()
const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()
const hello = useHelloLabel()
const view = useResetVault(open, toRef(props, 'vault'))
</script>

<template>
    <TwModal
        v-model:open="open"
        :persistent="view.resetting.value"
        :title="t('Reset vault')"
        class="max-w-120!">
        <div class="-mt-1 mb-4.5 flex items-center gap-3">
            <SegmentedMeter
                class="flex-1"
                tone="danger"
                :max="view.steps"
                :value="view.step.value"
                :aria-label="t('Reset progress')" />
            <span class="font-medium font-mono text-12 text-fg-3">
                {{ t('{step} / {total}', { step: view.step.value, total: view.steps }) }}
            </span>
        </div>

        <div v-if="view.step.value === 1" class="flex flex-col gap-3.5">
            <div class="flex flex-col gap-1">
                <span class="font-semibold text-15 text-fg-1">{{ t('This deletes the vault for good') }}</span>
                <span class="text-13 leading-snug text-fg-3">
                    {{ t('Use it only when the master password is lost. Nothing below can be restored afterwards.') }}
                </span>
            </div>
            <ul class="flex flex-col gap-0.5 rounded bg-neutral-soft p-1.5">
                <li class="flex items-start gap-2.5 p-2">
                    <TwIcon name="icon-[lucide--users]" class="mt-px text-16 text-fg-3" />
                    <span class="text-13.5 leading-snug text-fg-1">{{ view.accountsLabel.value }}</span>
                </li>
                <li v-if="view.authenticatorsLabel.value" class="flex items-start gap-2.5 p-2">
                    <TwIcon name="icon-[lucide--shield-alert]" class="mt-px text-16 text-danger-ink" />
                    <span class="flex flex-col gap-0.5">
                        <span class="text-13.5 leading-snug text-fg-1">{{ view.authenticatorsLabel.value }}</span>
                        <span class="text-12.5 leading-snug text-fg-3">
                            {{ t('Without their revocation codes or maFiles you can lose access to those Steam accounts.') }}
                        </span>
                    </span>
                </li>
                <li v-if="view.hasCopy.value" class="flex items-start gap-2.5 p-2">
                    <TwIcon name="icon-[simple-icons--googledrive]" class="mt-px text-16 text-fg-3" />
                    <span class="flex flex-col gap-0.5">
                        <span class="text-13.5 leading-snug text-fg-1">{{ t('Its synced copy in Google Drive') }}</span>
                        <span class="text-12.5 leading-snug text-fg-3">
                            {{ t('Other devices keep the vault, on their own.') }}
                        </span>
                    </span>
                </li>
                <li class="flex items-start gap-2.5 p-2">
                    <TwIcon name="icon-[lucide--fingerprint]" class="mt-px text-16 text-fg-3" />
                    <span class="text-13.5 leading-snug text-fg-1">
                        {{ t('PIN and {hello} unlock on this device', { hello }) }}
                    </span>
                </li>
            </ul>
            <TwCheckbox
                v-if="view.hasBackups.value"
                v-model="view.alsoDeleteBackups.value"
                :label="t('Also delete {count} backup from Google Drive | Also delete {count} backups from Google Drive', view.backupCount.value)"
                :description="t('They\'re sealed with the same lost password')" />
            <span v-else-if="view.backupsUnknown.value" class="text-12.5 leading-snug text-fg-3">
                {{ t("Couldn't check Google Drive for its backups. Any there stay.") }}
            </span>
        </div>

        <div v-else-if="view.step.value === 2" class="flex flex-col gap-3.5">
            <div class="flex flex-col gap-1">
                <span class="font-semibold text-15 text-fg-1">{{ t('Type the vault name') }}</span>
                <span class="flex flex-wrap items-center gap-1.5 text-13 text-fg-3">
                    {{ t('To continue, type') }}
                    <span class="rounded bg-neutral-soft px-1.75 py-px font-medium font-mono text-12.5 text-fg-1">
                        {{ view.vaultName.value }}
                    </span>
                </span>
            </div>
            <TwInput
                v-model="view.typedName.value"
                spellcheck="false"
                :aria-label="t('Vault name')"
                :placeholder="t('Vault name')"
                :valid="view.nameMatches.value"
                @keydown.enter.prevent="view.next">
                <template #leading><TwIcon name="icon-[lucide--vault]" /></template>
            </TwInput>
        </div>

        <div v-else class="flex flex-col gap-3.5">
            <div class="flex flex-col gap-1">
                <span class="font-semibold text-15 text-fg-1">{{ t('Last step') }}</span>
                <span class="text-13 leading-snug text-fg-3">{{ view.lastStepSummary.value }}</span>
            </div>
            <TwHoldButton
                block
                icon="icon-[lucide--trash-2]"
                :label="view.resetting.value ? t('Resetting…') : t('Hold to reset vault')"
                :disabled="view.resetting.value"
                @confirm="view.reset" />
            <TwCallout
                v-if="view.problem.value"
                tone="danger"
                role="alert"
                icon="icon-[lucide--circle-alert]"
                :title="view.problem.value.title"
                :description="view.problem.value.description" />
            <span v-else class="text-center text-12 text-fg-3">{{ t('Release to cancel') }}</span>
        </div>

        <template #actions>
            <TwButton
                v-if="view.hasBack.value"
                icon="icon-[lucide--chevron-left]"
                variant="ghost"
                class="mr-auto"
                :disabled="view.resetting.value"
                :label="t('Back')"
                @click="view.back" />
            <TwButton
                variant="outline"
                :disabled="view.resetting.value"
                :label="t('Cancel')"
                @click="open = false" />
            <TwButton
                v-if="!view.isLastStep.value"
                tone="danger"
                :disabled="!view.canContinue.value"
                :label="t('Continue')"
                @click="view.next" />
        </template>
    </TwModal>
</template>
