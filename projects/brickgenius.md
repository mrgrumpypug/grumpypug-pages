# BrickGenius

Reconstruct an editable 3D brick assembly from images and check its connections.

## From pixels to placement

A 2D image rarely determines one unique brick assembly. Two parts may share a silhouette, and the connection that holds the structure together may be completely hidden. BrickGenius explores how to retain those alternatives until there is enough evidence to choose.

## A structural test

The recognition stage proposes a part, orientation and position. A deterministic check compares its connectors with the existing assembly and tests for collisions. A rejected placement can move back into the candidate set with a concrete reason attached.

## Editable output

An inventory database constrains which parts can be used. The viewport lets a builder inspect the proposed assembly one placement at a time. The intended result is an editable construction with an explainable order of assembly.
