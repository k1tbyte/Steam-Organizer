<script setup lang="ts">
import { TwButton, TwMenu, tip } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import PageTopbar from '#components/PageTopbar.vue'
import { useDesktopLayout } from '#core'
import { SyncStatus } from '#features/backups'

import { type ProfileIntent, useProfileMenu } from '../composables/useProfileMenu'

const props = defineProps<{
    nickname: string
    hasLock: boolean
    refreshable: boolean
    refreshing: boolean
}>()
const emit = defineEmits<{ refresh: []; lock: []; intent: [kind: ProfileIntent] }>()

const { t } = useI18n()
const desktop = useDesktopLayout()
const menu = useProfileMenu({
    hasLock: () => props.hasLock,
    lock: () => emit('lock'),
    intent: (kind) => emit('intent', kind),
})
</script>

<template>
    <PageTopbar :title="desktop ? nickname : ''">
        <template #back>
            <TwButton
                icon="icon-[lucide--chevron-left]"
                :as="RouterLink"
                to="/"
                :square="!desktop"
                :round="!desktop"
                :variant="desktop ? 'ghost' : 'soft'"
                :size="desktop ? 'sm' : 'lg'"
                :aria-label="t('Back to accounts')">
                <template v-if="desktop">{{ t('Accounts') }}</template>
            </TwButton>
            <span v-if="desktop" class="text-15 text-fg-4">/</span>
        </template>
        <template v-if="desktop" #status><SyncStatus /></template>
        <template #actions>
            <TwButton v-if="refreshable && desktop" v-bind="tip(t('Refresh from Steam'))" icon="icon-[lucide--refresh-cw]" variant="soft" :loading="refreshing" @click="emit('refresh')">
                {{ t('Refresh') }}
            </TwButton>
            <TwButton
                v-else-if="refreshable"
                icon="icon-[lucide--refresh-cw]"
                square
                round
                variant="ghost"
                size="lg"
                :aria-label="t('Refresh from Steam')"
                :loading="refreshing"
                @click="emit('refresh')" />
            <TwMenu :items="menu.items.value" align="end">
                <TwButton v-bind="tip(t('More'), { label: true })" icon="icon-[lucide--ellipsis]" square :round="!desktop" variant="ghost" :size="desktop ? 'md' : 'lg'" />
            </TwMenu>
        </template>
    </PageTopbar>
</template>
