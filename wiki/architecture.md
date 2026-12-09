# Architecture & orchestration

Deterministic guardrails and evaluator–actor harnesses for local language models.

## A checkable proposal

Give the actor a small job with an observable result. In a geometry pipeline that might mean proposing a brick placement. The proposal should name the part, orientation and position. A separate verifier can now test a specific claim about the assembly.

## The verifier boundary

First check the shape of the data. A placement needs a known part identifier and valid coordinates. Then check the domain constraints. A syntactically valid placement can still overlap another brick or float above its connectors. Return the failed constraint with the candidate that triggered it.

## A bounded retry

Pass that failure back to the actor alongside the last accepted state. Let the actor revise one placement, then run the same checks again. Set a retry budget. When it runs out, keep the last valid assembly and leave the disputed placement for inspection.

## A replayable record

Record the input artifact, candidate, verifier version and decision. Replaying a failure against a newer verifier answers a narrow engineering question: did the rule change, or did the proposal change? That record gives a local experiment a useful life beyond the model session that produced it.
