<script setup lang="ts">
import { TwButton, TwCallout } from '@tweak/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDesktopLayout } from '#core'

import { useDriveAccount } from '../composables/useDriveAccount'
import { useSyncStatus } from '../composables/useSyncStatus'

const { t } = useI18n()
const desktop = useDesktopLayout()
const status = useSyncStatus()
const { connect, connecting, retrySync } = useDriveAccount()
const state = computed(() => status.value?.state)
const cause = computed(() => status.value?.cause)
</script>

<template>
    <TwCallout
        v-if="cause === 'expired'"
        tone="danger"
        role="alert"
        icon="icon-[lucide--cloud-alert]"
        :title="t(`Couldn't reach Google Drive`)"
        :description="
            desktop
                ? t('Sign-in expired. Changes stay on this device until you sign in again.')
                : t('Sign-in expired. Changes stay on this device.')
        ">
        <template #actions>
            <TwButton
                tone="danger"
                size="sm"
                :label="t('Sign in again')"
                :loading="connecting"
                @click="connect" />
        </template>
    </TwCallout>
    <TwCallout
        v-else-if="cause === 'failed'"
        tone="danger"
        role="alert"
        icon="icon-[lucide--cloud-alert]"
        :title="t('Drive sync failed')"
        :description="t('Changes are saved on this device.')">
        <template #actions>
            <TwButton tone="danger" size="sm" :label="t('Retry')" @click="retrySync" />
        </template>
    </TwCallout>
    <TwCallout
        v-else-if="state === 'offline'"
        role="status"
        icon="icon-[lucide--wifi-off]"
        :title="t(`You're offline`)"
        :description="
            desktop
                ? t(`The vault works as usual. Backups and sync resume when you're back online.`)
                : t(`Backups and sync resume when you're back online.`)
        " />
</template>
