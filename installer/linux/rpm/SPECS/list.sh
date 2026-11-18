#!/bin/bash
# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-License-Identifier: GPL-2.0-or-later

ls -1 ../../../../libsmi/mibs/* | grep -v "\.\." | grep -v "Makefile" | grep -v "^$" | sed -e 's/^/%prefix\/share\/apps\/snmpb\/mibs\//g' >> list
ls -1 ../../../../libsmi/pibs/* | grep -v "\.\." | grep -v "Makefile" | grep -v "^$" | sed -e 's/^/%prefix\/share\/apps\/snmpb\/pibs\//g' >> list

