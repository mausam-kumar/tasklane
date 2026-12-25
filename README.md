# Tasklane

The code-along project from the React series on YouTube. Each tag is the code at the end of one chapter.

| Tag | Where |
|---|---|
| e01-ch1 | E01 · How React renders, chapter 1: render and commit |
| e01-ch2 | E01 chapter 2: why the children render too |
| e01-end | E01 chapter 3: why render must be pure (end of E01) |
| e02-ch1 | E02 · State is a snapshot, chapter 1 |
| e02-ch2 | E02 chapter 2 |
| e02-ch3 | E02 chapter 3 |
| e02-end | E02 chapter 4 (end of E02) |
| e03-ch1 | E03 · Updating arrays and objects, chapter 1 |
| e03-ch2 | E03 chapter 2 |
| e03-ch3 | E03 chapter 3 |
| e03-end | E03 chapter 4 (end of E03) |
| e04-start | E04 · Identity, position and keys: one file per component |
| e04-ch1 | E04 chapter 1: state lives at a place in the tree |
| e04-ch2 | E04 chapter 2: same place, different type |
| e04-ch3 | E04 chapter 3: keys tell React which item is which |
| e04-end | E04 chapter 4: reset state with a key (end of E04) |
| e05-ch1 | E05 · Structuring state, chapter 1: calculate, don't store |
| e05-ch2 | E05 chapter 2: store the id, one status |
| e05-ch3 | E05 chapter 3: lift state up, columns |
| e05-end | E05 chapter 4: useReducer with typed actions (end of E05) |
| e06-ch1 | E06 · Effects are synchronization, chapter 1: the tab title |
| e06-ch2 | E06 chapter 2: dependencies and Object.is |
| e06-ch3 | E06 chapter 3: cleanup |
| e06-end | E06 chapter 4: load the board, keep the dependency rule (end of E06) |
| e07-ch1 | E07 · Fetching in an effect, chapter 1: loading and error |
| e07-ch2 | E07 chapter 2: race conditions |
| e07-ch3 | E07 chapter 3: AbortController |
| e07-end | E07 chapter 4: what effects still don't do (end of E07) |
| e08-ch1 | E08 · You might not need an effect, chapter 1: calculate it, don't sync it |
| e08-ch2 | E08 chapter 2: event logic goes in the handler |
| e08-end | E08 chapter 3: useEffectEvent (end of E08; also tagged e08-ch3) |
| e09-ch1 | E09 · Refs and the DOM, chapter 1: refs remember without rendering |
| e09-ch2 | E09 chapter 2: refs to DOM nodes, ref as a prop |
| e09-ch3 | E09 chapter 3: flushSync and ref callbacks |
| e09-end | E09 chapter 4: measure before paint with useLayoutEffect (end of E09) |
| e10-ch1 | E10 · Custom hooks and outside stores, chapter 1: hooks share logic, not state |
| e10-ch2 | E10 chapter 2: designing a hook's API |
| e10-ch3 | E10 chapter 3: useSyncExternalStore |
| e10-end | E10 chapter 4: watching elements (end of E10) |

To get one checkpoint:

```
git clone https://github.com/mausam-kumar/tasklane
cd tasklane
git checkout e05-ch3
npm install
npm run dev
```
