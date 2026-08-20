import { useState, type ComponentProps } from 'react'

type ImageWithFallbackProps = ComponentProps<'img'> & {
  fallbackSrc?: string
}

export function ImageWithFallback({ fallbackSrc, src, onError, ...props }: ImageWithFallbackProps) {
  const fallbackImage = fallbackSrc ?? '/images/sports-court.svg'
  const [imageSrc, setImageSrc] = useState(src ?? fallbackImage)

  return (
    <img
      {...props}
      src={imageSrc}
      onError={(event) => {
        if (imageSrc !== fallbackImage) setImageSrc(fallbackImage)
        onError?.(event)
      }}
    />
  )
}