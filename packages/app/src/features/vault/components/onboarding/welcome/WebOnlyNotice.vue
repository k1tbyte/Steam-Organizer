<script setup lang="ts">
import { TwButton, TwIcon } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

defineEmits<{ getExtension: [] }>()
const { t } = useI18n()
</script>

<template>
    <div
        class="tw-pop fixed bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded py-2 pr-2 pl-3.5 whitespace-nowrap">
        <TwIcon name="icon-[lucide--globe]" class="text-15 text-fg-3" aria-hidden="true" />
        <span class="text-13 text-fg-2">{{ t('Web version: Steam data is read-only.') }}</span>
        <TwButton size="sm" variant="soft" @click="$emit('getExtension')">
            {{ t('Get the extension') }}
        </TwButton>
        <span class="font-medium font-mono text-10.5 text-fg-4">{{ t('WEB ONLY') }}</span>
    </div>
</template>
