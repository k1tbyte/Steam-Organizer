<script setup lang="ts">
import { TwButton, TwCallout, TwFormField, TwIcon, TwInput, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import SegmentedMeter from '#components/SegmentedMeter.vue'
import ShakeOnChange from '#components/ShakeOnChange.vue'

import { type Account, LevelAvatar } from '#features/accounts'
import type { AccountPasswordDialogState } from '../../composables/lock/useAccountPasswordDialog'

defineProps<{ account: Account; dialog: AccountPasswordDialogState }>()

const { t } = useI18n()
</script>

<template>
    <TwModal v-model:open="dialog.open" :title="t('Change account password')" class="max-w-120!">
        <form id="account-password" class="flex flex-col gap-4" @submit.prevent="dialog.change">
            <div class="flex items-center gap-3 rounded bg-neutral-soft px-3 py-2.5">
                <LevelAvatar size="sm" :name="account.nickname" :hue="account.hue" :avatar="account.avatar" :level="account.level" :anonymous="account.anonymous" />
                <span class="min-w-0 flex-1 truncate font-semibold text-14 text-fg-1">{{ account.nickname }}</span>
                <TwIcon name="icon-[lucide--lock]" class="text-fg-3" />
            </div>
            <TwFormField :label="t('Current password')" :error="dialog.currentError">
                <template v-if="dialog.recovery" #trailing>
                    <TwButton variant="link" tone="accent" :label="dialog.switchLabel" @click="dialog.switchMode" />
                </template>
                <ShakeOnChange :trigger="dialog.failedAttempts">
                    <TwInput
                        v-model="dialog.current"
                        type="password"
                        reveal
                        autocomplete="current-password"
                        :placeholder="dialog.currentPlaceholder">
                        <template #leading>
                            <TwIcon v-if="dialog.usesMaster" name="icon-[lucide--lock-keyhole]" />
                            <TwIcon v-else name="icon-[lucide--key-round]" />
                        </template>
                    </TwInput>
                </ShakeOnChange>
            </TwFormField>
            <div class="flex flex-col gap-2.5">
                <TwFormField :label="t('New password')">
                    <TwInput v-model="dialog.next" type="password" reveal autocomplete="new-password" :placeholder="t('PIN or passphrase')">
                        <template #leading><TwIcon name="icon-[lucide--lock-keyhole]" /></template>
                    </TwInput>
                </TwFormField>
                <SegmentedMeter :value="dialog.strength.level" :tone="dialog.strength.tone" :label="dialog.strength.label" />
                <TwFormField :error="dialog.repeatError">
                    <TwInput
                        v-model="dialog.repeat"
                        type="password"
                        reveal
                        autocomplete="new-password"
                        :aria-label="t('Repeat new password')"
                        :placeholder="t('Repeat new password')"
                        :valid="dialog.repeatMatches">
                        <template #leading><TwIcon name="icon-[lucide--repeat-2]" /></template>
                    </TwInput>
                </TwFormField>
            </div>
            <TwCallout icon="icon-[lucide--info]" :description="dialog.note" />
        </form>
        <template #actions>
            <TwButton
                variant="ghost"
                tone="danger"
                class="mr-auto"
                :disabled="!dialog.canRemove"
                :loading="dialog.saving === 'remove'"
                :label="t('Remove lock')"
                @click="dialog.remove" />
            <TwButton variant="outline" :label="t('Cancel')" @click="dialog.open = false" />
            <TwButton
                type="submit"
                form="account-password"
                tone="accent"
                :disabled="!dialog.canChange"
                :loading="dialog.saving === 'change'"
                :label="t('Change')" />
        </template>
    </TwModal>
</template>
