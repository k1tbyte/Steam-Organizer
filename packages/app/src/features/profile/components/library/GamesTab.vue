<script setup lang="ts">
import { TwAsyncView, TwButton, TwEmpty, TwIcon, TwInput } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import type { Account } from '#features/accounts'
import { useGamesTable } from '../../composables/library/useGamesTable'
import { useLibrary } from '../../composables/library/useLibrary'
import type { ProfileData } from '../../model'
import GamesTable from './GamesTable.vue'

const props = defineProps<{ account: Account; details: ProfileData }>()

const { t } = useI18n()
const desktop = useDesktopLayout()
const { library, statusOf, missing } = useLibrary(
    () => props.account,
    () => props.details,
)
const status = statusOf((found) => found.games)
const table = reactive(
    useGamesTable(
        () => props.details,
        library,
        missing,
    ),
)
</script>

<template>
    <div class="flex flex-col gap-u-3">
        <div v-if="status === 'ready'" class="flex flex-wrap items-center gap-2">
            <div class="max-lg:w-full lg:w-70">
                <TwInput v-model="table.query" :size="desktop ? 'sm' : 'md'" :placeholder="t('Search games')">
                    <template #leading><TwIcon name="icon-[lucide--search]" /></template>
                </TwInput>
            </div>
            <div class="flex min-w-0 flex-1 items-center gap-1.5">
                <TwButton
                    v-for="chip in table.filters"
                    :key="chip.value"
                    round
                    :size="desktop ? 'sm' : 'md'"
                    :variant="chip.on ? 'soft' : 'outline'"
                    :tone="chip.on ? 'accent' : 'neutral'"
                    class="shrink-0"
                    @click="table.filter = chip.value">
                    {{ chip.label }}
                </TwButton>
                <span class="flex-1" />
                <span v-if="desktop" class="text-12.5 text-fg-3 tabular-nums">{{ table.totals }}</span>
                <template v-else>
                    <TwButton
                        :icon="table.sortIcon"
                        square
                        variant="ghost"
                        class="shrink-0 text-fg-2!"
                        :aria-label="t('Reverse order')"
                        @click="table.reverse" />
                    <TwButton variant="ghost" class="-ml-1.5 shrink-0 text-fg-2!" @click="table.cycleSort">
                        {{ table.sortLabel }}
                    </TwButton>
                </template>
            </div>
        </div>
        <TwAsyncView :status="status">
            <GamesTable :table="table" :desktop="desktop" />
            <template #empty>
                <TwEmpty icon="icon-[lucide--gamepad-2]" :title="table.empty.title" :description="table.empty.description" />
            </template>
        </TwAsyncView>
    </div>
</template>
