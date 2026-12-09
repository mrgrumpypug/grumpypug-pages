# Genie 3D

A local desktop pipeline for 2D and text-to-3D mesh generation and watertight SDF sculpting.

## From reference to mesh

Genie 3D starts with a reference image or a text description. The pipeline isolates the subject, generates a mesh and opens the result in a viewport for inspection. Keeping the intermediate mesh available lets the operator distinguish a poor silhouette from a surface defect.

## Why a distance field?

A signed distance field represents a surface as the zero boundary of a scalar field. Sculpting in this representation makes unions and cuts explicit. The design calls for extracting a closed surface after editing and checking the resulting mesh for open boundaries. Watertight sculpting is a development goal.

## Desktop boundary

The React interface runs inside a Tauri shell. Rust handles the desktop boundary and Python owns the generation pipeline. A useful handoff between those processes is a mesh on disk, a coordinate convention and a record of the settings that produced it.

Model setup can require a network connection. Local execution is the design target once the necessary models are present.
