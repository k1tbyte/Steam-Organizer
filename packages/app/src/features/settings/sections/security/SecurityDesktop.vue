<script setup lang="ts">
import { TwButton, TwCallout, TwEyebrow, TwFormRow, TwIconTile, TwSelect, TwSwitch } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { useSecuritySection } from './useSecuritySection'

const emit = defineEmits<{ changePassword: []; setPin: []; enableHello: [] }>()

const { t } = useI18n()
const view = useSecuritySection(emit)
</script>

<template>
    <div>
        <TwEyebrow class="pt-1.5 pb-2">{{ t('Auto-lock') }}</TwEyebrow>
        <div class="divide-y border-t">
            <TwFormRow
                :label="t('Lock after')"
                :description="t('Time without activity in the app, popup or autofill')">
                <div class="w-full sm:w-52.5">
                    <TwSelect
                        size="sm"
                        icon="icon-[lucide--timer]"
                        :items="view.lockItems.value"
                        :model-value="view.lockAfter.value"
                        @update:model-value="view.setLockAfter" />
                </div>
            </TwFormRow>
            <div v-if="view.neverWarning.value" class="py-u-3">
                <TwCallout
                    tone="warning"
                    role="alert"
                    icon="icon-[lucide--triangle-alert]"
                    :description="view.neverWarning.value" />
            </div>
            <TwFormRow
                :label="view.rows.value.restart.label"
                :description="view.rows.value.restart.description">
                <TwSwitch
                    :model-value="view.rows.value.restart.on"
                    @update:model-value="view.rows.value.restart.set" />
            </TwFormRow>
        </div>

        <TwEyebrow class="pt-5.5 pb-2">{{ t('Unlock with') }}</TwEyebrow>
        <div class="divide-y border-t">
            <TwFormRow
                :label="t('Master password')"
                :description="t('Works on every device. Can\'t be recovered.')">
                <template #leading>
                    <TwIconTile icon="icon-[lucide--key-round]" size="sm" />
                </template>
                <TwButton
                    size="sm"
                    variant="soft"
                    :label="t('Change…')"
                    @click="$emit('changePassword')" />
            </TwFormRow>
            <TwFormRow :label="view.rows.value.pin.label" :description="view.rows.value.pin.description">
                <template #leading>
                    <TwIconTile icon="icon-[lucide--grid-3x3]" size="sm" />
                </template>
                <div v-if="view.rows.value.pin.on" class="flex gap-1.5">
                    <TwButton
                        size="sm"
                        variant="soft"
                        :label="t('Change')"
                        @click="$emit('setPin')" />
                    <TwButton
                        size="sm"
                        variant="ghost"
                        class="text-fg-3! hover:bg-danger-soft! hover:text-danger-ink!"
                        :label="t('Remove')"
                        @click="view.rows.value.pin.set(false)" />
                </div>
                <TwButton
                    v-else
                    size="sm"
                    tone="accent"
                    :label="t('Set PIN')"
                    @click="$emit('setPin')" />
            </TwFormRow>
            <TwFormRow
                :label="view.rows.value.hello.label"
                :description="view.rows.value.hello.description">
                <template #leading>
                    <TwIconTile icon="icon-[lucide--fingerprint]" size="sm" />
                </template>
                <TwSwitch
                    :model-value="view.rows.value.hello.on"
                    :disabled="view.rows.value.hello.disabled"
                    @update:model-value="view.rows.value.hello.set" />
            </TwFormRow>
        </div>
    </div>
</template>
