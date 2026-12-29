<script setup lang="ts">
import { TwButton, TwCheckbox, TwPopover } from '@tweak/ui'
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import OptionRow from '#components/OptionRow.vue'

import { useBatchTags } from '../../composables/tags/useBatchTags'
import TagSearchPanel from './TagSearchPanel.vue'

const props = defineProps<{
    ids: readonly string[]
    anchor: HTMLElement | undefined
}>()
const open = defineModel<boolean>('open', { required: true })

const { t } = useI18n()
const batch = reactive(useBatchTags(() => props.ids))
watch(open, (shown) => {
    if (shown) batch.reset()
})

function apply() {
    batch.apply()
    open.value = false
}
</script>

<template>
    <TwPopover
        v-model:open="open"
        :anchor="anchor"
        sheet
        flush
        align="end"
        :aria-label="t('Edit tags')"
        class="w-76! max-h-112">
        <template #content>
            <TagSearchPanel :search="batch.search" @submit="batch.submit" @create="batch.create">
                <!-- The label passes a press anywhere on the row to the box; the box's own next state is ignored for the tag's cycle. -->
                <OptionRow v-for="row in batch.rows" :key="row.id" as="label">
                    <TwCheckbox :model-value="row.checked" @update:model-value="batch.toggle(row.id)" />
                    <span class="tag-dot size-2 rounded-full" :style="{ '--hue': row.hue }" />
                    <span class="min-w-0 flex-1 truncate">{{ row.label }}</span>
                    <span class="font-mono text-11.5" :class="row.changed ? 'text-accent-ink' : 'text-fg-3'">
                        {{ row.count }}
                    </span>
                </OptionRow>
            </TagSearchPanel>
            <div class="flex items-center gap-1.5 border-t border-stroke-1 py-2 pr-2 pl-3.5">
                <span class="min-w-0 flex-1 truncate text-12 text-fg-3">{{ batch.note }}</span>
                <TwButton size="sm" variant="ghost" :disabled="!batch.changed" @click="batch.reset()">
                    {{ t('Reset') }}
                </TwButton>
                <TwButton size="sm" tone="accent" :disabled="!batch.changed" @click="apply">
                    {{ t('Apply') }}
                </TwButton>
            </div>
        </template>
    </TwPopover>
</template>
