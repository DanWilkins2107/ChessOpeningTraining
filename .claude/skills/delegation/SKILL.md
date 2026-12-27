---
name: delegation
description: How to mark work left for another node with a TODO. Use whenever your change leaves something unfinished for another node, such as stub data, a placeholder, a disabled button or a hard-coded value.
---

# Delegation

Whenever part of the work is left for another node, put a `TODO` in the code where that work will go:

```ts
// TODO <node> <expiry>: what's left

## Rules

- Check that the owner node covers the work and is still open. If no node covers it, create one first.
- Put one `TODO` directly above each thing that has to change, even if one node owns several.
- Only delegate work that is outside your node. Finish your own work instead of leaving a `TODO` for it.
- When you do the work a `TODO` describes, delete the `TODO`. Search the repo for the first 8 characters of your node's ID to find any left for you.

The TODO gate (`meta/todoGate`) fails CI on a `TODO` in the wrong format, past its expiry or more than 60 days out. If one expires, do the work if it's yours. Otherwise, check the owner is still open before moving the date.
