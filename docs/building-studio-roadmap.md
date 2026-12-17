# MyBAS Building Studio roadmap

## Product direction
A beginner-friendly, premium, multilingual local-first 3D workspace for apprentices and professional electrical/BAS/HVAC installers. Keep the separate electrical/controls learning lab and existing tools intact. Educational and conceptual outputs are not engineered construction drawings.

## Six connected modules
- LiDAR Scanner: future native capture or import of compatible scans. Do not claim web camera access provides LiDAR depth. Assess native iOS RoomPlan/ARKit and device support before implementation; provide non-LiDAR alternatives and explicit user consent for sensitive site plans.
- 3D Building Studio: parametric building, 1–20 floors initially, live dimensions, floor selection, cutaways and future editable rooms.
- Blueprint Import: local PNG/JPEG, calibrated manual traces; future PDF/CAD and suggested geometry recognition with user verification.
- Installation Designer: future floor-specific routes, conduit, cable tray, cables, device positions, connections and explicit installation rules.
- Material Estimator: future quantities and model-based lengths, separate from actual procurement and code compliance.
- Collision Detection: future geometry intersections and clearance warnings; distinguish simple geometric checks from engineering approval.

## Shared geometry contract (implemented initial format)
JSON format mybas-building-geometry, version 1, units m. building fields floors, buildingWidth, buildingDepth, floorHeight. levels array contains floor (1-based) and walls (array of two-point line segments in centred horizontal x/z coordinates in metres). Bounds, file size, finite values, floor uniqueness and segment lengths are validated. Import replaces current plans after confirmation if present. Export excludes raster images, ownership tokens and user names. Geometry itself can still be confidential.
Future versioned adapters can convert native scans, blueprint geometry or manually authored data into this coordinate system after reviewing scale, alignment and uncertainty. Do not silently infer missing dimensions.
Future schema evolution should include openings, rooms, wall height/thickness, source provenance, confidence, services and route objects with migrations. Keep raw scans local by default, with deliberate sharing only. 
