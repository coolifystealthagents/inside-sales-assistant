export function WorkflowExample() {
  return (
    <section className="workflow-example" aria-labelledby="workflow-example-title">
      <header>
        <p className="example-label">Illustrative workflow</p>
        <h2 id="workflow-example-title">A reply comes in after the demo</h2>
        <p>A buyer asks about implementation timing while the account owner is on another call.</p>
      </header>
      <ol className="example-stages">
        <li><strong>Capture the reply</strong><p>Save the original question and meeting context to the account record.</p></li>
        <li><strong>Prepare the next touch</strong><p>Draft a factual acknowledgment from the approved playbook.</p></li>
        <li><strong>Return it to the seller</strong><p>Assign the timing question to the seller who can confirm the commitment.</p></li>
      </ol>
    </section>
  );
}
