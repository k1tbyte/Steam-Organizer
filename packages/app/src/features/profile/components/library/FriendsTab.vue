<script setup lang="ts">
import { TwAsyncView, TwButton, TwEmpty, TwIcon, TwInput, TwMenu } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import type { Account } from '#features/accounts'
import { useFriendsList } from '../../composables/library/useFriendsList'
import { useLibrary } from '../../composables/library/useLibrary'
import type { ProfileData } from '../../model'
import FriendsGrid from './FriendsGrid.vue'

const props = defineProps<{ account: Account; details: ProfileData }>()

const { t } = useI18n()
const desktop = useDesktopLayout()
const { library, statusOf, missing } = useLibrary(
    () => props.account,
    () => props.details,
)
const status = statusOf((found) => found.friends)
const list = reactive(useFriendsList(library, missing))
</script>

<template>
    <div class="flex flex-col gap-u-3">
        <div v-if="status === 'ready'" class="flex flex-wrap items-center gap-2">
            <div class="max-lg:w-full lg:w-70">
                <TwInput v-model="list.query" :size="desktop ? 'sm' : 'md'" :placeholder="t('Search friends')">
                    <template #leading><TwIcon name="icon-[lucide--search]" /></template>
                </TwInput>
            </div>
            <div class="flex min-w-0 flex-1 items-center gap-1.5">
                <TwButton
                    v-for="chip in list.filters"
                    :key="chip.value"
                    round
                    :size="desktop ? 'sm' : 'md'"
                    :variant="chip.on ? 'soft' : 'outline'"
                    :tone="chip.on ? 'accent' : 'neutral'"
                    class="shrink-0"
                    @click="list.filter = chip.value">
                    {{ chip.label }}
                </TwButton>
                <span class="flex-1" />
                <TwMenu v-if="desktop" :items="list.sortItems" align="end" class="w-48">
                    <TwButton icon="icon-[lucide--arrow-down-up]" variant="ghost" size="sm" class="shrink-0 text-fg-2!">
                        {{ list.sortLabel }}
                        <TwIcon name="icon-[lucide--chevron-down]" />
                    </TwButton>
                </TwMenu>
                <TwButton v-else icon="icon-[lucide--arrow-down-up]" variant="ghost" class="shrink-0 text-fg-2!" @click="list.cycleSort">
                    {{ list.sortLabel }}
                </TwButton>
            </div>
        </div>
        <TwAsyncView :status="status">
            <FriendsGrid :list="list" :desktop="desktop" />
            <template #empty>
                <TwEmpty icon="icon-[lucide--users]" :title="list.empty.title" :description="list.empty.description" />
            </template>
        </TwAsyncView>
    </div>
</template>
