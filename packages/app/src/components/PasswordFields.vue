<script setup lang="ts">
import { TwFormField, TwIcon, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import type { PasswordFields } from '#core'
import SegmentedMeter from './SegmentedMeter.vue'
import ShakeOnChange from './ShakeOnChange.vue'

defineProps<{ fields: PasswordFields; nextLabel: string; repeatLabel: string }>()
const { t } = useI18n()
</script>

<template>
    <TwFormField :label="t('Current password')" :error="fields.currentError.value">
        <ShakeOnChange :trigger="fields.failedAttempts.value">
            <TwInput
                v-model="fields.current.value"
                type="password"
                reveal
                autocomplete="current-password"
                :placeholder="t('Master password')">
                <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
            </TwInput>
        </ShakeOnChange>
    </TwFormField>
    <div class="flex flex-col gap-2.5">
        <TwFormField :label="nextLabel">
            <TwInput
                v-model="fields.next.value"
                type="password"
                reveal
                autocomplete="new-password"
                :placeholder="fields.lengthHint.value">
                <template #leading><TwIcon name="icon-[lucide--lock-keyhole]" /></template>
            </TwInput>
        </TwFormField>
        <SegmentedMeter
            :value="fields.strength.value"
            :tone="fields.strengthTone.value"
            :label="fields.strengthLabel.value" />
        <TwFormField :error="fields.repeatError.value">
            <TwInput
                v-model="fields.repeat.value"
                type="password"
                reveal
                autocomplete="new-password"
                :aria-label="repeatLabel"
                :placeholder="repeatLabel"
                :valid="fields.repeatMatches.value">
                <template #leading><TwIcon name="icon-[lucide--repeat-2]" /></template>
            </TwInput>
        </TwFormField>
    </div>
</template>
