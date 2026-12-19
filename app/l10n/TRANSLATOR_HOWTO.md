<!-- SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur -->
<!-- SPDX-License-Identifier: GPL-2.0-or-later -->
# How to localize SnmpB to your language

This project is written using the [Qt][] GUI toolkit, and uses
[its excellent support][Qt i18n] for internationalization.

As a translator, you will need a program called [Qt Linguist][]
(or anything else, as long as it understands the TS XML format).

Take the template file **`snmpb_strings.ts`**, open it in Linguist,
do the work, fill out the strings; then **save that file
as `snmpb.aa_BB.ts`** where aa_BB is your target locale identifier
(composed of ISO 639-1 two-letter language code, underscore, then
ISO-3166-1 two-letter country code).

To test: put the translation file under app/l10n, and build project.
Afterwards, run snmpb with the `SNMPB_LANG=aa_BB` environment variable set.
English is the default when no language is stored; without `SNMPB_LANG` and
with no stored choice no translation loads, whatever the system locale is.
The non-English catalogs shipped in this repository are machine-drafted;
review them before relying on them in production.

Inside the application the same choice is available under
**Settings -> Language**. Picking an entry asks for confirmation, stores
it in the settings and restarts the application into the new language;
a stored choice wins over `SNMPB_LANG`, so clear it (pick English, or
remove the `app/language` key) when a catalog test with the environment
variable misbehaves.

Lastly, send your contribution to the maintainers for inclusion
(see CONTRIBUTING.md at the repository root).
Feel free to credit yourself as the translator in the About window.

Thanks in advance!

[Qt]: https://www.qt.io
[Qt i18n]: https://doc.qt.io/qt-6/internationalization.html
[Qt Linguist]: https://doc.qt.io/qt-6/qtlinguist-index.html
