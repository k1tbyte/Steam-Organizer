<script setup lang="ts">
import { TwButton, TwFormField, TwIcon, TwInput, TwModal, TwPinInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'

import { useSetPin } from './useSetPin'

const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()
const view = useSetPin(open)
</script>

<template>
    <TwModal v-model:open="open" :title="view.title.value" class="max-w-120!">
        <form id="set-pin" class="flex flex-col gap-4" @submit.prevent="view.submit">
            <p class="text-13 leading-snug text-fg-3">
                {{ t('6 digits to unlock on this device. The master password still works everywhere.') }}
            </p>
            <TwFormField :label="t('Master password')" :error="view.passwordError.value">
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
            <TwFormField :label="t('PIN')">
                <TwPinInput v-model="view.pin.value" masked :length="view.PIN_LENGTH" />
            </TwFormField>
            <TwFormField :label="t('Repeat PIN')" :error="view.repeatError.value">
                <TwPinInput v-model="view.repeat.value" masked :length="view.PIN_LENGTH" />
            </TwFormField>
        </form>
        <template #actions>
            <TwButton variant="outline" :label="t('Cancel')" @click="open = false" />
            <TwButton
                type="submit"
                form="set-pin"
                tone="accent"
                :disabled="!view.complete.value"
                :loading="view.saving.value"
                :label="view.title.value" />
        </template>
    </TwModal>
</template>
