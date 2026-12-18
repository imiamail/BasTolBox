# Image asset QA — 2026-12-17

Static scan of literal img tags in main HTML sources (not runtime-generated images).

| File | Source characters | Literal img tags | Inline data URIs | Missing alt attribute |
|---|---:|---:|---:|---:|
| index.html | 1825846 | 8 | 4 | 0 |
| hvac-academy.html | 2310 | 1 | 0 | 0 |
| professional.html | 18112 | 0 | 0 | 0 |
| learning-studio.html | 2866 | 0 | 0 | 0 |

Index inline URI lengths: 3083, 497276, 1069, 1069 characters. Two literal image tags declare lazy loading. No repeated non-data quoted src values found within these individual files. This is not a visual duplicate audit; dynamic images, CSS backgrounds, and equivalent images under different URLs are not covered.

Recommended next steps: inventory rendered imagery by section; distinguish repeated educational equipment illustrations from decorative photos; retain distinct decorative photography; verify licensing in Sources & References; externalize large inline images only with visual parity and offline cache coverage; measure compressed transfer size and loading performance before and after. Preserve meaningful alt text and dimensions. Avoid lazy loading the primary above-the-fold image without measurement.

No production assets or runtime code changed.
