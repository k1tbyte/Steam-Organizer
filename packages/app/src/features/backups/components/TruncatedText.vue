<script setup lang="ts">
import { tip } from '@tweak/ui'
import { useResizeObserver } from '@vueuse/core'
import { nextTick, ref, useTemplateRef, watch } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
    defineProps<{
        /** The full text: shown as a tooltip only while it is cut off. */
        text: string
        as?: string
    }>(),
    { as: 'span' },
)

const el = useTemplateRef<HTMLElement>('el')
const clipped = ref(false)
function check() {
    const node = el.value
    if (node) clipped.value = node.scrollWidth > node.clientWidth
}
useResizeObserver(el, check)
watch(
    () => props.text,
    () => nextTick(check),
)
</script>

<template>
    <component :is="as" ref="el" v-bind="{ ...$attrs, ...tip(text, { disabled: !clipped }) }" class="truncate">
        <slot>{{ text }}</slot>
    </component>
</template>
