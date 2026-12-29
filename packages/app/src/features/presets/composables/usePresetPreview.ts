import { computed } from 'vue'

import { type Look, lookTheme, type Picture, pictureThumb } from '#core'

/** A look drawn in its own theme: a tile previews another mode than the page's. */
export function usePresetPreview(props: {
    readonly look: Look
    readonly image: Picture | null
}) {
    return {
        theme: computed(() => {
            const { style, ...attributes } = lookTheme(props.look)
            const picture =
                props.look.background === 'image'
                    ? `url("${pictureThumb(props.image)}")`
                    : undefined
            return {
                ...attributes,
                style: { ...style, '--stage-image': picture },
            }
        }),
        picture: computed(() =>
            props.look.background === 'image'
                ? { filter: `blur(${Number(props.look.blur) * 0.14}px)` }
                : undefined,
        ),
    }
}
