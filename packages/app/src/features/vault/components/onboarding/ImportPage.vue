<script setup lang="ts">
import { TwButton, TwCard, TwFormField, TwIcon, TwIconTile, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'

import { useImportFile } from '../../composables/onboarding/useImportFile'
import { useOnboardingFrame } from '../../composables/onboarding/useOnboardingFrame'
import FieldNote from '../FieldNote.vue'
import OnboardingStep from './OnboardingStep.vue'

const { t } = useI18n()
const { fieldSize } = useOnboardingFrame()
const { picked, fileProblem, password, problem, failedAttempts, importing, canImport, pick, submit } =
    useImportFile()
</script>

<template>
    <OnboardingStep
        :title="t('Import encrypted file')"
        :description="t('The file is decrypted on this device with the password it was exported with.')"
        back="/welcome">
        <div class="flex flex-col gap-2">
            <TwCard>
                <div v-if="picked" class="flex items-center gap-3">
                    <TwIconTile icon="icon-[lucide--file-lock-2]" tone="accent" />
                    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span class="truncate font-semibold text-14.5 text-fg-1">{{ picked.name }}</span>
                        <span class="font-mono text-12.5 text-fg-3">{{ picked.size }}</span>
                    </div>
                    <TwButton variant="soft" size="sm" @click="pick">{{ t('Change') }}</TwButton>
                </div>
                <div v-else class="flex flex-col items-center gap-3 py-2 text-center">
                    <span class="text-13.5 text-fg-2">
                        {{ t('Pick a .sovault file exported from Steam Organizer.') }}
                    </span>
                    <TwButton icon="icon-[lucide--file-up]" variant="soft" size="lg" class="main-button" @click="pick">
                        {{ t('Choose file') }}
                    </TwButton>
                </div>
            </TwCard>
            <FieldNote v-if="fileProblem">{{ fileProblem }}</FieldNote>
        </div>

        <div v-if="canImport" class="flex flex-col gap-2">
            <TwFormField :label="t('File password')" :error="problem !== null">
                <ShakeOnChange :trigger="failedAttempts">
                    <TwInput
                        v-model="password"
                        type="password"
                        :size="fieldSize"
                        :placeholder="t('Password used when the file was exported')"
                        @submit="submit">
                        <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                    </TwInput>
                </ShakeOnChange>
            </TwFormField>
            <FieldNote v-if="problem">{{ problem }}</FieldNote>
        </div>

        <template v-if="canImport" #cta>
            <TwButton block tone="accent" size="lg" class="main-button" :loading="importing" @click="submit">
                {{ t('Import vault') }}
            </TwButton>
        </template>
    </OnboardingStep>
</template>
