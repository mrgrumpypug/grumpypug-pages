# Constraint-guided brick assembly from a single view

A design sketch separates image-based placement proposals from deterministic connection tests. It outlines a candidate trace for explaining collisions and recovering the last accepted assembly.

## Proposed check

Compare two candidate placements with the same silhouette. Store the connector pair, relative orientation and result of the collision check for each candidate so a reviewer can replay the decision.
