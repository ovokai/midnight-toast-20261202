[![midnight-toast-20261202](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ovokai/midnight-toast-20261202/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ovokai/midnight-toast-20261202/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun.

## The recipe

```
The Midnight Toast: Honey-Butter Cinnamon Crunch

You need: one thick slice of bread, salted butter, honey, cinnamon,
and a pinch of flaky sea salt.

1. Toast the bread until golden and crisp at the edges.
2. While it is still hot, spread it generously with salted butter
   so the butter melts right into the crumb.
3. Drizzle honey in a slow zigzag over the butter.
4. Dust with a pinch of cinnamon.
5. Finish with a whisper of flaky sea salt — the salt makes the
   honey taste twice as sweet.

Eat it warm, standing in the kitchen, in under five minutes.
```

## How it works

`main.ts` is a zero-dependency Node program. It validates the recipe, creates the output directory (never deleting it), writes the recipe to the entry file, reads it back to verify it is byte-identical, and prints the character count.

## Run it

```sh
ENTRY_OUTPUT=/tmp/toast-entry.txt node entry/main.ts
```
