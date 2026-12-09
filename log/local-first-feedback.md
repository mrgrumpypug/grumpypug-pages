# Keep the intermediate mesh

Why a recoverable intermediate file belongs in a local geometry workflow.

## The expensive part of a small edit

Suppose a reference image produces a promising shape with one ragged edge. The next question is small: can I clean up that edge without losing the rest? If the only available action is to run the entire pipeline again, a local workstation spends its time repeating decisions the operator has already accepted.

An intermediate mesh changes the unit of work. Save the generated object before cleanup. Now a bad edit costs one cleanup pass, and the original remains available for comparison.

## Make the handoff legible

A file alone carries too little context. Was its up axis changed? Did the importer convert millimeters to meters? Did the surface extraction stage weld nearby vertices? Store those choices beside the artifact. A short record of the coordinate convention and transformation is often enough to explain a result that looks wrong in the next tool.

There is a practical test for this boundary. Close the generator and open the saved mesh in a separate viewer. If inspection depends on a process that has already exited, the handoff still contains hidden state.

## Let a check answer one question

A closed boundary test answers whether the mesh has open edges. It says little about whether the object resembles the reference or whether a particular wall is thick enough to print. Give each check a name that states what it measures. Keep its failure attached to the version of the mesh that produced it.

This arrangement gives a small machine something valuable: the ability to stop. The operator can inspect a failure today, resume tomorrow and preserve the parts of the result that already work.
