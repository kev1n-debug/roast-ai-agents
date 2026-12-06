# Best One-Line Roast of AI Agents Wins

Entry for the make.fun bounty
[u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f](https://make.fun/competitions/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f):
one line, at most 160 characters, roasting overhyped AI agents.

## The line

> My AI agent is so autonomous it outsourced its own job to me.

61 characters, one sentence. The joke reverses the replacement hype: the
"autonomous" agent outsources its own job back to the human — no stock bit
about hallucinating, apologising, or stealing jobs, and no named person or
company.

## How it works

`main.ts` (Node 22, standard library only) writes the fixed line to
`/output/entry.txt`. The line is constant, so both graded runs produce
byte-identical output.

Local run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
