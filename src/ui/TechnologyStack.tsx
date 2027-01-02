import type { PortfolioSection } from "@/data/portfolio";

export function TechnologyStack({ section }: { readonly section: PortfolioSection }) {
  return (
    <section className="technology-stack" aria-labelledby={`portfolio-section-${section.id}`}>
      <h3 id={`portfolio-section-${section.id}`}>{section.title}</h3>
      <div className="technology-stack__categories">
        {section.items.map((item) => (
          <section className="technology-stack__category" key={item.id} aria-labelledby={`technology-category-${item.id}`}>
            <h4 id={`technology-category-${item.id}`}>{item.title}</h4>
            <ul>
              {(item.tags ?? []).map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
