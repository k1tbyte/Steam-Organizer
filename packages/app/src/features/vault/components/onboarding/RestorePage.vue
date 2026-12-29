<script setup lang="ts">
import { TwAsyncView, TwButton, TwCard, TwCover, TwEmpty, TwEyebrow, TwFormField, TwIcon, TwIconTile, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'
import { DriveProblemView } from '#features/drive'

import { useOnboardingFrame } from '../../composables/onboarding/useOnboardingFrame'
import { useRestore } from '../../composables/onboarding/useRestore'
import FieldNote from '../FieldNote.vue'
import OnboardingStep from './OnboardingStep.vue'

const { t } = useI18n()
const { fieldSize } = useOnboardingFrame()
const {
    account,
    signedIn,
    expired,
    connecting,
    status,
    failure,
    latest,
    heading,
    pickedCopy,
    description,
    others,
    listOpen,
    restoreLabel,
    password,
    problem,
    failedAttempts,
    restoring,
    restore,
    retry,
    signIn,
    switchAccount,
    pick,
} = useRestore()
</script>

<template>
    <OnboardingStep
        :title="t('Restore from Google Drive')"
        :description="description"
        back="/welcome">
        <TwCard v-if="!signedIn">
            <div class="flex flex-col items-center gap-3 py-2 text-center">
                <span class="text-13.5 text-fg-2">
                    {{ t('Sign in to the Google account your backups are on.') }}
                </span>
                <TwButton icon="icon-[simple-icons--google]" variant="soft" size="lg" class="main-button" :loading="connecting" @click="signIn">
                    {{ t('Sign in with Google') }}
                </TwButton>
            </div>
        </TwCard>
        <template v-else>
            <TwCard>
                <div class="flex items-center gap-3">
                    <TwCover round :name="account?.name ?? ''" />
                    <div class="flex min-w-0 flex-1 flex-col">
                        <span class="font-semibold text-14 text-fg-1">{{ account?.name }}</span>
                        <span class="truncate text-12.5 text-fg-3">{{ account?.email }}</span>
                    </div>
                    <TwButton
                        v-if="expired"
                        tone="accent"
                        variant="soft"
                        size="sm"
                        :loading="connecting"
                        @click="signIn">
                        {{ t('Sign in again') }}
                    </TwButton>
                    <TwButton variant="soft" size="sm" @click="switchAccount">{{ t('Switch') }}</TwButton>
                </div>
            </TwCard>

            <TwAsyncView :status="status">
                <TwCard>
                    <div class="flex items-center gap-2">
                        <TwEyebrow as="span" class="flex-1">{{ heading }}</TwEyebrow>
                        <TwButton
                            v-if="others.length > 1"
                            variant="ghost"
                            size="sm"
                            class="text-fg-3!"
                            :aria-expanded="listOpen"
                            @click="listOpen = !listOpen">
                            {{ listOpen ? t('Hide') : t('Other backups ({count})', { count: others.length - 1 }) }}
                        </TwButton>
                    </div>
                    <div v-if="listOpen" class="-mx-2 flex flex-col">
                        <button
                            v-for="row in others"
                            :key="row.id"
                            type="button"
                            class="flex cursor-pointer flex-col gap-0.5 rounded px-2 py-2 text-left transition-colors duration-fast hover:bg-hover"
                            :class="row.picked && 'bg-accent-soft'"
                            :aria-pressed="row.picked"
                            @click="pick(row.id)">
                            <span class="font-semibold text-13.5 text-fg-1">{{ row.date }}</span>
                            <span class="font-mono text-12 text-fg-3">{{ row.meta }}</span>
                        </button>
                    </div>
                    <div v-else-if="latest" class="flex items-center gap-3">
                        <TwIconTile :icon="latest.icon" tone="accent" />
                        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span class="font-semibold text-14.5 text-fg-1">{{ latest.date }}</span>
                            <span class="truncate font-mono text-12.5 text-fg-3">{{ latest.meta }}</span>
                        </div>
                    </div>
                </TwCard>

                <div class="flex flex-col gap-2">
                    <TwFormField
                        :label="pickedCopy ? t('Master password') : t('Backup password')"
                        :error="problem !== null">
                        <ShakeOnChange :trigger="failedAttempts">
                            <TwInput
                                v-model="password"
                                type="password"
                                :size="fieldSize"
                                :placeholder="
                                    pickedCopy
                                        ? t('The vault\'s master password')
                                        : t('Password used when the backup was made')
                                "
                                @submit="restore">
                                <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                            </TwInput>
                        </ShakeOnChange>
                    </TwFormField>
                    <FieldNote v-if="problem">{{ problem }}</FieldNote>
                </div>

                <template #empty>
                    <TwEmpty
                        icon="icon-[lucide--cloud-off]"
                        :title="t('Nothing to restore on this Drive')"
                        :description="t('Make a backup in Steam Organizer first, or create a new vault.')" />
                </template>
                <template v-if="failure" #error><DriveProblemView :problem="failure" @retry="retry" /></template>
            </TwAsyncView>
        </template>

        <template v-if="signedIn && status === 'ready'" #cta>
            <TwButton block tone="accent" size="lg" class="main-button" :loading="restoring" @click="restore">
                {{ restoreLabel }}
            </TwButton>
        </template>
    </OnboardingStep>
</template>
