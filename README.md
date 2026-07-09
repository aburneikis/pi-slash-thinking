# pi `/thinking`

A small [pi](https://github.com/badlogic/pi-mono) extension that adds a `/thinking` command for changing the current model's thinking level from an interactive settings dialog.

## Install

Copy `thinking.ts` into your global pi extensions directory:

```sh
mkdir -p ~/.pi/agent/extensions
cp thinking.ts ~/.pi/agent/extensions/thinking.ts
```

Then start pi, or run `/reload` if pi is already open.

## Usage

Run:

```text
/thinking
```

Select a thinking level with the arrow keys and press Enter. The choices are derived from the active model's supported thinking levels.
