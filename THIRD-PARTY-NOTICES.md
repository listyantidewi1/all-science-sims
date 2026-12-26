# Third-party notices

All-Science Sims is licensed under the PolyForm Noncommercial License 1.0.0 (see [LICENSE](LICENSE)). The Python
interpreter used by the programming sims, and three of those sims, contain code adapted from the open-source projects
listed below, the built site contains a small helper from Vite, the microscope shows photographs by others, seven
space sims show pictures by NASA, and one sim shows volcanoes made from public height data and satellite pictures.
Those parts stay under their own licenses, which
are reproduced or linked here. All of these licenses allow use, modification and redistribution, including in commercial products, as long as
their notices are kept. They apply to the files named below in addition to LICENSE, and LICENSE does not restrict
any right that they grant for those parts.

| Component | Used in | License |
|---|---|---|
| [CPython 3.13](#1-cpython-313) | `src/lib/minipy.js`, `src/lib/minipy/`, `src/sims/computer-science/dictionary-lookup/sim.js` | Python Software Foundation License Version 2 |
| [Mersenne Twister (MT19937)](#2-mersenne-twister-mt19937) | `src/lib/minipy/random_mt.js` | BSD 3-Clause |
| [Arm Optimized Routines](#3-arm-optimized-routines) | `src/lib/minipy/arm-math.js`, `src/lib/minipy/arm-math-tables.js` | MIT |
| [fdlibm 5.3](#4-fdlibm-53) | `src/lib/minipy/fdlibm.js` | Sun Microsystems' permissive notice |
| [Unicode Character Database 15.1.0](#5-unicode-character-database-1510) | `src/lib/minipy/unidata.js`, `src/lib/minipy/uninames.js` | Unicode License V3 |
| [turtle.py](#6-turtlepy) | `src/sims/computer-science/turtle-graphics/sim.js` | zlib-style license (Gregor Lingl) |
| [matplotlib](#7-matplotlib) | `src/sims/computer-science/class-data-charts/sim.js` | Matplotlib License (PSF-based) |
| [Vite](#8-vite) | the built site only | MIT |
| [Microscope photographs](#9-microscope-photographs) | `src/sims/biology/microscope/photos/` | CC0 1.0; one picture CC BY 4.0 |
| [NASA pictures of the Earth, the Moon and the planets](#10-nasa-pictures-of-the-earth-the-moon-and-the-planets) | `day-and-night`, `earth-interior`, `earth-rotation-revolution`, `eclipses`, `moon-phases`, `seasons` and `solar-system` in `src/sims/earth-space/` | NASA images, generally not under copyright in the United States |
| [Heights and satellite pictures of six volcanoes](#11-heights-and-satellite-pictures-of-six-volcanoes) | `src/sims/earth-space/volcano-types/` | public data; the sources must be named |

---

## 1. CPython 3.13

minipy (`src/lib/minipy.js` and `src/lib/minipy/`) is a JavaScript reimplementation of part of the Python 3.13
language and standard library. To print exactly what `python3` prints, it reproduces CPython's error messages and
several of its algorithms. The following are ports of CPython source:

- list sorting (`sort.js`, from Objects/listobject.c);
- "Did you mean" suggestions (`suggest.js`, from Python/suggestions.c);
- syntax-error rendering (`synerr.js`, from Lib/traceback.py);
- `%` formatting and `str.format` (`numfmt.js` and `builtins.js`, from Objects/unicodeobject.c and Objects/stringlib/unicode_format.h);
- the `random` module algorithms (`random_mt.js`, from Lib/random.py and Modules/_randommodule.c);
- `statistics` and `strptime` (`modules.js`, from Lib/statistics.py and Lib/_strptime.py);
- `math.gamma` and `math.lgamma` (`crmath.js`, from Modules/mathmodule.c).

`pydocs.js`, `methoddocs.js` and `pydata.js` are generated from CPython 3.13: docstrings, signatures and public
names. The Dictionaries sim (`dictionary-lookup/sim.js`) models the slot probing of CPython's dict
(Objects/dictobject.c).

**Summary of changes (PSF License, clause 3):** the code was rewritten in JavaScript as a step-by-step interpreter
for the subset of Python taught in school. Classes, `with`, generators, decorators, async, bytes and complex numbers
are left out. Execution was changed to run one statement at a time, with snapshots of frames and variables, and a
step limit was added. Only the parts listed above were ported.

Copyright (c) 2001-2024 Python Software Foundation; All Rights Reserved.

The full CPython 3.13 license file, including the PSF License Agreement and the history of the software, is in
[licenses/CPython-3.13-LICENSE.txt](licenses/CPython-3.13-LICENSE.txt).

## 2. Mersenne Twister (MT19937)

`src/lib/minipy/random_mt.js` contains a JavaScript port of the MT19937 generator as used by CPython's `_random`
module. The original notice:

```
A C-program for MT19937, with initialization improved 2002/1/26.
Coded by Takuji Nishimura and Makoto Matsumoto.

Copyright (C) 1997 - 2002, Makoto Matsumoto and Takuji Nishimura,
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.

 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.

 3. The names of its contributors may not be used to endorse or promote
    products derived from this software without specific prior written
    permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED
TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## 3. Arm Optimized Routines

`src/lib/minipy/arm-math.js` (exp, exp2, log, log2 and pow) is a JavaScript port of Arm's Optimized Routines as
distributed in musl 1.2.5, and `src/lib/minipy/arm-math-tables.js` holds their data tables. Changes: rewritten in
JavaScript, with fused multiply-adds computed in software.

```
Copyright (c) 2018, Arm Limited.
Copyright (c) 2005-2020 Rich Felker, et al. (musl)

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## 4. fdlibm 5.3

`src/lib/minipy/fdlibm.js` (log10, expm1, log1p, sinh, cosh, tanh, asinh, acosh, atanh, erf and erfc) is a JavaScript
port of Sun Microsystems' [fdlibm](https://www.netlib.org/fdlibm/). Changes: rewritten in JavaScript; exp and log come
from section 3. The original notice:

```
Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.

Developed at SunSoft, a Sun Microsystems, Inc. business.
Permission to use, copy, modify, and distribute this
software is freely granted, provided that this notice
is preserved.
```

The notice of expm1 (s_expm1.c):

```
Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.

Permission to use, copy, modify, and distribute this
software is freely granted, provided that this notice
is preserved.
```

## 5. Unicode Character Database 15.1.0

`src/lib/minipy/unidata.js` (character properties and case mappings) and `src/lib/minipy/uninames.js` (character
names for `\N{...}` escapes) are generated from the Unicode Character Database 15.1.0, as shipped in CPython 3.13's
`unicodedata`, and from NameAliases.txt, by `scripts/gen-minipy-unicode.py`.

```
UNICODE LICENSE V3

COPYRIGHT AND PERMISSION NOTICE

Copyright © 1991-2023 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY
DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a
copy of data files and any associated documentation (the "Data Files") or
software and any associated documentation (the "Software") to deal in the
Data Files or Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, and/or sell
copies of the Data Files or Software, and to permit persons to whom the
Data Files or Software are furnished to do so, provided that either (a)
this copyright and permission notice appear with all copies of the Data
Files or Software, or (b) this copyright and permission notice appear in
associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall
not be used in advertising or otherwise to promote the sale, use or other
dealings in these Data Files or Software without prior written
authorization of the copyright holder.
```

## 6. turtle.py

The `turtle` module of the Turtle Graphics sim (`src/sims/computer-science/turtle-graphics/sim.js`) is an altered
version: a JavaScript port of CPython 3.13's Lib/turtle.py. It covers the turtle's position, heading, pen, circle,
colour and error behaviour, and draws on a canvas instead of Tkinter. It is not the original software. The original
notice:

```
turtle.py: a Tkinter based turtle graphics module for Python
Version 1.1b - 4. 5. 2009

Copyright (C) 2006 - 2010  Gregor Lingl
email: glingl@aon.at

This software is provided 'as-is', without any express or implied
warranty.  In no event will the authors be held liable for any damages
arising from the use of this software.

Permission is granted to anyone to use this software for any purpose,
including commercial applications, and to alter it and redistribute it
freely, subject to the following restrictions:

1. The origin of this software must not be misrepresented; you must not
   claim that you wrote the original software. If you use this software
   in a product, an acknowledgment in the product documentation would be
   appreciated but is not required.
2. Altered source versions must be plainly marked as such, and must not be
   misrepresented as being the original software.
3. This notice may not be removed or altered from any source distribution.
```

## 7. matplotlib

The Charts from Class Data sim (`src/sims/computer-science/class-data-charts/sim.js`) contains a small JavaScript
version of `matplotlib.pyplot`, so that the charts match what matplotlib 3.11 draws. It follows matplotlib's
behaviour for:

- the tab10 colour cycle and named colours;
- automatic axis limits and margins;
- MaxNLocator tick placement and ScalarFormatter tick labels;
- `legend(loc="best")` placement;
- argument checks and error messages.

**Summary of changes (Matplotlib License, clause 3):** only that subset was reimplemented in JavaScript, and it draws
on an HTML canvas instead of using matplotlib's backends. Copyright (c) 2012- Matplotlib Development Team; All Rights
Reserved. The Matplotlib License Agreement is in [licenses/matplotlib-LICENSE.txt](licenses/matplotlib-LICENSE.txt).

## 8. Vite

The build adds a small helper from [Vite](https://vite.dev/) to the site's main script. It loads a page's files on
demand. No source file in this repository contains it.

```
MIT License

Copyright (c) 2019-present, VoidZero Inc. and Vite contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 9. Microscope photographs

The pictures in `src/sims/biology/microscope/photos/` were made from these photographs. They were cropped, resized and
colour-corrected, their backgrounds were removed or evened out, and some were joined into larger sheets. `letter-e.webp`
and `paper.webp` are not photographs; they were computed for this project.

| Files | Source | Licence |
| --- | --- | --- |
| `onion.webp`, `onion-1000.webp`, `stem.webp`, `stem-400.webp`, `stem-1000.webp`, `blood.webp`, `white-cells.webp`, `mitosis-40.webp`, `mitosis-100.webp`, `mitosis-400.webp`, `leaf-40.webp`, `leaf-100.webp`, `leaf-400.webp`, `stomata-100.webp`, `stomata-400.webp`, `mstem-40.webp`, `mstem-100.webp`, `mstem-400.webp`, `droot-40.webp`, `droot-100.webp`, `droot-400.webp`, `mroot-40.webp`, `mroot-100.webp`, `mroot-400.webp`, `woody-40.webp`, `woody-100.webp`, `skel-100.webp`, `skel-200.webp`, `cardiac-100.webp`, `cardiac-400.webp`, `smooth-100.webp`, `smooth-400.webp`, `bone-40.webp`, `bone-100.webp`, `bone-400.webp`, `cart-100.webp`, `cart-200.webp`, `trachea-100.webp`, `trachea-200.webp`, `neuron-100.webp`, `neuron-400.webp`, `adipose-400.webp` | [Berkshire Community College Bioscience Image Library](https://www.flickr.com/photos/146824358@N03/) (Flickr photos 23581053848, 34886440510, 36762516673, 36198193464, 36198182664, 36176478164, 34810756046, 37033388255, 34877702935, 35716063792, 35716061792, 35613585260, 35613584240, 35613584780, 34027498654, 34745602191, 34831464626, 35124896436, 35914298073, 40153600100, 28089114338, 27187637567, 41931906821, 41894248681, 40087100000, 39978304590, 41068141944, 39978305670, 40958872915, 40958873155, 41783110841, 41783111911, 41850849912, 41850850692, 41066513194 via Wikimedia Commons; cropped, white-balanced, and selected low-power textures seamlessly tiled) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `bacteria-gram.webp` | [Gram stain of Streptococcus pneumoniae](https://commons.wikimedia.org/wiki/File:Gram_stain_of_Streptococcus_pneumoniae.jpg) by Arnold Kaufman, U.S. Centers for Disease Control and Prevention Public Health Image Library ([PHIL #21340](https://phil.cdc.gov/Details.aspx?pid=21340)); white-balanced and seamlessly tiled | Public Domain / [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `paramecium1.webp` to `paramecium5.webp`, `big-ciliate.webp`, `debris.webp` | "someplant", iNaturalist, [observation 364732846](https://www.inaturalist.org/observations/364732846) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `spirogyra.webp`, `euglena.webp`, `amoeba.webp`, `pinnularia.webp`, `hydra.webp`, `rotifer.webp`, `keratella.webp` | "someplant", iNaturalist, observations [178227504](https://www.inaturalist.org/observations/178227504), [364765476](https://www.inaturalist.org/observations/364765476), [238126603](https://www.inaturalist.org/observations/238126603), [264052114](https://www.inaturalist.org/observations/264052114), [280260657](https://www.inaturalist.org/observations/280260657), [289130532](https://www.inaturalist.org/observations/289130532) and [349401742](https://www.inaturalist.org/observations/349401742) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `cheek.webp` | [Human epithelial cells stained with methylene blue dye](https://commons.wikimedia.org/wiki/File:Human_epithelial_cells_stained_with_methylene_blue_dye.jpg) by Daliasalloum, Wikimedia Commons; three cells were cut out of the background | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

## 10. NASA pictures of the Earth, the Moon and the planets

NASA images are generally not under copyright in the United States, and NASA asks to be named as the source
([NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)). NASA does not call them public domain. It allows
educational and factual use; commercial use must not suggest that NASA endorses a product. NASA does not endorse this project.

| Files | Made from | Changes |
| --- | --- | --- |
| `day-and-night/earth.webp`, `earth-rotation-revolution/earth.webp`, `seasons/earth.webp`, `earth-interior/globe.webp`, the Earth in `moon-phases/above.webp` | [Blue Marble Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/), September 2004: Reto Stöckli, NASA Earth Observatory (NASA Goddard Space Flight Center) | smaller and brighter; in `earth-interior` drawn as a ball and cut open |
| `day-and-night/night.webp`, `earth-rotation-revolution/night.webp`, `seasons/night.webp` | [Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/): NASA Earth Observatory | smaller |
| `moon-phases/moon.webp`, the Moon in `moon-phases/above.webp` | [CGI Moon Kit](https://science.nasa.gov/svs/cgi-moon-kit/): NASA's Scientific Visualization Studio, Ernie Wright (USRA) and Noah Petro (NASA/GSFC), with data from the camera LROC of the Lunar Reconnaissance Orbiter (Arizona State University) | more contrast |
| `moon-phases/relief.webp` | the height map of the same kit, with data from the instrument LOLA of the Lunar Reconnaissance Orbiter | slopes computed from the heights |
| `eclipses/earth.webp` | [Blue Marble Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/): Reto Stöckli, NASA Earth Observatory (NASA Goddard Space Flight Center) | smaller |
| `eclipses/moon.webp` | [CGI Moon Kit](https://science.nasa.gov/svs/cgi-moon-kit/): NASA's Scientific Visualization Studio, Ernie Wright (USRA) and Noah Petro (NASA/GSFC), with data of the Lunar Reconnaissance Orbiter | smaller |
| `solar-system/planets.webp`, Mercury | [PIA15162](https://images.nasa.gov/details/PIA15162): NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington | cut out, smaller |
| the same file, Venus | [PIA23791](https://images.nasa.gov/details/PIA23791): NASA/JPL-Caltech | right half, cut out, smaller, more contrast |
| the same file, Earth | [DSCOVR EPIC, 18 April 2016](https://epic.gsfc.nasa.gov/?date=2016-04-18): NASA EPIC Team | cut out, smaller |
| the same file, Mars | [PIA00407](https://images.nasa.gov/details/PIA00407): NASA/JPL/USGS | cut out, smaller |
| the same file, Jupiter | [PIA02873](https://images.nasa.gov/details/PIA02873): NASA/JPL/University of Arizona | cut out, smaller |
| the same file, Saturn | [PIA11141](https://images.nasa.gov/details/PIA11141): NASA/JPL/Space Science Institute | cut out, smaller |
| the same file, Uranus | [PIA18182](https://images.nasa.gov/details/PIA18182): NASA/JPL-Caltech | cut out, smaller |
| the same file, Neptune | [PIA01492](https://images.nasa.gov/details/PIA01492): NASA/JPL | cut out, smaller |
| the same file, Pluto | [PIA19857](https://images.nasa.gov/details/PIA19857): NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute | cut out, smaller |

## 11. Heights and satellite pictures of six volcanoes

The six pictures in `src/sims/earth-space/volcano-types/` (`anak.webp`, `mauna.webp`, `merapi.webp`, `paricutin.webp`,
`tambora.webp`, `toba.webp`) and the side views in `profiles.js` were made for this project from the data below. The sea and
the lake got one even colour, the two small cones a fine grain, and the colours of Paricutín were corrected.

- **Heights**: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), with the
  [attribution that this data set asks for](https://github.com/tilezen/joerd/blob/master/docs/attribution.md):
  United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey;
  Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration;
  Mexico terrain data source: INEGI, Continental relief, 2016.
- **Colours**: Landsat WELD true-colour pictures of 1999 to 2001. We acknowledge the use of imagery provided by services from
  NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS)
  ([data use guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance)).

---

The other pictures in the sims (`.webp` files that are not listed in sections 9 to 11) were rendered for this project.
