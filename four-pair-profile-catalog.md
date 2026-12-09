# The seven surviving completed four-pair profiles

AI-assisted exact research note; not peer reviewed. A completed profile takes at least one triple from each of ten complementary pairs. Exactly four are doubled. This catalog lists the orbits that pass the connected-odd-link and 2-vertex-connected permitted-transition tests of [Guarded transition cuts](guarded-transition-cuts.md). These are necessary tests, not existence certificates for plane colorings.

| Profile | Orbit size | Representative faces | Degree-two labels and their two guards |
|---|---:|---|---|
| P1 | 720 | 123 124 125 126 134 136 234 235 236 246 256 346 356 456 | 2: 3,4; 6: 1,4 |
| P2 | 720 | 123 124 125 126 134 135 136 234 235 236 256 346 356 456 | 1: 5,6; 2: 3,4 |
| P3 | 360 | 123 124 125 134 136 146 234 236 246 256 345 346 356 456 | 6: 1,2 |
| P4 | 360 | 123 124 125 134 135 136 146 234 236 256 345 346 356 456 | 1: 5,6; 6: 1,2 |
| P5 | 180 | 123 124 125 126 134 136 146 156 234 236 246 256 356 456 | 5: 3,4; 6: 3,4 |
| P6 | 360 | 123 124 125 126 134 135 136 146 156 234 236 256 356 456 | 5: 2,3; 6: 1,4 |
| P7 | 180 | 123 124 125 126 134 136 145 156 234 235 246 256 356 456 | 5: 1,2; 6: 1,2 |

The [orbit verifier](verify_four_pair_profile_catalog.py) extends the earlier exact enumeration to these seven orbits. Run it alongside [the previously published guarded-palette checker](verify_guarded_palette_cuts.py). The orbit sizes sum to 2,880, and the explicit orbit-union equality verifies the catalog without depending on a list order.
