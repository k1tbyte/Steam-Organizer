<script setup lang="ts">
import { TwButton, TwCallout, TwIconTile, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import PasswordFields from '#components/PasswordFields.vue'
import { useHelloLabel } from '#features/vault'

import { useChangePassword } from './useChangePassword'

const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()
const hello = useHelloLabel()
const view = useChangePassword(open)
</script>

<template>
    <TwModal v-model:open="open" :title="t('Change master password')" class="max-w-120!">
        <form
            v-if="!view.done.value"
            id="change-master-password"
            class="flex flex-col gap-4"
            @submit.prevent="view.submit">
            <PasswordFields
                :fields="view.fields"
                :next-label="t('New password')"
                :repeat-label="t('Repeat new password')" />
            <TwCallout
                v-if="view.synced.value"
                icon="icon-[lucide--info]"
                :description="t('Accounts aren\'t re-encrypted, so this takes a moment. PIN and {hello} keep working. Other devices ask for the new password on their next unlock.', { hello })" />
            <TwCallout
                v-else
                icon="icon-[lucide--info]"
                :description="t('Accounts aren\'t re-encrypted, so this takes a moment. PIN and {hello} keep working.', { hello })" />
        </form>
        <div v-else class="flex flex-col items-center gap-2.5 px-3 pt-4 text-center">
            <TwIconTile icon="icon-[lucide--circle-check]" size="lg" tone="success" />
            <span class="font-semibold text-16 text-fg-1">{{ t('Master password changed') }}</span>
            <span v-if="view.synced.value" class="text-13 leading-snug text-fg-3">
                {{ t('Synced to Google Drive. Other devices will ask for the new password next time.') }}
            </span>
        </div>
        <template #actions>
            <TwButton v-if="view.done.value" tone="accent" :label="t('Done')" @click="open = false" />
            <template v-else>
                <TwButton
                    variant="outline"
                    :label="t('Cancel')"
                    @click="open = false" />
                <TwButton
                    type="submit"
                    form="change-master-password"
                    tone="accent"
                    :disabled="!view.fields.complete.value"
                    :loading="view.saving.value"
                    :label="t('Change password')" />
            </template>
        </template>
    </TwModal>
</template>
