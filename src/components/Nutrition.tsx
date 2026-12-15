import { NUTRIENTS, NUTRITION_FACTS } from "@/data/products";

export function Nutrition() {
  return (
    <section id="nutricion" className="py-gutter-xl md:py-section">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-gutter-xl px-gutter-md sm:px-page-margin lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            Información Nutricional
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            Transparencia en cada sorbo. Nuestro masato de arroz aporta energía
            natural, fibra dietaria y minerales esenciales como calcio, hierro
            y zinc, sin grasas trans.
          </p>

          <dl className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-low p-gutter-lg">
            {NUTRITION_FACTS.map((fact, index) => (
              <div
                key={fact.label}
                className={`flex items-center justify-between gap-gutter-sm ${
                  index > 0 ? "border-t border-outline-variant pt-gutter-sm" : ""
                }`}
              >
                <dt
                  className={`font-label text-label-lg ${
                    fact.highlight ? "text-primary" : "text-on-surface"
                  }`}
                >
                  {fact.label}
                </dt>
                <dd
                  className={`font-mono text-mono-md tabular-nums ${
                    fact.highlight ? "text-primary" : "text-on-surface"
                  }`}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm lg:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Información nutricional del masato de arroz por 100 ml y por
                porción de 250 ml
              </caption>
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container">
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-lg text-on-surface"
                  >
                    Nutriente
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right font-label text-label-lg text-on-surface"
                  >
                    Por 100 ml
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 text-right font-label text-label-lg text-on-surface"
                  >
                    Por porción (250 ml)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-md">
                {NUTRIENTS.map((row) => (
                  <tr
                    key={row.nutrient}
                    className={row.shaded ? "bg-surface-container-low/40" : undefined}
                  >
                    <th
                      scope="row"
                      className={`py-2.5 pr-gutter-md font-normal ${
                        row.indent
                          ? "pl-gutter-lg text-on-surface-variant"
                          : row.emphasis
                            ? "pl-gutter-md font-bold text-on-surface"
                            : "pl-gutter-md text-on-surface"
                      }`}
                    >
                      {row.nutrient}
                    </th>
                    <td className="px-gutter-md py-2.5 text-right font-mono text-mono-md tabular-nums">
                      {row.per100}
                    </td>
                    <td
                      className={`px-gutter-md py-2.5 text-right font-mono text-mono-md tabular-nums ${
                        row.emphasis ? "font-bold" : ""
                      }`}
                    >
                      {row.perServing}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
