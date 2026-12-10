# Sauvage at Home: One DIY Recipe

[![Bounty](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) [![Rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Junior-Coding-ID/sauvage-at-home-diy-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) [![Reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Junior-Coding-ID/sauvage-at-home-diy-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

A single do-it-yourself perfume recipe that rebuilds the fresh-spice character of Sauvage at home, written as one short text entry.

## The recipe

A fresh-spice eau de parfum, measured entirely by volume so no scale is needed. The concentrate is 4.50 ml — Calabrian bergamot, lavender, Sichuan pepper, star anise, plus ambroxan and vanillin from 10% dilution stocks — blended base-first and rested sealed for 48 hours. It is then topped up with 25.50 ml of 96% perfumer's alcohol to make 30.00 ml at 15% concentration, macerated for 21 days in the dark at 18–22 °C, chilled, and filtered.

The entry also gives two simple variations (a bergamot-for-lavender swap and a vanilla-absolute swap), practical tips (measure by volume, sniff on paper before day 7, label the date), and safety notes (24-hour patch test, flammable alcohol, cool dark storage away from children). Expected wear is about 6–8 hours: bright bergamot opening, peppered lavender heart, ambroxan-vanilla dry-down.

## How this entry is produced

`main.ts` (plain Node, no dependencies) reads `entry.txt` from the same directory and writes it unchanged to `/output/entry.txt`, printing the character count. The recipe text itself is 941 characters, inside the required 1–1000 character range.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
