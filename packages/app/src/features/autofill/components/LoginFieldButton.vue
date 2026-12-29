<script setup lang="ts">
import { TwButton } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import AppLogo from '#components/AppLogo.vue'

defineProps<{ open: boolean }>()
defineEmits<{ toggle: [] }>()

const { t } = useI18n()
</script>

<template>
    <TwButton
        square
        size="sm"
        variant="outline"
        class="pointer-events-auto fixed bg-pop!"
        :aria-label="t('Steam Organizer')"
        :aria-expanded="open"
        @click="$emit('toggle')">
        <AppLogo class="size-4" />
    </TwButton>
</template>
