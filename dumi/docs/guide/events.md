# Events

## `onTop`

Called when the list scrolls to the top.

## `onBottom`

Called when the list scrolls to the bottom.

## `onScroll`

Called when the list scrolls.

```ts
const {
  top,
  bottom,
  offset,
  direction,
} = scrollEvent;
```

- `top`: whether the scroll position reached the top
- `bottom`: whether the scroll position reached the bottom
- `offset`: current scroll offset
- `direction`: `FRONT`, `BEHIND`, or `STATIONARY`

## `onDrag`

Called when dragging starts.

```ts
const {
  item,
  key,
  index,
  event,
} = dragEvent;
```

## `onDrop`

Called when dragging completes.

```ts
const {
  key,
  item,
  list,
  event,
  changed,
  oldList,
  oldIndex,
  newIndex,
} = dropEvent;
```

## `onRangeChange`

Called when the list rendering range changes.

```ts
const {
  start,
  end,
  front,
  behind,
} = range;
```
