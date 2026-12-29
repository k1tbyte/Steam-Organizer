<script setup lang="ts">
import { TwFormRow, TwSegmented, TwSlider, TwSwitch } from '@tweak/ui'
import { useI18n } from 'vue-i18n'

import { PresetsBlock } from '#features/presets'

import AccentSwatches from './AccentSwatches.vue'
import BackgroundImagePanel from './BackgroundImagePanel.vue'
import PreviewChoices from './PreviewChoices.vue'
import { useAppearanceSection } from './useAppearanceSection'

const { t } = useI18n()
const view = useAppearanceSection()
</script>

<template>
    <div class="divide-y border-t">
        <PresetsBlock />
        <TwFormRow :label="t('Theme')" :description="t('System follows the OS setting')">
            <TwSegmented
                class="max-sm:w-full"
                :model-value="view.mode.value"
                :items="view.modeItems.value"
                @pointerdown.capture="view.rememberPress"
                @update:model-value="view.setMode" />
        </TwFormRow>
        <TwFormRow :label="t('Accent')" :description="t('Buttons, selection, level ring progress')">
            <AccentSwatches
                :aria-label="t('Accent')"
                :model-value="view.accent.value"
                @update:model-value="view.setAccent" />
        </TwFormRow>
        <TwFormRow
            :label="t('Tint backgrounds')"
            :description="t('A trace of the accent in dark surfaces')">
            <TwSwitch
                :model-value="view.tintOn.value"
                @update:model-value="view.setTint" />
        </TwFormRow>
        <TwFormRow
            stacked
            :label="t('Surface')"
            :description="t('How cards and panels sit on the background')">
            <PreviewChoices
                kind="surface"
                :options="view.surfaceItems.value"
                :model-value="view.surface.value"
                @update:model-value="view.setSurface" />
        </TwFormRow>
        <TwFormRow stacked :label="t('Background')" :description="t('Behind the app window')">
            <PreviewChoices
                kind="background"
                :options="view.backgroundItems.value"
                :model-value="view.background.value"
                @update:model-value="view.setBackground" />
            <BackgroundImagePanel
                v-if="view.isImage.value"
                :blur="view.image.blur.value"
                :dim="view.image.dim.value"
                :name="view.imageName.value"
                :has-custom-image="view.hasCustomImage.value"
                :suggest-glass="view.suggestGlass.value"
                @update:blur="view.image.setBlur"
                @update:dim="view.image.setDim"
                @upload="view.pickImage"
                @use-sample="view.image.resetToSample"
                @use-glass="view.setSurface('glass')" />
        </TwFormRow>
        <TwFormRow :label="t('Corner radius')" :description="t('Cards, buttons and windows')">
            <div class="flex w-60 items-center gap-3">
                <TwSlider
                    :model-value="view.radiusPx.value"
                    :min="0"
                    :max="24"
                    :step="2"
                    @update:model-value="view.setRadius($event as number)" />
                <span class="w-11 text-right font-medium font-mono text-12.5 text-fg-2">
                    {{ t('{value}px', { value: view.radiusPx.value }) }}
                </span>
            </div>
        </TwFormRow>
        <TwFormRow :label="t('Density')" :description="t('Spacing in cards and lists')">
            <TwSegmented
                class="max-sm:w-full"
                :model-value="view.density.value"
                :items="view.densityItems.value"
                @update:model-value="view.setDensity" />
        </TwFormRow>
        <TwFormRow :label="t('Motion')" :description="t('Auto: Simple on touch devices or with reduced motion in the OS')">
            <TwSegmented
                class="max-sm:w-full"
                :model-value="view.motion.value"
                :items="view.motionItems.value"
                @update:model-value="view.setMotion" />
        </TwFormRow>
        <TwFormRow :label="t('Language')">
            <TwSegmented
                class="max-sm:w-full"
                :model-value="view.language.value"
                :items="view.languageItems"
                @update:model-value="view.setLanguage" />
        </TwFormRow>
    </div>
</template>
