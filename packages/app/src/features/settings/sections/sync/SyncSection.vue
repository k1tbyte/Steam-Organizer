<script setup lang="ts">
import { TwButton, TwCover, TwDot, TwFormRow, TwIcon, TwIconTile, TwSegmented, TwSwitch } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { StopSyncDialog } from '#features/backups'

import IdentityCard from '../../components/IdentityCard.vue'
import { useSyncSection } from './useSyncSection'

const { t } = useI18n()
const view = useSyncSection()
</script>

<template>
    <div>
        <IdentityCard v-if="view.connected.value && view.account.value">
            <template #leading>
                <TwCover round :name="view.account.value.name" />
            </template>
            <span class="truncate font-semibold text-14 text-fg-1">{{ view.account.value.name }}</span>
            <span class="flex flex-wrap items-center gap-x-1.5 text-12.5 text-fg-3">
                <span class="truncate">{{ view.account.value.email }}</span>
                <span class="size-0.75 rounded-full bg-fg-4" />
                <TwDot :tone="view.statusColor.value" />
                {{ view.statusText.value }}
            </span>
            <template #actions>
                <TwButton
                    v-if="view.expired.value"
                    size="sm"
                    tone="danger"
                    :label="t('Sign in again')"
                    :loading="view.connecting.value"
                    @click="view.connect" />
                <TwButton
                    v-else-if="view.canSyncNow.value"
                    icon="icon-[lucide--refresh-cw]"
                    size="sm"
                    variant="outline"
                    :loading="view.syncing.value"
                    @click="view.syncNow">
                    {{ t('Sync now') }}
                </TwButton>
                <TwButton
                    size="sm"
                    variant="ghost"
                    class="text-fg-3! hover:bg-danger-soft! hover:text-danger-ink!"
                    :label="t('Disconnect')"
                    @click="view.disconnect" />
            </template>
        </IdentityCard>
        <IdentityCard v-else-if="!view.connected.value" outlined>
            <template #leading>
                <TwIconTile round icon="icon-[simple-icons--googledrive]" />
            </template>
            <span class="font-semibold text-14 text-fg-1">{{ t("Google Drive isn't connected") }}</span>
            <span class="text-12.5 text-fg-3">{{ t('Backups and sync between devices need it') }}</span>
            <template #actions>
                <TwButton
                    size="sm"
                    tone="accent"
                    :label="t('Connect')"
                    :loading="view.connecting.value"
                    @click="view.connect" />
            </template>
        </IdentityCard>

        <div class="mt-2.5 divide-y border-t">
            <TwFormRow
                inline
                :label="t('Auto sync')"
                :description="t('Check Drive when the app opens or gets focus. Changes from other devices merge account by account.')">
                <TwSwitch
                    :model-value="view.autoSync.value"
                    @update:model-value="view.setAutoSync" />
            </TwFormRow>
            <TwFormRow
                inline
                :class="!view.autoSync.value && 'opacity-45'"
                :label="t('Also check every')"
                :description="t('While the app stays open')">
                <TwSegmented
                    :model-value="view.interval.value"
                    :items="view.intervalItems.value"
                    @update:model-value="view.setInterval" />
            </TwFormRow>
            <TwFormRow
                inline
                :label="t('Auto backup')"
                :description="t('Save a copy to Drive history after changes')">
                <TwSwitch
                    :model-value="view.autoBackup.value"
                    @update:model-value="view.setAutoBackup" />
            </TwFormRow>
            <TwFormRow
                v-if="view.hasBackupsInfo.value"
                inline
                :label="t('Backup history')"
                :description="view.backupsLine.value">
                <TwButton
                    size="sm"
                    variant="ghost"
                    tone="accent"
                    @click="view.openBackups">
                    {{ t('Open Backups') }}
                    <TwIcon name="icon-[lucide--arrow-right]" class="text-14" />
                </TwButton>
            </TwFormRow>
            <TwFormRow
                v-if="view.stopping.synced"
                inline
                :label="t('Stop syncing')"
                :description="t('Keep this vault on this device only. Drive keeps its copy and backups.')">
                <TwButton size="sm" variant="soft" :label="t('Stop syncing…')" @click="view.stopping.ask" />
            </TwFormRow>
        </div>
        <StopSyncDialog :stopping="view.stopping" />
    </div>
</template>
