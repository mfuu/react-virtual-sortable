# Start

## Install

:::code-group

```sh [npm]
$ npm i react-virtual-sortable
```

```sh [yarn]
$ yarn add react-virtual-sortable
```

:::

## Simple Usage

```tsx | pure
import * as React from 'react';
import VirtualList from 'react-virtual-sortable';

function Virtual() {
  const [list, setList] = React.useState([
    { id: '1', text: 'a' },
    { id: '2', text: 'b' },
  ]);

  const onDrop = (event) => {
    // dnd complete
    setList(event.list);
  };

  return (
    <VirtualList
      dataKey="id"
      dataSource={list}
      handle=".handle"
      onDrop={onDrop}
      style={{ height: '500px' }}
    >
      {(item, index) => (
        <div className="item">
          <span className="handle">{index}</span>
          {item.text}
        </div>
      )}
    </VirtualList>
  );
}
```
