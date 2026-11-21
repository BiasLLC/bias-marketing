interface FeatureProps {
  title: string;
  description: string;
}

export function Feature({ title, description }: FeatureProps) {
  return (
    <div className="py-4">
      <h3 className="text-base font-semibold mb-1">{title}</h3>
      <p className="text-sm text-[var(--bias-gray)] leading-relaxed">{description}</p>
    </div>
  );
}

export function FeatureList({ features }: { features: FeatureProps[] }) {
  return (
    <div className="divide-y divide-gray-50">
      {features.map((feature) => (
        <Feature key={feature.title} {...feature} />
      ))}
    </div>
  );
}
