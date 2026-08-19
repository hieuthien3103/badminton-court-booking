import { useState, type ComponentProps } from 'react'

type ImageWithFallbackProps = ComponentProps<'img'> & {
  fallbackSrc?: string
}

export function ImageWithFallback({ fallbackSrc, src, onError, ...props }: ImageWithFallbackProps) {
  const [imageSrc, setImageSrc] = useState(src)

  return (
    <img
      {...props}
      src={imageSrc}
      onError={(event) => {
        if (fallbackSrc && imageSrc !== fallbackSrc) setImageSrc(fallbackSrc)
        onError?.(event)
      }}
    />
  )
}