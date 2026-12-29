<script setup lang="ts">
import { TwButton, TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import type { DriveProblem } from '../composables/useDriveProblem'

defineProps<{ problem: DriveProblem }>()
defineEmits<{ retry: [] }>()

const { t } = useI18n()
</script>

<!-- In place of what Drive could not list. A sign-in that ran out is not retried: its own button is elsewhere. -->
<template>
    <TwEmpty
        class="m-auto"
        role="alert"
        icon="icon-[lucide--triangle-alert]"
        :title="problem.title"
        :description="problem.description">
        <template v-if="problem.kind !== 'unauthorized'" #actions>
            <TwButton variant="soft" :label="t('Retry')" @click="$emit('retry')" />
        </template>
    </TwEmpty>
</template>
