# Volume IV · Candidate measurements

Before commissioning references, compare these existing meshes with the required view. The first ten rows cover the nine records in the [Phase 3 comparison](candidate-review.html). The ground uses two files. Additional rows support comparison with Chibi and the web.

## Method

Blender 5.2.5 LTS imported each GLB into a separate empty scene with automatic script execution disabled. For each mesh with materials visible to the renderer, transform its base vertices by the object world matrix and subtract the minimum from the maximum on each axis. Exclude the material-free Icosphere helpers. These are undeformed spans in Blender units, before game wrappers, animation or placement overrides. They measure the entire silhouette, including wings and hair. Use the corresponding catalogue ID for the exact runtime path.

| Record | GLB | X | Y | Z |
|---|---|---:|---:|---:|
| cast.pip | pip.glb | 63.4129 | 35.5865 | 61.4944 |
| world.woodland | distant_trunk_b.glb | 10.835 | 7.5354 | 39.5613 |
| world.forest_floor | moss_terrain.glb | 6.2 | 6.2 | 1.4099 |
| world.forest_floor | river_pebble.glb | 1.28 | 0.96 | 0.5279 |
| world.grass | bank_satin_grass.glb | 0.4783 | 0.4595 | 0.452 |
| world.clover | bank_clover.glb | 0.4904 | 0.5455 | 0.5706 |
| world.leaf_shelter | leaf_shelter.glb | 8.9139 | 10.7977 | 5.6146 |
| world.moss | moss_pillow.glb | 0.8815 | 0.6781 | 0.2036 |
| world.root | moss_root_arch.glb | 10.565 | 1.9662 | 4.9886 |
| world.web | dew_web.glb | 1.8259 | 0.1691 | 0.4224 |
| cast.chibi | chibi_runner.glb | 0.6289 | 0.5201 | 1.3347 |
| cast.spider | dew_spider.glb | 0.4144 | 0.368 | 0.1825 |
| world.dipper | dew_shell.glb | 0.44 | 0.4333 | 0.14 |
| world.leaf_drops | dew_drop.glb | 0.2705 | 0.2708 | 0.394 |

## What to check in context

- **Pip and Chibi.** The existing fairy scene applies a 0.01 wrapper scale. The raw mesh spans cannot establish standing height. Align soles and crown in the same neutral pose, then verify 4 cm for Pip and 5 cm for Chibi. Check wing silhouette and seated eyelines separately.
- **Forest and ground.** Compare canopy gaps in Study 022 with the low reverse in 024 B. A trunk, ground tile and pebble do not settle density. Test grass and moss around the route with the miniature eye at 3.75 cm.
- **Leaves.** Measure the clover underside at 11 cm above moss. Leave the hiding leaf independent so Pip’s wings still peek out while the web stays visible.
- **Root.** Keep the local rise at 18 cm and knot 58 cm above the landing. Check the hand grip before shrinking and the silhouette from below. A uniform resize of the arch cannot establish both contacts.
- **Web.** For a metre-based test scene, 0.07 ÷ 1.8259 gives a starting uniform scale of about 0.0383 for the complete web and drops. Measure the actual thread frame after placement. Keep Pip’s 4 cm reach, the spider’s foreleg and drop contact in frame.

These checks remain open for the blockout. The later Phase 3 review adds isolated diagnostic renders. No source models were changed.
