/**
 * Collapsible explainer for how confidence metrics are calculated.
 */
export function HowItWorksExplainer() {
  return (
    <details className="bg-white rounded-2xl shadow p-4 mb-4">
      <summary className="font-semibold text-gray-700 cursor-pointer select-none">
        How are these calculated?
      </summary>
      <div className="mt-3 space-y-3 text-sm text-gray-600">
        <ExplainerSection title="Confidence">
          The neural network outputs 5 probabilities (one per flower type) that sum to 100%.
          The &quot;confidence&quot; is simply the probability assigned to the top prediction.
          For example, 85% confidence means the model assigned 85% probability to that flower type.
        </ExplainerSection>

        <ExplainerSection title="Certainty (Entropy)">
          Measures how spread out the probabilities are across all 5 classes.
          High certainty = most probability on one class.
          Low certainty = probability spread evenly (the model is confused).
          Calculated using Shannon entropy: -&Sigma; p&middot;log(p)
        </ExplainerSection>

        <ExplainerSection title="Decision Margin">
          The gap between the #1 and #2 predictions.
          A large margin means the model has a clear favorite.
          A small margin means it&apos;s torn between two options.
        </ExplainerSection>

        <div className="pt-2 border-t border-gray-100">
          <ExplainerSection title="Why multiple metrics?">
            A single confidence score can be misleading. The model might show 60% for &quot;rose&quot;
            on a blank image just because of random noise. By requiring high confidence AND
            low entropy AND good margin, we filter out false positives more reliably.
          </ExplainerSection>
        </div>
      </div>
    </details>
  );
}

function ExplainerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-medium text-gray-700">{title}</p>
      <p className="text-xs leading-relaxed">{children}</p>
    </div>
  );
}
