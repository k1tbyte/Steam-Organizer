<script setup lang="ts">
import { TwBadge, TwButton, TwIconTile, TwListRow, TwProgress, tip } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import type { BackupRow } from '../model'

defineProps<{ row: BackupRow }>()
const emit = defineEmits<{
    restore: []
    askDelete: []
    cancelDelete: []
    remove: []
}>()

const { t } = useI18n()
</script>

<!-- 85px is the mockup's content-box min-height 64 plus its padding and hairline. -->
<template>
    <TwListRow
        flush
        :title="row.title"
        class="min-h-21.25 justify-center"
        :class="row.confirmingDelete && 'bg-danger-soft'">
        <template #leading>
            <TwIconTile :icon="row.icon" size="sm" />
        </template>
        <template #badge>
            <TwBadge v-if="row.latest" tone="accent" :label="t('Latest')" />
        </template>
        <template #description>
            <span class="text-12.5 text-fg-3 tabular-nums">{{ row.meta }}</span>
        </template>
        <template #actions>
            <span
                v-if="row.saving"
                class="flex items-center gap-2.5 pr-2 text-12.5 text-accent-ink">
                {{ t('Saving to Drive') }}
                <span class="w-18">
                    <TwProgress :aria-label="t('Saving to Drive')" />
                </span>
            </span>
            <div v-else-if="row.confirmingDelete" class="flex items-center gap-1.5">
                <span class="mr-1.5 font-medium text-13 text-fg-1">
                    {{ t('Delete this backup?') }}
                </span>
                <TwButton
                    variant="ghost"
                    size="sm"
                    :label="t('Cancel')"
                    @click="emit('cancelDelete')" />
                <TwButton
                    tone="danger"
                    size="sm"
                    :label="t('Delete')"
                    @click="emit('remove')" />
            </div>
            <div v-else class="flex items-center gap-0.5">
                <TwButton v-bind="tip(t('Restore this backup'))" icon="icon-[lucide--rotate-ccw]" variant="ghost" size="sm" @click="emit('restore')">
                    {{ t('Restore') }}
                </TwButton>
                <TwButton
                    v-bind="tip(t('Delete'), { label: true })"
                    icon="icon-[lucide--trash-2]"
                    square
                    variant="ghost"
                    tone="danger"
                    size="sm"
                    class="text-fg-3! hover:text-danger-ink!"
                    @click="emit('askDelete')" />
            </div>
        </template>
    </TwListRow>
</template>
