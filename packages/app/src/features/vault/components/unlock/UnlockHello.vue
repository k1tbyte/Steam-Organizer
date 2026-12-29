<script setup lang="ts">
import { TwButton } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import { useHelloLabel } from '../../composables/useHelloLabel'

defineProps<{ waiting: boolean }>()
defineEmits<{ start: []; usePassword: [] }>()
const { t } = useI18n()
const hello = useHelloLabel()
const desktop = useDesktopLayout()
</script>

<template>
    <div
        class="flex flex-col"
        :class="desktop ? 'gap-2.5' : 'min-h-0 flex-1 justify-center gap-3 px-5 pb-10'">
        <TwButton
            v-if="!waiting"
            icon="icon-[lucide--fingerprint]"
            block
            tone="accent"
            size="lg" touch
            class="main-button"
            @click="$emit('start')">
            {{ t('Unlock with {hello}', { hello }) }}
        </TwButton>
        <TwButton v-else block variant="soft" tone="accent" size="lg" touch class="main-button" loading>
            {{ t('Waiting for {hello}…', { hello }) }}
        </TwButton>
        <span class="text-center text-12.5 text-fg-3">{{ t('Uses a passkey on this device') }}</span>
        <!-- Phones have no method tabs: without a PIN this is the way to the password. -->
        <TwButton v-if="!desktop" variant="ghost" tone="accent" size="lg" @click="$emit('usePassword')">
            {{ t('Use master password') }}
        </TwButton>
    </div>
</template>
