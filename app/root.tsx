import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { JsonLd } from "./seo/JsonLd";
import { organizationLd } from "./seo/jsonld";
import { FooterReveal } from "./components/layout/FooterReveal";
import { Navbar } from "./components/layout/Navbar";
import { LenisProvider } from "./motion/LenisProvider";
import "./styles/app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" data-palette="b" data-surface="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        {/* Antes del primer pintado: habilita el estado inicial de los reveals (app.css). Sin JS todo es visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="preload"
          href="/fonts/aspekta/AspektaVF.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-180.png" />
        <Meta />
        <Links />
        <JsonLd data={organizationLd()} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <Navbar />
      <main id="contenido" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <FooterReveal />
    </LenisProvider>
  );
}
