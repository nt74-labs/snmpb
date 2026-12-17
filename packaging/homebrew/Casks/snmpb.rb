# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
# Homebrew cask for SnmpB — lives in a tap repo (e.g. github.com/nt74/homebrew-tap
# at Casks/snmpb.rb) until the stable 2.0.0 is published and the repository is
# public, at which point this file is the base for the PR to homebrew/cask.
#
# The URL must be publicly downloadable: release assets of a private repository
# need authentication, so no cask can serve them.
#
# Verify style with (inside the tap):  brew style nt74/tap
# Full audit:                          brew audit --cask --online nt74/tap/snmpb
# Test install:                        brew install --cask nt74/tap/snmpb

cask "snmpb" do
  version "2.0.0"
  sha256 "cbca6e4a08b1f9dd54929dfde48379ddbb74a797a0d322232ee2426067478e11"

  # The CI macOS runner is Apple Silicon today, so only the arm64 DMG is
  # published (SnmpB-<version>-macos-<arch>.dmg, SnmpBPackaging.cmake).
  # When an x86_64 DMG ships, reintroduce on_arm/on_intel blocks with a
  # shared arch variable for the URL (official cask style).
  url "https://github.com/nt74-labs/snmpb/releases/download/v#{version}/SnmpB-#{version}-macos-arm64.dmg"
  name "SnmpB"
  desc "SNMP browser and MIB editor"
  homepage "https://github.com/nt74-labs/snmpb"

  # Ad-hoc signed on purpose (no signing certificate yet). A Homebrew
  # install never receives the quarantine attribute -- curl does not set
  # it -- so Gatekeeper is not engaged and the app opens cleanly.
  # Browsers still trigger the "damaged" dialog for the same DMG until a
  # Developer ID signature exists; see docs/release.md.

  livecheck do
    url "https://github.com/nt74-labs/snmpb/releases"
    regex(/SnmpB[._-]v?(\d+(?:\.\d+)+)[._-]macos[._-]/i)
    strategy :github_releases
  end

  depends_on :macos # Qt 6.12 target requires macOS 11+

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
