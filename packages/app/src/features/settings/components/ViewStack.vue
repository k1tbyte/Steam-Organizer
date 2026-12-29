<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
    view: string | number
    /** Place in the nav: higher slides up from below, lower down from above, equal swaps instantly. */
    depth: number
}>()

const back = ref(false)
const moving = ref(false)
const swapping = ref(false)

// Resolve direction before the keyed transition starts.
watch(
    () => [props.depth, props.view] as const,
    ([depth], [previous]) => {
        back.value = depth < previous
        moving.value = depth !== previous
    },
)

/** Pins the leaving page's height before it drops out of flow. */
function hold(el: Element) {
    const page = el as HTMLElement
    // Keep keyboard focus out of a page that is on its way out.
    page.inert = true
    if (!moving.value) return
    page.style.height = `${page.offsetHeight}px`
    swapping.value = true
}
</script>

<template>
    <!-- Clipped only during the swap: focus rings and poppers reach past the edge. -->
    <div
        class="relative flex min-h-0 flex-auto flex-col [--view-travel:100%] motion-reduced:[--view-travel:var(--shift-travel)]"
        :class="swapping && 'overflow-clip'">
        <Transition
            :name="back ? 'view-back' : 'view-fwd'"
            :css="moving"
            @before-leave="hold"
            @after-enter="swapping = false">
            <div :key="view" class="flex min-h-0 flex-auto flex-col">
                <slot />
            </div>
        </Transition>
    </div>
</template>

<style scoped>
.view-fwd-enter-active,
.view-fwd-leave-active,
.view-back-enter-active,
.view-back-leave-active {
    transition:
        translate var(--dur-base) var(--ease-out),
        opacity var(--dur-base) var(--ease-out);
}
/* The leaving page drops out of layout after its height is pinned. */
.view-fwd-leave-active,
.view-back-leave-active {
    position: absolute;
    inset-inline: 0;
    top: 0;
}
/* Gamify carries the whole page; Simple only hints the direction (--shift-travel). */
.view-fwd-enter-from,
.view-back-leave-to {
    opacity: 0;
    translate: 0 var(--view-travel);
}
.view-fwd-leave-to,
.view-back-enter-from {
    opacity: 0;
    translate: 0 calc(var(--view-travel) * -1);
}
</style>
