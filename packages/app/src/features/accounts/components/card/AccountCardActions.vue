<script setup lang="ts">
import { openContextMenuFrom, TwButton, tip } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

defineProps<{ touch: boolean; profilePath: string }>()
const emit = defineEmits<{ delete: [] }>()

const { t } = useI18n()

function openMenu(event: MouseEvent) {
    openContextMenuFrom(event.currentTarget as HTMLElement)
}
</script>

<!-- Desktop shows both actions; a touch card opens the list's context menu, which holds them all. -->
<template>
    <TwButton
        v-if="touch"
        icon="icon-[lucide--ellipsis-vertical]"
        square
        variant="ghost"
        class="-mr-1.5"
        aria-haspopup="menu"
        aria-expanded="false"
        :aria-label="t('More actions')"
        @click="openMenu" />
    <div v-else class="flex shrink-0 gap-0.5">
        <TwButton
            v-bind="tip(t('Open profile'), { label: true })"
            icon="icon-[lucide--external-link]"
            :as="RouterLink"
            :to="profilePath"
            square
            size="sm"
            variant="ghost"
            class="text-fg-3!" />
        <TwButton
            v-bind="tip(t('Delete'), { label: true })"
            icon="icon-[lucide--trash-2]"
            square
            size="sm"
            variant="ghost"
            class="text-fg-3! hover:bg-danger-soft! hover:text-danger-ink!"
            @click="emit('delete')" />
    </div>
</template>
