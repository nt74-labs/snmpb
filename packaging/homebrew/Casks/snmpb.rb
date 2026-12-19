# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
# Homebrew cask for SnmpB — lives in a tap repo (e.g. github.com/nt74/homebrew-tap
# at Casks/snmpb.rb) until the repository is public. A notarized build is
# required before a cask can pass Gatekeeper; see docs/release.md.
#
# The URL must be publicly downloadable: release assets of a private repository
# need authentication, so no cask can serve them.
#
# Verify style with (inside the tap):  brew style nt74/tap
# Full audit:                          brew audit --cask --online nt74/tap/snmpb
# Test install:                        brew install --cask nt74/tap/snmpb

cask "snmpb" do
  version "2.0.1"
  sha256 "eaea1b56eae875ffb59aff2c5c03f19d87b4c859ac5ec7c5ffd6919d7ced3f31"

  # The CI macOS runner is Apple Silicon today, so only the arm64 DMG is
  # published (SnmpB-<version>-macos-<arch>.dmg, SnmpBPackaging.cmake).
  # When an x86_64 DMG ships, reintroduce on_arm/on_intel blocks with a
  # shared arch variable for the URL (official cask style).
  url "https://github.com/nt74-labs/snmpb/releases/download/v#{version}/SnmpB-#{version}-macos-arm64.dmg"
  name "SnmpB"
  desc "SNMP browser and MIB editor"
  homepage "https://github.com/nt74-labs/snmpb"

  # Ad-hoc signed on purpose (no signing certificate yet). Homebrew applies
  # quarantine to cask downloads, so Gatekeeper will reject this unsigned
  # build until it is notarized; distribute the DMG directly in the meantime.
  # See docs/release.md.
  depends_on macos: :monterey

  # The bundle name is lowercase by design (CPack/productbuild output).
  app "snmpb.app"

  zap trash: [
    "~/Library/Application Support/SnmpB",
    "~/Library/Caches/SnmpB",
    "~/Library/Caches/SnmpB/SnmpB",
    "~/Library/Logs/snmpb-*.log",
    "~/Library/Preferences/org.snmpb.SnmpB.plist",
    "~/Library/Saved Application State/org.snmpb.SnmpB.savedState",
  ]
end
