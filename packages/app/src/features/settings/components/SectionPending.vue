<script setup lang="ts">
import { TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<!-- Body of a section whose feature has not landed; its folder under sections/ replaces it. -->
<template>
    <TwEmpty icon="icon-[lucide--hammer]" :title="t('Nothing here yet')" :description="t('This section arrives with its feature.')" />
</template>
