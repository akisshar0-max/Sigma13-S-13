import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/sigma-ui";
import { exploreSections } from "@/lib/sigma/content";

export const Route = createFileRoute("/_app/explora")({
  component: Explora,
});

function Explora() {
  return (
    <div className="grid gap-5">
      <PageHeader
        title="Explora"
        lede="Zona más suelta. Sigue apoyada en lo que se puede contar. No pide adhesión."
      />
      {exploreSections.map((section) => (
        <Panel key={section.id}>
          <h2 className="text-2xl font-bold">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 max-w-prose text-lg">
              {paragraph}
            </p>
          ))}
        </Panel>
      ))}
    </div>
  );
}
