# A target that survives a resize

Store the target in viewport coordinates and project it into the current frame at draw time.

## Two coordinate systems

A tutorial target belongs to the scene, while a mouse event reports a point on the page. Store the target as a fraction of the viewport width and height. When the panel moves, the same fractions still describe the intended region.

## Test the corners

Place a target near each corner of the mock viewport. Resize the window and collapse the instructions. A target that follows the card instead of the viewport reveals which element supplied the wrong bounds.
