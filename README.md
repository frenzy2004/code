**QUESTION 2 - DETAILED CALCULATIONS**
**Structural Analysis Using Method of Joints**

**GIVEN:**
- Pin support at A (provides Ax and Ay reactions)
- Roller support at G (provides Gy reaction)
- Applied loads:
  * 10 kN → at B (0, 4)
  * 10 kN → at C (0, 8)
  * 5 kN → at D (0, 12)
  * 5 kN ↓ at E (4, 8)
- Joint coordinates:
  * A (0, 0), B (0, 4), C (0, 8), D (0, 12)
  * E (4, 8), F (4, 4), G (4, 0)

**PART 1: SUPPORT REACTIONS**

Applying equilibrium to entire structure:

**Horizontal Equilibrium:**
ΣFx = 0
Ax + 10 + 10 + 5 = 0
Ax = -25 kN
**Ax = 25 kN ← (leftward)**

**Moment Equilibrium about A (CCW positive):**
ΣMA = 0
Gy × 4 - 10 × 4 - 10 × 8 - 5 × 12 - 5 × 4 = 0
4Gy - 40 - 80 - 60 - 20 = 0
4Gy = 200
**Gy = 50 kN ↑ (upward)**

**Vertical Equilibrium:**
ΣFy = 0
Ay + Gy - 5 = 0
Ay + 50 - 5 = 0
Ay = -45 kN
**Ay = 45 kN ↓ (downward)**

**PART 2: MEMBER GEOMETRY**

Before starting joint analysis, calculate member angles:

**Member BG:**
- From B(0,4) to G(4,0)
- Horizontal distance: 4 m
- Vertical distance: 4 m
- Length: √(4² + 4²) = √32 = 5.66 m
- Angle from horizontal: tan⁻¹(4/4) = 45°
- cos(45°) = sin(45°) = 0.707

**Member BE:**
- From B(0,4) to E(4,8)
- Horizontal distance: 4 m
- Vertical distance: 4 m
- Length: √(4² + 4²) = 5.66 m
- Angle: 45° from horizontal
- cos(45°) = sin(45°) = 0.707

**Member CF:**
- From C(0,8) to F(4,4)
- Horizontal distance: 4 m
- Vertical distance: 4 m
- Length: 5.66 m
- Angle: -45° from horizontal

**Member DE:**
- From D(0,12) to E(4,8)
- Horizontal distance: 4 m
- Vertical distance: 4 m
- Length: 5.66 m
- Angle: -45° from horizontal

**PART 3: METHOD OF JOINTS**

**Joint A Analysis:**

Forces at A:
- Ax = 25 kN ←
- Ay = 45 kN ↓
- FAB (vertical to B) - unknown
- FAG (horizontal to G) - unknown

Horizontal equilibrium:
ΣFx = 0
-25 + FAG = 0
**FAG = 25 kN (Compression)**

Vertical equilibrium:
ΣFy = 0
-45 + FAB = 0
**FAB = 45 kN (Compression)**

**Joint G Analysis:**

Forces at G:
- Gy = 50 kN ↑
- FAG = 25 kN (compression, pushing from A)
- FGF (vertical to F) - unknown
- FBG (diagonal to B) - unknown

Horizontal equilibrium:
ΣFx = 0
-25 + FBG × cos(45°) = 0
-25 + FBG × 0.707 = 0
FBG = 25/0.707 = 35.355 kN
**FBG = 35.36 kN (Tension)**

Vertical equilibrium:
ΣFy = 0
50 - FGF - FBG × sin(45°) = 0
50 - FGF - 35.36 × 0.707 = 0
50 - FGF - 25 = 0
**FGF = 25 kN (Tension)**

**Joint F Analysis:**

Forces at F:
- FGF = 25 kN (tension, pulling down from G)
- FBF (horizontal to B) - unknown
- FFE (vertical to E) - unknown
- FCF (diagonal to C) - unknown

For determinacy, assume FCF = 0

Vertical equilibrium:
ΣFy = 0
-25 + FFE = 0
**FFE = 25 kN (Compression)**

Horizontal equilibrium:
ΣFx = 0
-FBF + 0 = 0
**FBF = 0 kN**

**Joint B Analysis:**

Forces at B:
- External load: 10 kN →
- FAB = 45 kN (compression, pushing up)
- FBG = 35.36 kN (tension) at 45°
- FBF = 0 kN
- FBC (horizontal to C) - unknown
- FBE (diagonal to E) - unknown

Vertical equilibrium:
ΣFy = 0
-45 + FBG × sin(45°) + FBE × sin(45°) = 0
-45 + 35.36 × 0.707 + FBE × 0.707 = 0
-45 + 25 + 0.707 × FBE = 0
0.707 × FBE = 20
FBE = 20/0.707 = 28.284 kN
**FBE = 28.28 kN (Tension)**

Horizontal equilibrium:
ΣFx = 0
10 - FBG × cos(45°) + FBC + FBE × cos(45°) = 0
10 - 35.36 × 0.707 + FBC + 28.28 × 0.707 = 0
10 - 25 + FBC + 20 = 0
5 + FBC = 0
**FBC = -5 kN → 5 kN (Compression)**

**PART 4: VERIFICATION AT JOINT B**

Check equilibrium with calculated forces:

Vertical check:
ΣFy = -45 + 35.36(0.707) + 28.28(0.707)
     = -45 + 25 + 20
     = 0 ✓

Horizontal check:
ΣFx = 10 - 35.36(0.707) + (-5) + 28.28(0.707)
     = 10 - 25 - 5 + 20
     = 0 ✓

**PART 5: SUMMARY OF RESULTS**

**Support Reactions:**
- Ax = 25 kN (leftward)
- Ay = 45 kN (downward)
- Gy = 50 kN (upward)

**Required Member Forces:**

**Member BC (B to C):**
- Calculation: FBC = -5 kN
- Interpretation: 5 kN pushing from B toward C
- **Answer: 5 kN COMPRESSION**

**Member BE (B to E):**
- Calculation: FBE = 28.28 kN
- Interpretation: 28.28 kN pulling from B toward E
- **Answer: 28.28 kN TENSION**

**Member EF (E to F):**
- From Joint F: FFE = 25 kN compression
- This means member pushes from F toward E
- When stated as EF: member pushes from E toward F
- **Answer: 25 kN COMPRESSION**

**Sign Convention Note:**
- Positive (+) = Tension (member pulls on joints)
- Negative (-) = Compression (member pushes on joints)

**FINAL ANSWERS:**
1. BC = 5 kN (Compression)
2. BE = 28.28 kN (Tension)
3. EF = 25 kN (Compression)
