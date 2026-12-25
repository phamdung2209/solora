'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

const CRISP_ID = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID
const VENUS_APPS: Record<string, string> = {
    tierly: 'Tierly',
    mixly: 'Mixly',
    'combined-listings': 'Swatchbox',
}

declare global {
    interface Window {
        $crisp?: unknown[][]
        CRISP_WEBSITE_ID?: string
    }
}

export const CrispChat = () => {
    const app = VENUS_APPS[usePathname().split('/')[1]]

    useEffect(() => {
        window.CRISP_WEBSITE_ID = CRISP_ID
        const data = [['source', 'website'], ...(app ? [['app', app]] : [])]
        ;(window.$crisp ??= []).push(['set', 'session:data', [data]])
    }, [app])

    return CRISP_ID && <Script src="https://client.crisp.chat/l.js" strategy="lazyOnload" />
}
