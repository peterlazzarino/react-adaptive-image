import * as React from "react";

export interface AdaptiveImageProps {
    id?: string | number;
    width?: number;
    height?: number;
    fileName?: string;
    quality?: number;
    className?: string;
    preLoad?: boolean;
    altText?: string;
    itemProp?: string;
    scrollThreshold?: number;
    onShow?: (src: string) => void;
    src?: string;
    backgroundImage?: boolean;
}

export default class AdaptiveImage extends React.Component<AdaptiveImageProps> {}

export function initImages(settings: {
    imageResolver: (image: {
        id?: string | number;
        width?: number;
        height?: number;
        fileName: string;
        quality: number;
        altText?: string;
    }) => string;
    imageSettings?: {
        noWidthReplacementSize?: number;
        maxWidth?: number;
        resizeBreakpoints?: number[];
        lazyScrollThreshold?: number;
    };
}): void;
