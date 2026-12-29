<script setup lang="ts">
import { TwIcon, TwKbd } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
    <TwKbd>
        <TwIcon name="icon-[lucide--corner-down-left]" />
        <span class="sr-only">{{ t('Enter') }}</span>
    </TwKbd>
</template>
