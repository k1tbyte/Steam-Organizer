<script setup lang="ts">
import { TwButton, TwCallout, TwCheckbox, TwFormField, TwIcon, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import SegmentedMeter from '#components/SegmentedMeter.vue'
import { useMasterPassword } from '../../composables/onboarding/useMasterPassword'
import { useOnboardingFrame } from '../../composables/onboarding/useOnboardingFrame'
import { useHelloLabel } from '../../composables/useHelloLabel'
import FieldNote from '../FieldNote.vue'
import OnboardingStep from './OnboardingStep.vue'

const { t } = useI18n()
const hello = useHelloLabel()
const { fieldSize } = useOnboardingFrame()
const {
    password,
    repeat,
    acknowledged,
    strength,
    matches,
    mismatches,
    canCreate,
    create,
} = useMasterPassword()
</script>

<template>
    <OnboardingStep
        :title="t('Set a master password')"
        :description="t('It encrypts everything in the vault. Later you can also unlock this device with a PIN or {hello}.', { hello })"
        back="/welcome/vault">
        <div class="flex flex-col gap-2">
            <TwFormField :label="t('Master password')">
                <TwInput
                    v-model="password"
                    type="password"
                    reveal
                    :size="fieldSize"
                    :placeholder="t('At least 8 characters')">
                    <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                </TwInput>
            </TwFormField>
            <SegmentedMeter
                :value="strength.level"
                :tone="strength.tone"
                :label="strength.label" />
        </div>

        <div class="flex flex-col gap-2">
            <TwFormField :label="t('Repeat password')" :error="mismatches">
                <TwInput
                    v-model="repeat"
                    type="password"
                    reveal
                    :size="fieldSize"
                    :placeholder="t('Same password again')">
                    <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                </TwInput>
            </TwFormField>
            <FieldNote v-if="mismatches">{{ t("Passwords don't match") }}</FieldNote>
            <FieldNote v-else-if="matches" tone="success">{{ t('Passwords match') }}</FieldNote>
        </div>

        <TwCallout tone="warning" icon="icon-[lucide--triangle-alert]">
            <p class="text-13.5 leading-normal">
                {{ t('There is no way to recover this password. Without it, nobody can open the vault, not even from a backup.') }}
            </p>
            <TwCheckbox
                v-model="acknowledged"
                class="mt-2.5"
                :label="t('I understand and saved it somewhere safe')" />
        </TwCallout>

        <template #cta>
            <TwButton block tone="accent" size="lg" class="main-button" :disabled="!canCreate" @click="create">
                {{ t('Create vault') }}
            </TwButton>
        </template>
    </OnboardingStep>
</template>
