<script setup lang="ts">
import { TwButton, TwMenu, tip } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { useTransferMenu } from '../../composables/transfer/useTransferMenu'
import ExportVaultDialog from './ExportVaultDialog.vue'
import ImportVaultDialog from './ImportVaultDialog.vue'

const { t } = useI18n()
const view = useTransferMenu()
</script>

<template>
    <TwMenu :items="view.menu.value" align="end">
        <TwButton
            v-bind="tip(t('Import / export'), { label: true })"
            icon="icon-[lucide--ellipsis]"
            square
            size="sm"
            variant="ghost"
            class="text-fg-3!" />
    </TwMenu>
    <ExportVaultDialog v-model:open="view.exportOpen.value" />
    <ImportVaultDialog :importing="view.importing" />
</template>
