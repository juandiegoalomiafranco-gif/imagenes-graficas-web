import { sedes } from "../content/site";
import { JsonLd } from "../seo/JsonLd";
import { localBusinessLd } from "../seo/jsonld";
import { pageMeta } from "../seo/meta";

export const meta = () => pageMeta("/");

export default function Home() {
  return (
    <main>
      <h1>Imágenes Gráficas</h1>
      {sedes.map((s) => (
        <JsonLd key={s.ciudad} data={localBusinessLd(s)} />
      ))}
    </main>
  );
}
