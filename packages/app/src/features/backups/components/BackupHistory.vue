<script setup lang="ts">
import { type AsyncStatus, TwAsyncView, TwCard, TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import { type DriveProblem, DriveProblemView } from '#features/drive'

import type { BackupRow as Row } from '../model'
import BackupRow from './BackupRow.vue'
import BackupRowPhone from './BackupRowPhone.vue'

defineProps<{ rows: Row[]; status: AsyncStatus; problem: DriveProblem | null }>()
const emit = defineEmits<{
    restore: [id: string]
    askDelete: [id: string]
    cancelDelete: []
    remove: [id: string]
    retry: []
}>()

const { t } = useI18n()
const desktop = useDesktopLayout()
</script>

<template>
    <TwCard flush class="divide-y">
        <div v-if="desktop" class="flex h-12 items-center justify-between gap-2.5 px-4">
            <h2 class="font-semibold text-14 text-fg-1">{{ t('History') }}</h2>
            <span class="text-12.5 text-fg-3">{{ t('Newest first') }}</span>
        </div>
        <TwAsyncView
            :status="status"
            class="min-h-40">
            <component
                :is="desktop ? BackupRow : BackupRowPhone"
                v-for="row in rows"
                :key="row.id"
                :row="row"
                @restore="emit('restore', row.id)"
                @ask-delete="emit('askDelete', row.id)"
                @cancel-delete="emit('cancelDelete')"
                @remove="emit('remove', row.id)" />
            <template #empty>
                <TwEmpty
                    icon="icon-[lucide--cloud]"
                    :title="t('No backups yet')"
                    :description="t('Backups appear here as the vault changes. Back up now to save one right away.')" />
            </template>
            <template v-if="problem" #error><DriveProblemView :problem @retry="emit('retry')" /></template>
        </TwAsyncView>
    </TwCard>
</template>
