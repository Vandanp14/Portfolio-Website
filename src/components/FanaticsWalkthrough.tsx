const requestSteps = [
  {
    title: 'Slack',
    summary: 'A teammate asks about a product.',
    detail: 'The assistant takes a question in plain English, so the teammate can start in Slack without opening Product Builder.',
  },
  {
    title: 'Message router',
    summary: 'The message reaches the assistant.',
    detail: 'Fanatics’ internal router passes the Slack message to the assistant’s runtime.',
  },
  {
    title: 'Elixir on Bedrock AgentCore',
    summary: 'The assistant looks up the specs.',
    detail: 'The Elixir runtime calls a Product Builder read endpoint to get the data the assistant needs to answer the question.',
  },
  {
    title: 'Phoenix API',
    summary: 'Product Builder returns the requested data.',
    detail: 'I built five REST endpoints backed by a read-only repository. Code that attempts a write through that repository fails to compile.',
  },
];

export function FanaticsWalkthrough() {
  return (
    <section id="fanatics-request" className="request-walkthrough" aria-labelledby="request-walkthrough-title">
      <div className="request-walkthrough__example">
        <h3 id="request-walkthrough-title">Follow a request</h3>
        <figure>
          <figcaption className="portfolio-meta">Illustrative Slack question</figcaption>
          <blockquote>“What are the card specs for this product?”</blockquote>
        </figure>
      </div>
      <ol className="request-walkthrough__steps" role="list">
        {requestSteps.map(({ title, summary, detail }, index) => (
          <li key={title}>
            <details name="fanatics-request">
              <summary>
                <span className="request-walkthrough__number" aria-hidden="true">{index + 1}</span>
                <span>
                  <strong>{title}</strong>
                  <span className="request-walkthrough__description">{summary}</span>
                </span>
              </summary>
              <p>{detail}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
