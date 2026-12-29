# Methods

Get an instance with `ref` and call the methods below:

```tsx | pure
import * as React from 'react';
import VirtualList, { type VirtualListHandle } from 'react-virtual-sortable';

const ref = React.useRef<VirtualListHandle>(null);

<VirtualList
  ref={ref}
  dataKey="id"
  dataSource={list}
  style={{ height: '500px' }}
>
  {(item) => <div>{item.text}</div>}
</VirtualList>;

ref.current?.scrollToBottom();
```

## `getSize(key): number`

Get the size of the current item by unique key value.

## `getOffset(): number`

Get the current scroll offset.

## `getClientSize(): number`

Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`).

## `getScrollSize(): number`

Get all scroll size (`scrollHeight` or `scrollWidth`).

## `scrollToTop()`

Scroll to the top of the list.

## `scrollToBottom()`

Scroll to the bottom of the list.

## `scrollToKey(key, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `dataKey` position.

## `scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `index` position.

## `scrollToOffset(offset)`

Scroll to the specified offset.
