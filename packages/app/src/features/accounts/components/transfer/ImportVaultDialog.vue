<script setup lang="ts">
import { TwButton, TwCallout, TwConfirm, TwFormField, TwIcon, TwInput, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'

import type { VaultImport } from '../../composables/transfer/useImportVault'

defineProps<{ importing: VaultImport }>()
const { t } = useI18n()
</script>

<!-- One import, three asks: replace this vault (a warning), the file's own password, a preview of what joins. -->
<template>
    <TwConfirm
        v-model:open="importing.replaceOpen"
        :title="importing.replaceTitle"
        :description="t('Every account here is replaced by the file\'s, and those it lacks are deleted. Other devices follow at their next sync.')"
        :confirm-label="t('Replace')"
        tone="danger"
        :error="importing.error"
        :pending="importing.pending"
        @confirm="importing.confirm" />
    <TwModal
        v-model:open="importing.passwordOpen"
        :title="importing.passwordTitle"
        :description="importing.passwordHint"
        class="max-w-104!">
        <form id="import-password" @submit.prevent="importing.submitPassword">
            <TwFormField :label="t('File password')" :error="importing.passwordError">
                <ShakeOnChange :trigger="importing.failedAttempts">
                    <TwInput v-model="importing.password" type="password" reveal autocomplete="off">
                        <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                    </TwInput>
                </ShakeOnChange>
            </TwFormField>
        </form>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="importing.passwordOpen = false" />
            <TwButton
                type="submit"
                form="import-password"
                tone="accent"
                :disabled="!importing.canOpen"
                :loading="importing.pending"
                :label="t('Open')" />
        </template>
    </TwModal>
    <TwConfirm
        v-model:open="importing.previewOpen"
        :title="importing.previewTitle"
        :description="importing.previewHint"
        :confirm-label="t('Import')"
        :error="importing.error"
        :pending="importing.pending"
        @confirm="importing.confirm">
        <TwCallout
            v-if="importing.lockedNote"
            tone="warning"
            role="alert"
            icon="icon-[lucide--triangle-alert]"
            :description="importing.lockedNote" />
    </TwConfirm>
</template>
