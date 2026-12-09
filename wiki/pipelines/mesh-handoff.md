# A mesh handoff on disk

Keep the coordinate convention and processing history beside an exported mesh.

## Record the frame

Save the unit, up axis and handedness alongside the mesh. A millimetre part imported as metres can still look plausible when the viewer fits it to the window. Include one dimension with a known physical length so scale can be checked independently.

## Resume at the boundary

Keep the input and output of each destructive cleanup pass in separate files. Open the output in a fresh viewer and measure the reference dimension before handing it to the next stage.
