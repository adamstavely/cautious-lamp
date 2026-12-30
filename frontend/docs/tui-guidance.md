::: hero
eyebrow: Guidelines
title: Terminal UI guidance
description: Design standards for text interfaces in command-line and console tools, so every one is consistent, accessible and easy to script.
spot: foundations/tui-guidance
badges: Required for every TUI
reading-time: auto
:::

## Start here

What we value, and when to use one.

::: cards 2
### Use a TUI when {terminal}
- Work is procedural, repeatable, scripted or operational
- People work over SSH or only have a terminal
- Speed matters more than visual layout

### Use a GUI when {app-window}
- The task needs spatial reasoning: diagrams, dashboards
- People do it rarely, or are exploring
:::

::: cards 3
### Command-line first
Everything works from the keyboard.

### Little to remember
Hints, inline help and autocomplete.

### Same input, same output
Stable schemas and field order.

### Always show progress
Status, elapsed time, how to cancel.

### Never trapped
`q`, `Esc` and `Ctrl+C` always get out.

### Built to script
Quiet, human and machine modes.
:::

## Anatomy of a good terminal screen

Six parts, always in the same place.

::: annotated The parts of a terminal screen
```terminal A screen that follows the standard
{path|project-manager} › {path|project-alpha} › deployments {#1}
{dim|Connected: prod-us-east-1 · branch: main · mode: safe-edit} {#2}
{dim|──────────────────────────────────────────────────────────}
  NAME             STATUS     REQUESTS   ERRORS
  service-api      {ok|running}         520        2
{sel|> service-auth     running         301        0            } {#3}
  service-ui       {err|! stopped}         0        0

{dim|Filter: "service"} {#4}

{warn|⚠ Connection lost, retrying…}  {dim|(Ctrl+C to cancel)} {#5}
{dim|──────────────────────────────────────────────────────────}
↑↓ move • Enter open • / search • ? help • q quit {#6}
```

1. Breadcrumb: Where people are. Shorten the middle if space is tight.
2. State: Connection, branch and mode, always in view.
3. One selection: Shown by a symbol and color, never color alone.[^color]
4. Active filter: `Esc` clears it without leaving the screen.
5. Message line: Sits just above the footer.
6. Key hints: Required on every screen.
:::

## The keys

The same seven actions in every tool.

::: key-cards The seven keys
q | Quit | Always exits the current screen safely
? | Help | Opens contextual help
/ | Search | Prompts for a filter
Enter | Confirm | Runs, or enters a submenu
Esc | Back | Returns to the previous screen
↑ ↓ ← → | Move | Moves focus or selection
Ctrl+C | Interrupt | Cancels, and never corrupts state
:::

::: caution Don't reassign these
If a screen overrides one of these keys, it breaks the standard. Use `Ctrl+` combinations for advanced features, and list every shortcut in the help overlay.
:::

## When something happens

What to print, and how to get people out of trouble.

### Say what went wrong, and the fix

Every error suggests how to recover. Keep it short unless someone asks for `--verbose`.

```terminal An error that helps
{err|! Failed to connect to cluster "prod-us-east-1".}

Possible causes:
  • Network access restricted
  • Credentials expired ({path|`tool auth refresh`})

Run with --verbose for details.

{dim|exit code: 7}
```

### Show that work is moving

Name the action and the current step, and say how to cancel. Add the time left if it's safe to estimate.

```terminal Progress
⧗ Deploying service-auth… 45s elapsed {dim|(Ctrl+C to cancel)}
```

### Preview changes, and leave a way back

Before writing files, changing resources or running external commands, show a structured preview and ask.

```terminal Preview before changes
The assistant intends to modify:
  {path|./src/auth/session.ts}  {dim|(add token-refresh logic)}

Review changes? (y/n/diff)
```

```terminal A way back
Changes applied.

To undo:
  {path|git restore --source=HEAD~1 ./src/auth/session.ts}
```

## For people and for scripts

Final results go to `stdout`. Progress, logs, warnings and errors go to `stderr`, so pipelines don't break.

| Mode | For | Rules |
| --- | --- | --- |
| Default | People | Colors and tables allowed |
| `--json` | Automation, pipelines and agents | No ANSI codes, stable field order, versioned schema |
| `--quiet` | Scripts and CI logs | Print only the final result |
| `--no-interactive` | No terminal attached | No full-screen UI; fall back to line output |

## When color or space runs out

Never fail because the terminal is limited. Text needs 4.5:1 contrast in dark, light and 16-color terminals.[^contrast]

| Meaning | Color | Without color | Example |
| --- | --- | --- | --- |
| Success | Green | `✓` prefix | `✓ Deployment complete` |
| Error | Red | `!` prefix | `! Connection failed` |
| Warning | Yellow | `⚠` prefix | `⚠ Missing config value` |
| Focus | Bright, inverse | `>` prefix and underline | `> selected-item` |

| Missing | Fall back to |
| --- | --- |
| Truecolor | The basic 16-color palette |
| Unicode | ASCII equivalents |
| Space (under 80×24) | A paginated, non-interactive list |
| No TTY (CI or pipe) | `--no-interactive` mode |

## Every other rule

Folded away until you need it.

