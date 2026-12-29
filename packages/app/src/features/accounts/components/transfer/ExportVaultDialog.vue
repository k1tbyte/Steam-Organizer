<script setup lang="ts">
import { TwButton, TwCallout, TwCheckbox, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import PasswordFields from '#components/PasswordFields.vue'
import { useExportVault } from '../../composables/transfer/useExportVault'

// Picked accounts make a partial file of just those; none, the whole vault.
const props = defineProps<{ ids?: readonly string[] }>()
const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()
const view = useExportVault(open, () => props.ids)
</script>

<template>
    <TwModal
        v-model:open="open"
        :title="view.title.value"
        :description="view.description.value"
        class="max-w-120!">
        <form id="export-vault" class="flex flex-col gap-4" @submit.prevent="view.submit">
            <TwCheckbox
                v-model="view.ownPassword.value"
                :label="t('Protect the file with its own password')"
                :description="t('Otherwise it opens with the master password')" />
            <template v-if="view.ownPassword.value">
                <PasswordFields
                    :fields="view.fields"
                    :next-label="t('File password')"
                    :repeat-label="t('Repeat file password')" />
                <TwCallout
                    icon="icon-[lucide--info]"
                    :description="t('Keep this password: without it the file can\'t be opened.')" />
            </template>
        </form>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="open = false" />
            <TwButton
                type="submit"
                form="export-vault"
                tone="accent"
                :disabled="!view.canSubmit.value"
                :loading="view.saving.value"
                :label="t('Export')" />
        </template>
    </TwModal>
</template>
