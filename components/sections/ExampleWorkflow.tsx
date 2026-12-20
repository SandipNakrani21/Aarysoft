/** An original explanatory diagram; it is not a client product screenshot. */
export function ExampleWorkflow({ slug, steps }: { slug: string; steps: [string, string, string] }) {
  const titleId = `${slug}-workflow-title`;
  const descriptionId = `${slug}-workflow-description`;
  return (
    <figure className="my-8">
      <svg viewBox="0 0 640 400" role="img" aria-labelledby={`${titleId} ${descriptionId}`} className="w-full rounded-2xl border border-ink-200 bg-white">
        <title id={titleId}>Illustrative workflow</title>
        <desc id={descriptionId}>{steps.join(', then ')}.</desc>
        {steps.map((step, index) => (
          <g key={step}>
            <rect x="40" y={20 + index * 135} width="560" height="90" rx="14" fill={index === 1 ? '#FED97B' : '#F4F4F4'} stroke="#C1B8FF" />
            <text x="320" y={74 + index * 135} textAnchor="middle" fill="#0D0C15" fontSize="26" fontFamily="inherit">{index + 1}. {step}</text>
            {index < 2 && <path d={`M320 ${110 + index * 135}v35m-8-8 8 8 8-8`} fill="none" stroke="#0D0C15" strokeWidth="2" />}
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-500">Illustrative process for the worked example below.</figcaption>
    </figure>
  );
}
