<script setup lang="ts">
import { TwButton, TwCallout, TwFormField, TwIcon, TwInput } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import ShakeOnChange from '#components/ShakeOnChange.vue'
import { useDesktopLayout } from '#core'

import FieldNote from '../FieldNote.vue'

defineProps<{
    message: string
    attempts: number
    pinLocked: boolean
    canUsePin: boolean
    busy: boolean
    canCheckCopy: boolean
    signingIn: boolean
}>()
defineEmits<{ submit: []; usePin: []; reset: []; checkCopy: [] }>()

const password = defineModel<string>({ required: true })
const { t } = useI18n()
const desktop = useDesktopLayout()
</script>

<template>
    <div v-if="desktop" class="flex flex-col gap-2">
        <TwCallout v-if="pinLocked" tone="warning" role="alert" icon="icon-[lucide--triangle-alert]">
            {{ t('Too many wrong PINs. Unlock with the master password once.') }}
        </TwCallout>
        <ShakeOnChange :trigger="attempts">
            <TwFormField :error="message !== ''">
                <TwInput
                    v-model="password"
                    type="password"
                    size="lg"
                    :aria-label="t('Master password')"
                    :placeholder="t('Master password')"
                    @keydown.enter="$emit('submit')">
                    <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                    <template #trailing>
                        <TwButton tone="accent" size="lg" class="touch-row -mr-3.25 h-field-lg! rounded-l-none" :loading="busy" @click="$emit('submit')">
                            {{ t('Unlock') }}
                        </TwButton>
                    </template>
                </TwInput>
            </TwFormField>
        </ShakeOnChange>
        <FieldNote v-if="message">{{ message }}</FieldNote>
        <div v-if="canCheckCopy" class="flex flex-wrap items-center justify-center gap-1.5 text-13 text-fg-3">
            {{ t('Changed it on another device?') }}
            <TwButton variant="link" tone="accent" :loading="signingIn" @click="$emit('checkCopy')">
                {{ t('Sign in with Google') }}
            </TwButton>
        </div>
        <div class="flex items-center justify-center gap-1.5 pt-1.5 text-13 text-fg-3">
            {{ t('Forgot it?') }}
            <TwButton variant="link" tone="danger" @click="$emit('reset')">
                {{ t('Reset vault') }}
            </TwButton>
        </div>
    </div>
    <div v-else class="flex min-h-0 flex-1 flex-col justify-center gap-3 px-5 pb-10">
        <span class="self-center font-title text-20 text-fg-1">{{ t('Master password') }}</span>
        <TwCallout v-if="pinLocked" tone="warning" role="alert" icon="icon-[lucide--triangle-alert]">
            {{ t('Too many wrong PINs. Use the master password once.') }}
        </TwCallout>
        <ShakeOnChange :trigger="attempts">
            <TwFormField :error="message !== ''">
                <TwInput
                    v-model="password"
                    type="password"
                    size="lg"
                    :aria-label="t('Master password')"
                    :placeholder="t('Master password')"
                    @keydown.enter="$emit('submit')">
                    <template #leading><TwIcon name="icon-[lucide--key-round]" /></template>
                </TwInput>
            </TwFormField>
        </ShakeOnChange>
        <span v-if="message" class="text-12.5 text-danger-ink leading-snug">{{ message }}</span>
        <div v-if="canCheckCopy" class="flex flex-wrap items-center justify-center gap-1.5 text-13 text-fg-3">
            {{ t('Changed it on another device?') }}
            <TwButton variant="link" tone="accent" :loading="signingIn" @click="$emit('checkCopy')">
                {{ t('Sign in with Google') }}
            </TwButton>
        </div>
        <TwButton block tone="accent" size="lg" class="main-button" :loading="busy" @click="$emit('submit')">{{ t('Unlock') }}</TwButton>
        <TwButton v-if="canUsePin" variant="ghost" tone="accent" size="lg" @click="$emit('usePin')">
            {{ t('Use PIN') }}
        </TwButton>
        <div class="flex items-center justify-center gap-1.5 text-13 text-fg-3">
            {{ t('Forgot it?') }}
            <TwButton variant="link" tone="danger" @click="$emit('reset')">
                {{ t('Reset vault') }}
            </TwButton>
        </div>
    </div>
</template>
