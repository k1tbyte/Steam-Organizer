<script setup lang="ts">
import { TwButton, TwCallout, TwEyebrow, TwFormRow, TwIcon, TwProgress, TwSegmented } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import CardFootnote from '#components/CardFootnote.vue'

import { useFieldsSection } from './useFieldsSection'

const { t } = useI18n()
const view = reactive(useFieldsSection())
</script>

<template>
    <div class="flex flex-col">
        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1.5 pb-2">
            <TwEyebrow class="flex-1 basis-40">{{ t('Every account') }}</TwEyebrow>
            <span class="font-mono text-12 text-fg-3">{{ view.summary }}</span>
        </div>
        <div class="divide-y border-t">
            <TwFormRow
                v-for="row in view.rows"
                :key="row.key"
                class="min-h-12 py-u-1!"
                inline
                :label="row.label"
                :description="row.changeNote ?? undefined">
                <template #leading>
                    <TwIcon :name="row.icon" class="text-16 text-fg-3" />
                </template>
                <span v-if="row.fixed" class="flex items-center gap-1.5 pr-2.5 text-12.5 text-fg-3">
                    <TwIcon :name="row.fixed === 'secret' ? 'icon-[lucide--lock-keyhole]' : 'icon-[lucide--search]'" class="text-13" />
                    {{ row.fixed === 'secret' ? t('Always secret') : t('Always searchable') }}
                </span>
                <TwSegmented
                    v-else
                    size="sm"
                    :model-value="row.mode"
                    :items="view.modeItems"
                    :disabled="view.locked"
                    @update:model-value="view.setMode(row.key, $event)" />
            </TwFormRow>
        </div>

        <TwCallout
            v-if="view.pending"
            tone="warning"
            role="alert"
            icon="icon-[lucide--triangle-alert]"
            class="mt-3"
            :description="view.warning">
            <template #actions>
                <TwButton size="sm" variant="ghost" :label="t('Cancel')" @click="view.cancel" />
                <TwButton size="sm" tone="accent" :label="view.applyLabel" @click="view.apply" />
            </template>
        </TwCallout>
        <div v-else-if="view.progress" class="mt-3 flex flex-col gap-2 rounded bg-neutral-soft p-3.5">
            <div class="flex items-baseline gap-3 text-13">
                <span class="flex-1 font-medium text-fg-1">{{ view.progress.label }}</span>
                <span class="font-mono text-12 text-fg-3 tabular-nums">{{ view.progress.count }}</span>
            </div>
            <TwProgress :value="view.progress.value" :aria-label="view.progress.label" />
            <span class="text-12 text-fg-3">{{ t('Keep the app open. Search works with the old setup until this finishes.') }}</span>
        </div>
        <TwCallout
            v-else-if="view.interrupted"
            tone="warning"
            role="alert"
            icon="icon-[lucide--triangle-alert]"
            class="mt-3"
            :description="t('Moving fields stopped before every account was done. Finish it to put the rest in place.')">
            <template #actions>
                <TwButton size="sm" tone="accent" :label="t('Finish')" @click="view.finish" />
            </template>
        </TwCallout>
        <TwCallout
            v-else-if="view.done"
            tone="success"
            role="status"
            icon="icon-[lucide--circle-check]"
            class="mt-3"
            :description="view.done" />

        <CardFootnote icon="icon-[lucide--info]" class="mt-3">
            {{ t('Searchable fields work in search and filters. Secret ones open only when shown. Folder vaults also choose which fields show up in Obsidian notes.') }}
        </CardFootnote>
    </div>
</template>
