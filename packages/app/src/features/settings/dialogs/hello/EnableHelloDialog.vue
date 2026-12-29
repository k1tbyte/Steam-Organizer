<script setup lang="ts">
import { TwButton, TwFormField, TwIcon, TwInput, TwModal } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'

import { useEnableHello } from './useEnableHello'

const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()
const view = useEnableHello(open)
</script>

<template>
    <TwModal
        v-model:open="open"
        :title="t('Turn on {hello}', { hello: view.label.value })"
        class="max-w-120!">
        <form id="enable-hello" class="flex flex-col gap-4" @submit.prevent="view.submit">
            <p class="text-13 leading-snug text-fg-3">
                {{ t('Confirm your master password, then {hello} asks once to make a passkey on this device. The master password still works everywhere.', { hello: view.label.value }) }}
            </p>
            <TwFormField :label="t('Master password')" :error="view.error.value">
                <ShakeOnChange :trigger="view.failedAttempts.value">
                    <TwInput
                        v-model="view.password.value"
                        type="password"
                        reveal
                        autocomplete="current-password"
                        :placeholder="t('Master password')">
                        <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                    </TwInput>
                </ShakeOnChange>
            </TwFormField>
        </form>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="open = false" />
            <TwButton
                type="submit"
                form="enable-hello"
                tone="accent"
                :disabled="view.password.value === ''"
                :loading="view.saving.value"
                :label="t('Turn on')" />
        </template>
    </TwModal>
</template>
