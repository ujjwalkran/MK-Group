import { Head, Html, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang="en" id="top">
            <Head>
                <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg?v=3" />
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=3" />
                <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/favicon.png?v=3" />
                <link rel="manifest" href="/manifest.webmanifest" />
                <meta name="theme-color" content="#0b1f33" />
                <link rel="preconnect" href="https://fonts.bunny.net" crossOrigin="anonymous" />
                <link rel="dns-prefetch" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=montserrat:200,300,400,500,600,700|vidaloka:400&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
