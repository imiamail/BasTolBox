# Calculator acceptance vectors

Independent expected results for manual or future automated UI regression tests. These are not results of executing the production calculators.

| Test | Input | Expected |
|---|---|---|
| Metric conversion | 25.4 mm | 1 in |
| Metric conversion | 304.8 mm | 12 in |
| Feet conversion | 2 ft | 24 in |
| Fraction addition | 12 3/8 + 1/2 in | 12 7/8 in |
| Fraction rounding | 0.99 in, nearest 1/16 | 1 in |
| Fraction rounding | -0.01 in, nearest 1/16 | 0 in, no negative zero |
| Feet carry | 11.99 in, nearest 1/16 | 1 ft 0 in |
| Pythagoras | legs 3, 4 | 5 |
| Ideal offset spacing | rise 6 in, angle 30 degrees | 12 in |
| Ideal offset spacing | rise 6 in, angle 45 degrees | 8.485281374 in, nearest 1/16 = 8 1/2 in |
| Ideal offset shrink | rise 6 in, angle 30 degrees | 1.607695155 in, nearest 1/16 = 1 5/8 in |
| Rolling offset | perpendicular rises 3 and 4 in, 30 degrees | true rise 5 in, ideal spacing 10 in |
| Centreline arc | radius 12 in, 90 degrees | 6*pi in, approximately 18.84956 in |

Ideal geometry is not a manufacturer-specific bending instruction. Test empirical bender multiplier and shrink modes separately against the selected tool's published data. Check zero/negative rise, zero angle, empty input, nonfinite values, mixed fractions, and rounding across foot boundaries. Verify impossible kick geometry is rejected or explicitly explained rather than silently clamped. Compare diagrams and numeric results for the same inputs. Do not infer electrical code compliance from these geometry tests.

Static source inspection found the exact 25.4 conversion factor, fraction formatter, ideal offset multiplier 1/sin(angle), and ideal shrink factor tan(angle/2). Production execution and complete validation remain outstanding. No runtime changes.
