import Script from 'next/script';

import { GTM_ID } from '@/lib/tracking';

// Google's standard container loader, rendered once from the root layout so it runs on every page.
// It creates window.dataLayer, which is where the page's own events go.
export const GoogleTagManager = () => (
    <Script id='gtm-loader' strategy='afterInteractive'>
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
);

// No-JavaScript fallback, placed right after the opening <body> tag as Google specifies.
export const GoogleTagManagerNoScript = () => (
    <noscript>
        <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height='0'
            width='0'
            style={{ display: 'none', visibility: 'hidden' }}
        />
    </noscript>
);