::: fold
### Who it's for
Engineers, analysts in secure, remote or no-GUI environments, automation pipelines, and people responding to incidents. The standard covers CLI tools, agent shells, full-screen TUIs, text dashboards and wizards, and remote sessions over SSH, tmux or headless CI. So every TUI must be fast, work the same way as the others, and run without a person.

### Text and styling
- Monospace is required
- No italics: not every terminal supports them
- Bold only for the active selection and section headers
- No ASCII art, unless it helps people understand

### Lists, tables and logs
```terminal Logs
{dim|14:02:17}  INFO  Connected to cluster
{dim|14:02:19}  {warn|WARN}  Retry #1 (timeout)
{dim|14:02:21}  INFO  Deployment complete {ok|✓}
```

- One highlighted item at a time, with a symbol as well as color
- Same status words everywhere: running, stopped, error
- Names on the left, numbers on the right. End cut-off text with `…`, and never break columns
- `/` opens the filter, and `s` cycles the sort columns
- Every log line has a timestamp and a level, colored or prefixed the same way each time

### Density and alignment
- At least 1 column of padding on the left
- Panels up to 100 characters wide
- No more than 18 list items without scrolling
- Exactly one blank line between groups

### Help
- The `?` overlay lists the navigation keys, the screen's actions and shortcuts, what the screen is for and how to exit
- `--help` on every subcommand shows its purpose in one sentence, its arguments, examples and any exit codes

### Screens and breadcrumbs
- Screens stack: root, list, detail, confirmation, result
- `Esc` goes back one. `q` goes to the root, or exits from it
- If space is tight, shorten the breadcrumb: `project-manager / project-alpha / …`

### Dialogs
```terminal Confirm action
Delete project "alpha"? This cannot be undone.

[Cancel]    [Delete]
```

Never cover the key hints.

### Forms and prompts
```terminal A prompt
Enter project name:
> █
```

- Never assume yes for something destructive
- Ask for a typed confirmation, such as `DELETE` or the name, or accept `--yes`

### Multi-step workflows
```terminal Steps
Step 2 of 4: Configure environment
{dim|────────────────────────────────────}
[form content]
{dim|────────────────────────────────────}
Back • Next • Cancel
```

- People can always go back
- Never change what they already entered
- Show a summary before running anything

### Search and filters
- `/` opens search. It's fuzzy unless someone asks for regex
- Show the active filter: `Filter: "staging"`
- `Esc` clears it without leaving the screen

### Remembering where people were
When someone comes back, restore the scroll position, selection, half-typed text, filters and search terms. This is required.

### Messages and severity
- `•` Info: Saved.
- `⚠` Warning: API token expires soon.
- `!` Error: Failed to push changes.
- `✓` Success: Deployment complete.

### Connection and mode in the header
Show what the system knows: the connection, sync lag, the Git branch, and whether an agent can write.

- `Connected: prod-us-east-1 · branch: main · mode: safe-edit`
- `! Offline (retrying…) · branch: main · mode: safe-edit`

### Agents
- Keep the active scope in the header: `mode: Assistant (edit allowed: ./src/* only)`
- Every path an agent can run must support `--dry-run`

### Undo and revert
Every operation that changes something supports `--dry-run`, and previews the diff if files are involved. Undo where you can; otherwise give rollback steps. If it can't be undone, warn people first.

### State model and panels
- One state machine, not scattered event handlers
- No business logic in rendering
- On resize, cut panels off rather than reflowing them

### Accessibility standards
- Everything works by keyboard, as fully as with a mouse
- No state shown by color alone
- Readable down to 80×24
- An optional `--no-ansi --no-interactive` mode for screen readers
- Static or step-by-step progress, rather than animation

### Test types
- Render snapshots, to catch visual changes
- Simulated keys, for selection and flow
- Zero-color mode
- Headless CI, for JSON output and non-interactive runs
- Resizing to different widths
:::

## Before you open a pull request

All ten are required.

::: checklist Terminal UI checklist
- [ ] Key hints are always visible
- [ ] The `?` help overlay works
- [ ] Arrow keys, `Enter`, `Esc`, `q` and `Ctrl+C` work everywhere
- [ ] `--json` prints no ANSI codes
- [ ] `--quiet` and `--no-interactive` work
- [ ] Errors say how to recover
- [ ] Nothing relies on color alone
- [ ] It still works in a limited terminal
- [ ] Changes to files or resources are previewed first
- [ ] Snapshot, resize and key tests exist
:::

## Sources

::: related aside
- [Accessibility](/accessibility)
- [Error handling](/patterns/error-handling) {ai/fallback-error-states}: Say what went wrong, and how to fix it.
- [Keyboard and gestures](/guidelines/keyboard-gestures) {guidelines/keyboard-gestures}: Every action, without a mouse.
- [Agentic experiences](/ai/designing-for-agentic-experiences) {ai/designing-for-agentic-experiences}: Keep people in control of agents.
:::

[^contrast]: W3C, Understanding WCAG 2.2: 1.4.3 Contrast (Minimum).
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {accessed 2026-12-29}
[^color]: W3C, Understanding WCAG 2.2: 1.4.1 Use of Color.
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-29}
