# Keyboard-only audit

Phase 6 requires every dialog to be operable without a mouse, because the three
latent defects in the profile dialog were invisible to click testing: a skipped
Tab stop, a mnemonic pointing at nothing, and a default button that was not the
obvious one all look fine in a screenshot.

The audit is a script, not a checklist. It starts the application with a focus
trace enabled, opens each dialog from the keyboard, walks it with Tab, closes it
with Escape, and then compares what received focus against the dialog's own
`.ui` form.

## The harness

```bash
# on the machine with the display; the app must own the ports
systemctl --user stop snmpb 2>/dev/null; sudo systemctl stop snmpb
DISPLAY=:99 SNMPB_BIN=/opt/snmpb-test/bin/snmpb tools/keyboard-audit.py
```

- `app/main.cpp` prints one line per focus change when `SNMPB_FOCUS_TRACE=1`:

  ```text
  focus: <widget class> <top-level object name>/<widget object name>
  ```

  The variable is inert otherwise — no settings, no log file, no cost for a
  normal run.
- `tools/keyboard-audit.py` drives `xdotool`, so the audit is a list of focus
  stops that a script can diff against the form, not something a screenshot has
  to be squinted at.

For each dialog it asserts:

1. the dialog opened from the keyboard at all (mnemonic or shortcut);
2. Escape closed it — checked by the window title after Escape, not by which
   window got the focus back, because Find/Replace/Goto Line belong to the
   editor and correctly return the focus there;
3. at least one `QPushButton` is reachable, so the default/OK path is not
   click-only;
4. every enabled, focusable widget named in the `.ui` (outside a stacked page)
   received focus;
5. at least one focus stop could be *identified* — an anonymous dialog proves
   nothing.

Exit status is non-zero if any check fails.

## Cases and result (2026-11-20, test-host, Xvfb `:99`)

| Dialog | Opened with | Stops | Focus cycle |
|---|---|---|---|
| `AgentProfile` | `Alt+T`, `A` | 61 | `ProfileTree → ProfileName → Address → Port → Transport → Retries → Timeout` |
| `Preferences` | `Alt+T`, `P` | 46 | `PreferencesTree → EnableIPv4 → EnableIPv6` |
| `USMProfile` | `Alt+T`, `U` | 31 | `ProfileTree → SecName → AuthProtocol → AuthPass → PrivProtocol → PrivPass` |
| `FindDialog` | `Ctrl+F` | 21 | `comboFind → checkWords → checkCase → checkBackward → buttonFindNext → buttonClose` |
| `ReplaceDialog` | `Ctrl+R` | 26 | `comboFind → comboReplace → checkWords → checkCase → checkBackward → buttonReplace → buttonFindNext → buttonReplaceAll → buttonClose` |
| `GotoLineDialog` | `Ctrl+G` | 16 | `spinLine → buttonGoTo → buttonCancel` |
| `VarbindsDialog` | `Ctrl+M` | 26 | `NewOp → DeleteAllOp → QuitOp → VarbindsList` |
| `MibImportDialog` | `Ctrl+I` | 21 | `ImportFiles → AddFiles → AddFolder → RemoveFile → CopyIntoCollection → CancelButton → ImportButton` |

All eight are operable with the keyboard alone; the run ends with
`all dialogs are operable with the keyboard alone`.

The short cycles are correct, not gaps: the profile dialogs' cycles are the
fields of the *selected* page of a stacked widget (the rest belong to other
profiles and are reached by choosing a profile), and `VarbindsDialog`'s
operation buttons are disabled while no row is selected, so Tab skips them.

## What the audit found

Three failures on the first run, and all three came from the harness before they
were anything else. That is worth recording: an audit that is wrong in the same
direction as the code is worse than no audit.

1. **Dialogs owned by the editor.** Find, Replace and Go to Line are created
   with the editor as parent, so closing one returns the focus to
   `MibEditorWindow`, not `MainW`. The script accepted only `MainW` and so
   reported "Escape did not close it" for two dialogs that had closed — and
   then sent the next shortcut to a modal it believed was still open, which is
   why `Ctrl+M` "did not open" Varbinds as well. The three failures were one
   bug. Fixed by giving each case its dialog object name and judging "closed"
   on two signals: the window title after Escape, and a focus stop in some
   *other* top-level window. The editor's windows are the correct destination
   and the script now knows that.
2. **A dialog with unnamed widgets.** `MibImportDialog` is built in code and not
   from a `.ui`, and none of its widgets had an object name: the first honest
   run reported "21 stops, 0 named widgets", which proves only that something
   opened. Its eight focusable widgets are now named (`ImportFiles`,
   `AddFiles`, `AddFolder`, `RemoveFile`, `CopyIntoCollection`, `UseInPlace`,
   `CancelButton`, `ImportButton`), and the script *fails* a dialog whose stops
   cannot be identified instead of counting them.

The Varbinds dialog was already named by its generated `setupUi` (`Varbinds`),
so nothing had to change there — the initial failure was entirely item 1. That
distinction matters: "no name" and "never asked for" look identical in the
report.

Two cosmetic consequences were fixed while in there:

- `gotoline.ui` called its buttons `PushButton1`/`PushButton2`; they are now
  `buttonCancel`/`buttonGoTo`, so the trace reads like the dialog.
- `GotoLineDialog`'s `autoDefault` property had lost its indentation in an
  earlier edit; no behaviour change, but it was the kind of damage that makes
  the next reader distrust the file.

## Radio groups: the one thing Tab cannot do

An exclusive `QRadioButton` group is a **single Tab stop**, and in this
environment (Qt 6, Xfce, Xvfb) the arrow keys do *not* move the selection inside
auto-exclusive groups. A keyboard user therefore cannot change the choice at
all unless the buttons carry mnemonics. This was measured on the import
dialog's destination choice first, and then found unfixed in the main window's
protocol selector.

Fix: mnemonics on every exclusive choice, and the same rule recorded for future
dialogs.

| Where | Choice | Keys |
|---|---|---|
| Import dialog | copy into the collection / use the files in place | `Alt+C` / `Alt+U` |
| Main window | SNMPv1 / SNMPv2c / SNMPv3 | `Alt+1` / `Alt+2` / `Alt+3` |

Verified in the running application: `Alt+3` selects `SNMPv3`, `Alt+2` selects
`SNMPv2c`, `Alt+1` selects `SNMPv1`, and the labels still read `SNMPv1`,
`SNMPv2c`, `SNMPv3` (the mnemonic is the digit, not the `v`).

## Not covered yet

- The **row inspector** (`QueryDetailDialog`) is modeless and needs a result
  row to exist; the script has no query step.
- The **Set dialog** requires a node to be selected in its own MIB tree, which
  is a documented defect of its own (2.1 backlog: the value editor should use
  the node the query selected).
- The **message boxes** are checked only by the error-path pass (see
  `error-catalogue.md`), not by this script.

Adding those needs a query step and a MIB node selection; both are worth doing
when the manual's screenshots are generated (Phase 8), not before.

## Files

| File | Role |
|---|---|
| `app/main.cpp` | `SNMPB_FOCUS_TRACE=1` hook (inert without it) |
| `tools/keyboard-audit.py` | the harness and the case table |
| `app/gotoline.ui` | button names the trace shows |
| `app/mibimport.cpp` | object names for a code-built dialog |
| `app/mainw.ui` | protocol mnemonics |
