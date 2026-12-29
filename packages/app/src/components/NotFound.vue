<script setup lang="ts">
import { TwButton, TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

const { t } = useI18n()
</script>

<template>
    <div class="grid min-h-dvh place-items-center">
        <TwEmpty icon="icon-[lucide--compass]" :title="t('Page not found')" :description="t('The address does not lead anywhere in the app.')">
            <template #actions>
                <TwButton :as="RouterLink" to="/" tone="accent">{{ t('Back to accounts') }}</TwButton>
            </template>
        </TwEmpty>
    </div>
</template>
