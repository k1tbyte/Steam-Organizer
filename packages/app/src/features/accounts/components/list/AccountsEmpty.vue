<script setup lang="ts">
import { TwButton, TwEmpty } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

defineProps<{ vaultEmpty: boolean }>()
defineEmits<{ add: []; reset: [] }>()

const { t } = useI18n()
</script>

<template>
    <TwEmpty
        :icon="vaultEmpty ? 'icon-[lucide--users]' : 'icon-[lucide--search-x]'"
        class="py-20"
        :title="vaultEmpty ? t('No accounts yet') : t('No accounts match')"
        :description="vaultEmpty ? t('Add your first Steam account to the vault') : undefined">
        <template #actions>
            <TwButton v-if="vaultEmpty" icon="icon-[lucide--plus]" tone="accent" @click="$emit('add')">
                {{ t('Add account') }}
            </TwButton>
            <TwButton v-else variant="soft" :label="t('Reset filters')" @click="$emit('reset')" />
        </template>
    </TwEmpty>
</template>
