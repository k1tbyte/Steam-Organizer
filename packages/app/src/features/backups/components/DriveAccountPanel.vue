<script setup lang="ts">
import { TwButton, TwCard, TwCover, TwIcon, TwSwitch } from '@tweak/ui'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import CardFootnote from '#components/CardFootnote.vue'
import { useDesktopLayout } from '#core'
import { useBackupLabels } from '../composables/useBackupLabels'
import { useBackupsVault } from '../composables/useBackupsVault'
import { useDriveAccount } from '../composables/useDriveAccount'
import { useStopSync } from '../composables/useStopSync'
import StopSyncDialog from './StopSyncDialog.vue'
import TruncatedText from './TruncatedText.vue'

const { t } = useI18n()
const desktop = useDesktopLayout()
const { vault } = useBackupsVault()
const { accountsOf } = useBackupLabels()
const { identity, autoBackup, autoSync, syncLine, openSyncSettings, disconnect } = useDriveAccount()
const stopping = reactive(useStopSync())
</script>

<!-- Desktop: the account, the vault and the two switches beside the history. Phones keep the address only. -->
<template>
    <template v-if="identity">
        <div v-if="desktop && vault" class="flex min-w-0 flex-col gap-u-4">
            <TwCard>
                <div class="flex items-center gap-3">
                    <TwCover round :name="identity.name" />
                    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                        <TruncatedText :text="identity.name" class="font-semibold text-14 text-fg-1" />
                        <TruncatedText :text="identity.email" class="text-12.5 text-fg-3" />
                    </div>
                    <TwIcon name="icon-[simple-icons--googledrive]" class="text-17 text-fg-3" />
                </div>
                <CardFootnote dashed icon="icon-[lucide--vault]">
                    <span class="flex-1">
                        {{ t('{name} · {accounts}', { name: vault.name, accounts: accountsOf(vault.accounts) }) }}
                    </span>
                    <TwButton variant="link" size="sm" class="font-normal! text-fg-3! hover:text-danger-ink!" @click="disconnect">
                        {{ t('Disconnect') }}
                    </TwButton>
                </CardFootnote>
            </TwCard>
            <TwCard flush class="divide-y px-4 py-1">
                <div class="py-3">
                    <TwSwitch
                        v-model="autoBackup"
                        :label="t('Auto backup')"
                        :description="t('After changes')" />
                </div>
                <div class="py-3">
                    <TwSwitch
                        v-model="autoSync"
                        :label="t('Auto sync')"
                        :description="syncLine" />
                </div>
                <div class="flex items-center justify-between gap-3 py-3">
                    <TwButton variant="link" tone="accent" @click="openSyncSettings">
                        {{ t('More in Settings') }}
                        <TwIcon name="icon-[lucide--arrow-right]" aria-hidden="true" />
                    </TwButton>
                    <TwButton
                        v-if="stopping.synced"
                        variant="link"
                        size="sm"
                        class="font-normal! text-fg-3! hover:text-danger-ink!"
                        @click="stopping.ask">
                        {{ t('Stop syncing…') }}
                    </TwButton>
                </div>
            </TwCard>
            <StopSyncDialog :stopping="stopping" />
        </div>
        <div v-else-if="!desktop" class="flex items-center gap-2 px-1 text-12 text-fg-3">
            <TwIcon name="icon-[simple-icons--googledrive]" />
            {{ identity.email }}
        </div>
    </template>
</template>
