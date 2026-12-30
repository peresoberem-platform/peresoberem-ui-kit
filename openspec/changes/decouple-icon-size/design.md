# Design

## Context

IconButton, IconLink and IconBadge render IconSurfaceContent. Their common style recipe currently selects font size twice, once by host size and again in counted layout variants. Pagination also consumes these internal helpers.

## Goals / Non-Goals

Resolve glyph dimensions once for the three public components. Keep count plate typography and spacing under the existing layout recipe. Preserve Pagination's existing glyph sizing.

## Decisions

Use a shared prop type combining the existing named size union with number. Resolve the effective glyph size from iconSize ?? size, defaulting the host size to md as today. Use one table of pixel values for the named scale. Apply the result at the glyph span, where kit SVGs can inherit it via em. Keep overrides off the DOM root and count plate. This avoids duplicating count/size combinations across component recipes. Retain the existing inheritance path for internal callers that supply their own dimensions.

## Risks / Trade-offs

Counted layouts can widen or narrow as the default glyph changes. Preserve horizontal gap and padding. Measure the rendered SVG as well as the host, since flex shrink can otherwise hide an oversized glyph. Consumers who need the previous counted glyph dimensions can set iconSize to 40 on lg or 20 on the other sizes.
