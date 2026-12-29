<script setup lang="ts">
import { TwButton, TwIcon, TwIconTile } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import type { AddAccountFormState } from '../../composables/add/useAddAccountForm'
import LevelAvatar from '../card/LevelAvatar.vue'

defineProps<{
    loading: boolean
    profile: AddAccountFormState['profile']
    problem: AddAccountFormState['problem']
}>()
defineEmits<{ retry: []; openSettings: [] }>()

const { t } = useI18n()
</script>

<template>
    <div v-if="loading" class="flex h-14 items-center gap-3 rounded bg-neutral-soft px-3">
        <span class="flex flex-1 items-center gap-3 motion-fade:animate-pulse">
            <span class="size-9 shrink-0 rounded bg-stroke-1" />
            <span class="flex flex-col gap-1.5">
                <span class="h-2.5 w-30 rounded bg-stroke-2" />
                <span class="h-2 w-20 rounded bg-stroke-1" />
            </span>
        </span>
        <span class="text-12.5 text-fg-3">{{ t('Looking up on Steam…') }}</span>
    </div>
    <div v-else-if="problem" class="flex min-h-14 items-center gap-3 rounded bg-neutral-soft py-2 pr-2 pl-3">
        <TwIconTile :icon="problem.icon" tone="warning" size="sm" />
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="font-medium text-13 text-fg-1">{{ problem.title }}</span>
            <span class="text-12 text-fg-3 leading-snug">{{ problem.description }}</span>
        </span>
        <TwButton v-if="problem.fix === 'retry'" icon="icon-[lucide--rotate-cw]" size="sm" variant="soft" @click="$emit('retry')">
            {{ t('Retry') }}
        </TwButton>
        <TwButton v-else size="sm" variant="soft" :label="t('Open Settings')" @click="$emit('openSettings')" />
    </div>
    <div v-else-if="profile" class="flex h-14 items-center gap-3 rounded bg-neutral-soft px-3">
        <LevelAvatar size="sm" ring :name="profile.nickname" :hue="profile.hue" :avatar="profile.avatar" :level="profile.level" />
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="truncate font-semibold text-13.5 text-fg-1">{{ profile.nickname }}</span>
            <span class="truncate font-mono text-12 text-fg-3">{{ profile.summary }}</span>
        </span>
        <span
            class="inline-flex shrink-0 items-center gap-1.25 text-12"
            :class="profile.clean ? 'text-success-ink' : 'text-danger-ink'">
            <TwIcon :name="profile.clean ? 'icon-[lucide--shield-check]' : 'icon-[lucide--shield-alert]'" />
            {{ profile.bans }}
        </span>
    </div>
</template>
