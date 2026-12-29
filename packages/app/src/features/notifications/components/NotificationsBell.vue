<script setup lang="ts">
import { TwButton, TwDot, TwEmpty, TwIcon, TwIconTile, TwPopover, tip } from '@tweak/ui'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CountBadge from '#components/CountBadge.vue'
import { useDesktopLayout } from '#core'

import { type NameOf, useNotifications } from '../composables/useNotifications'

const props = defineProps<{
    /** Account names come from the page that owns them: the log holds ids only. */
    nameOf: NameOf
}>()

const { t } = useI18n()
const desktop = useDesktopLayout()
const { items, unread, badge, markAllRead, open: openItem } = useNotifications(() => props.nameOf)
const open = ref(false)

function choose(id: string) {
    open.value = false
    openItem(id)
}
</script>

<template>
    <TwPopover
        v-model:open="open"
        sheet
        flush
        align="end"
        :aria-label="t('Notifications')"
        class="w-90! max-h-[min(34rem,80dvh)]">
        <TwButton
            v-bind="tip(t('Notifications'), { disabled: open })"
            square
            variant="ghost"
            :size="desktop ? 'md' : 'lg'"
            :round="!desktop"
            :class="open && 'bg-selected!'"
            :aria-label="
                unread > 0
                    ? t('Notifications, {count} unread', { count: unread })
                    : t('Notifications')
            ">
            <span class="relative flex">
                <TwIcon name="icon-[lucide--bell]" />
                <CountBadge v-if="unread > 0" :count="badge" tone="danger" class="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
            </span>
        </TwButton>

        <template #content>
            <div class="flex items-center gap-2 pt-3.5 pr-3.5 pb-2 pl-4">
                <span class="flex-1 font-semibold text-14 text-fg-1">
                    {{ t('Notifications') }}
                </span>
                <TwButton
                    size="sm"
                    variant="ghost"
                    :disabled="unread === 0"
                    @click="markAllRead">
                    {{ t('Mark all read') }}
                </TwButton>
            </div>
            <ul v-if="items.length > 0" class="flex flex-col px-1.5 pb-1.5">
                <li v-for="item in items" :key="item.id">
                    <button
                        type="button"
                        class="touch-row flex w-full items-start gap-3 rounded p-2.5 text-left transition-colors duration-fast hover:bg-hover"
                        @click="choose(item.id)">
                        <TwIconTile :icon="item.icon" :tone="item.tone" size="sm" />
                        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span class="font-medium text-13.5 text-fg-1">{{ item.title }}</span>
                            <span class="text-12.5 text-fg-3">{{ item.body }}</span>
                        </span>
                        <span class="flex shrink-0 items-center gap-1.5 text-12 text-fg-3">
                            {{ item.time }}
                            <TwDot tone="accent" :class="!item.unread && 'invisible'" />
                        </span>
                    </button>
                </li>
            </ul>
            <TwEmpty v-else :title="t('You are all caught up')" />
        </template>
    </TwPopover>
</template>
