# Commercial Licensing

All-Science Sims is free for **non-commercial** use under the
[PolyForm Noncommercial License 1.0.0](LICENSE). Students, teachers,
schools, universities, charities, public research bodies, government
institutions, and hobbyists can use, copy, modify, translate, and share
the simulations at no cost, provided they keep the required copyright
notice and a copy of (or link to) the license.

**Commercial use is not covered by the public license.** If you want to
use any part of this project in a commercial product or service, you
need a separate written license from the copyright holder.

## What counts as commercial use

Examples of use that requires a commercial license:

- Embedding or self-hosting the simulations in a paid product, a
  subscription platform, a freemium app, or a service that generates
  revenue (including through advertising).
- Adapting, translating, re-skinning, or bundling the simulations for
  sale or as part of a sold offering.
- Use by a for-profit company for its customers, employees, or
  marketing.
- Offering the simulations, modified or not, as part of paid
  consulting, tutoring, or courseware.

Examples of use that stays free under the public license:

- A teacher using or modifying a sim in class, including at a private
  school, so long as the school itself is an educational institution.
- A student, researcher, or hobbyist studying or extending the code.
- A non-profit, charity, or government body hosting the sims for the
  public.

If you are unsure which side of the line you are on, ask. A quick
email costs nothing.

## How to obtain a commercial license

Email **listyantidewi@gmail.com** with the subject line
`Commercial license: All-Science Sims` and include:

1. Who you are (company name, website, country of registration).
2. Which simulations you want to use (names from the
   [catalog](README.md#catalog)), or whether you want the whole
   collection.
3. How you will use them (hosting, adaptation, translation,
   distribution channel, paid or free tier).
4. The size of the audience (current and expected users or seats)
   and the pricing of the product the sims will be part of.

You will receive a quote and a draft agreement. Pricing is set per
request, based on the number of simulations, the scope of use, and the
size of the audience.

## Standard commercial terms

Every commercial license is **non-exclusive**: the copyright holder
remains free to license the same simulations to others and to keep
publishing them here. Beyond that, a typical agreement includes:

- **Scope**: the named simulations, for the named product or platform,
  including the right to self-host, adapt the interface, and translate.
- **Term and fee**: usually an annual fee, renewable, with the license
  ending if payment stops. One-time or revenue-share arrangements can
  be discussed.
- **Attribution**: a visible credit to All-Science Sims with a link to
  this repository on or near each adapted simulation, and the required
  copyright notice retained in the source.
- **No sublicensing**: the licensee may not pass the simulations on to
  third parties under their own license.
- **Grant-back**: translations, bug fixes, and improvements made to the
  licensed simulations may be merged back into this project under its
  public license, so the free version keeps improving.
- **No implied endorsement**: the licensee may not use the copyright
  holder's name to suggest endorsement of their product without
  separate permission.
- **Ownership**: the copyright holder keeps all rights in the original
  simulations; the licensee owns only its own original additions.

These are starting points, not a take-it-or-leave-it list. The final
agreement is negotiated per licensee.

## Authorship and third-party materials

All simulations, artwork, interface text, translations, and model data
in this repository are original work by the copyright holder, with three
exceptions.

The Docker and nginx setup (`Dockerfile`, `docker-compose.yml`,
`nginx.conf`, `.dockerignore`, and one line in `vite.config.js`) was
contributed by [yys-4](https://github.com/yys-4) in May 2026, before
this project had terms for contributions. Commercial licenses do not
cover it unless yys-4 has agreed in writing. The simulations do not
depend on it.

The Python interpreter used by the programming sims
(`src/lib/minipy.js` and `src/lib/minipy/`) and three of those sims
(Turtle Graphics, Charts from Class Data, Dictionaries: Keys and
Values) contain code adapted from CPython, Arm's Optimized Routines,
Sun's fdlibm, the Mersenne Twister, the Unicode Character Database,
turtle.py and matplotlib. Those parts stay under their own open-source
licenses (PSF, MIT, Sun's permissive notice, BSD, Unicode, zlib-style,
Matplotlib). All of these licenses allow commercial use as long as
their notices are kept. A commercial license covers the copyright
holder's own work and cannot change those terms. See
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the files and
texts.

Some sims quote public-domain texts or use published numbers, in which
the copyright holder claims no rights. Markov Chain Text Generator
includes Shakespeare's Sonnet 18, the opening of *Alice's Adventures in
Wonderland* and traditional Indonesian proverbs. Anscombe's Quartet uses
the data Francis Anscombe published in 1973. Many sims use physical
constants and other published figures.

The build tools are Vite (MIT) and linkedom (ISC). Their dependencies are
under permissive licenses, except lightningcss (MPL-2.0), which Vite uses
to process the CSS. The only part of these tools in the built site is
Vite's small helper for loading files.
