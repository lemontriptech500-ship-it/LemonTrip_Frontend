'use client'

import Image from 'next/image'
import { useState } from 'react'

export function CabPhoto({ imageUrl }: { imageUrl: string | null }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const catalogPhoto = Boolean(imageUrl && failedUrl !== imageUrl)

  return (
    <>
      <Image
        src={catalogPhoto && imageUrl ? imageUrl : '/listing-images/cab-sedan.jpg'}
        alt={catalogPhoto ? '' : 'Illustrative photo of a sedan cab'}
        fill
        sizes="(min-width: 768px) 208px, 100vw"
        unoptimized={catalogPhoto}
        className="object-cover"
        onError={catalogPhoto ? () => setFailedUrl(imageUrl) : undefined}
      />
      {!catalogPhoto && <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2 py-1 text-[10px] font-medium text-neutral-700">Illustrative photo</span>}
    </>
  )
}
