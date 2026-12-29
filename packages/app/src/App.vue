<script setup lang="ts">
import { TwTipLayer, TwToaster } from '@tweak/ui'
import { defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'

// Dev only: production bundles never carry the panel or the controls it uses.
const MockPanel = import.meta.env.DEV
    ? defineAsyncComponent(() => import('#components/MockPanel.vue'))
    : undefined

const { t } = useI18n()
</script>

<template>
    <div class="tw-stage" aria-hidden="true" />
    <RouterView />
    <MockPanel v-if="MockPanel" />
    <TwToaster :aria-label="t('Notifications')" />
    <TwTipLayer :delay="400" />
</template>
