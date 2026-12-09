# Keep the rejected placement

A failed brick placement can explain more about the verifier than another successful render.

## A small disagreement

A recognizer can propose a plausible brick that collides with its neighbour. Discarding the proposal leaves a gap in the build and removes the evidence needed to understand it. Keep the candidate beside the last accepted assembly.

## Make the failure inspectable

Record the two colliding part identifiers and their transforms. An operator can then inspect that pair in isolation, correct a coordinate error, or challenge the constraint with a repeatable example.
