# The missing ring at the seam

A worked failure case for a surface that looks closed from one camera angle.

## Failure case

Consider a tube built by joining successive rings of vertices around a closed path. If the indexing loop stops at the last ring, one strip of faces disappears. A front view can hide that opening completely.

## Reproduce the check

Count the faces incident on each undirected edge. A boundary edge has a single adjacent face. In this example the boundary edges trace two rings, which points directly to the missing strip.

## Repair

Connect the last ring to the first with the same winding used for adjacent rings. Repeat the boundary count and check face orientation across the join.
