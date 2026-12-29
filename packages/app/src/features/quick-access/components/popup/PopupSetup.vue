<script setup lang="ts">
import { TwButton, TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

defineEmits<{ openApp: [] }>()

const { t } = useI18n()
</script>

<template>
    <TwEmpty
        icon="icon-[lucide--vault]"
        class="flex-1"
        :title="t('No vault yet')"
        :description="t('Create one in Steam Organizer to keep your accounts here.')">
        <template #actions>
            <TwButton tone="accent" size="lg" @click="$emit('openApp')">{{ t('Open Steam Organizer') }}</TwButton>
        </template>
    </TwEmpty>
</template>
