# Architecture

Browser workspace -> Canvas RGBA sampling -> pure deterministic engine -> comparison / heuristic -> JSON report.

Alpha is composited over white. Luminance is computed with Rec.709 coefficients on encoded RGB; five equal-width bins form an empirical distribution. Shannon entropy is divided by ln(5), skipping zero bins. The light-region ratio is the fraction above a configurable threshold (inclusive). The darkness-weighted centroid uses normalized pixel centers and is absent for white images. Edge contrast is mean absolute horizontal and vertical adjacent-pixel difference divided by 255. Chroma is the mean RGB channel range divided by 255. Input is downsampled to a maximum side of 1600 pixels.

The heuristic follows the source project's ink/blank concept: 0.58 entropy weight, 0.42 blank fit, 0.35 illustrative target. Unlike the source formula, probabilities are normalized without flooring. This is not a validated aesthetic measurement. The source project's remaining composition, poetry/seals, pigment and brushwork axes require migration and evidence-backed design.

The foundation is a standalone, no-build browser implementation, not a full port of the source Vue/PyQt6 application. Source images and database are excluded pending rights review.

## Spatial diagnostics (v2)

Grid dimensions are bounded by image dimensions; each pixel belongs to exactly one cell via floor(x * cols / width) and floor(y * rows / height). Each cell reports light fraction, mean darkness and mean adjacent-pixel contrast (edges assigned to their right/bottom endpoint). The overlay maps low values to cyan and high values to red. It is a descriptive grid, not learned saliency or object segmentation. Otsu maximizes between-class variance on rounded 8-bit luminance; ties use the lowest split and a uniform image returns null. Pixels at or below the split belong to the lower class. Balance is 1 - absolute half-mass difference / total darkness; a center pixel contributes equally to both halves, and empty mass returns null. Report schema 2 includes cell counts and metrics.

## Workspace geometry (v3)

Each viewport maintains an independent CSS-pixel transform. Zoom preserves the source point under the cursor and is bounded to 0.25–16 times fit scale. Region selection maps pointer coordinates to sampled image coordinates, orders corners, floors lower bounds, ceils upper bounds and clips to the image. Cropped RGBA is copied row by row; no overlay pixels enter the analysis. Report schema 3 adds regions with sampled bounds and metrics. View resize resets fit; loading a new image clears the previous ROI. No persistence is implemented yet.
