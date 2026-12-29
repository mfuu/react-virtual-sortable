# react-virtual-sortable

[![npm](https://img.shields.io/npm/v/react-virtual-sortable.svg)](https://www.npmjs.com/package/react-virtual-sortable)  [![npm](https://img.shields.io/npm/dm/react-virtual-sortable.svg)](https://www.npmjs.com/package/react-virtual-sortable)  [![Software License](https://img.shields.io/badge/license-MIT-brightgreen.svg)](LICENSE)

A virtual scrolling list component that can be sorted by dragging

### [Live Demo](https://mfuu.github.io/react-virtual-sortable/)

## Simple Usage

```bash
npm i react-virtual-sortable
```

Root component:
```jsx
import VirtualList from 'react-virtual-sortable';

function Virtual() {

  const [list, setList] = useState([
    { id: '1', text: 'a' },
    { id: '2', text: 'b' },
  ]);

  const onDrop = (event) => {
    // dnd complete
    setList(event.list);
  }

  // use style and className as jsx used
  return (
    <VirtualList
      dataKey="id"
      dataSource={ list }
      handle=".handle"
      onDrop={ onDrop }
      className="virtual-list"
      style={{ height: '500px' }}
    >
      {
        (item, index, key) => {
          return (
            <div className="item">
              <span className=".handle">{ index }</span>
              { item.text }
            </div>
          )
        }
      }
    </VirtualList>
  )
}
```

## Events

| **Event**       | **Type**   | **Description**                               |
| --------------- | ---------- | --------------------------------------------- |
| `onTop`         | `Function` | Called when the list scrolls to the top.      |
| `onBottom`      | `Function` | Called when the list scrolls to the bottom.   |
| `onScroll`      | `Function` | Called when the list scrolls.                 |
| `onDrag`        | `Function` | Called when dragging starts.                  |
| `onDrop`        | `Function` | Called when dragging completes.               |
| `onRangeChange` | `Function` | Called when the list rendering range changes. |

## Props

### Required props

| **Prop**     | **Type**              | **Default** | **Description**                             |
| ------------ | --------------------- | ----------- | ------------------------------------------- |
| `dataSource` | `Array`               | `[]`        | The data that needs to be rendered          |
| `dataKey`    | `String` / `Function` | -           | The unique identifier of each piece of data |

### Optional props

| **Prop**             | **Type**                  | **Default**             | **Description**                                                           |
| -------------------- | ------------------------- | ----------------------- | ------------------------------------------------------------------------- |
| `draggable`          | `String`                  | `[role="item"]`         | Specifies which items inside the element should be draggable              |
| `size`               | `Number`                  | -                       | The estimated height of each piece of data                                |
| `keeps`              | `Number`                  | `30`                    | The number of items rendered by the virtual scroll                        |
| `buffer`             | `Number`                  | `Math.round(keeps / 3)` | Buffer size to detect range change                                        |
| `handle`             | `String \| Function`      | -                       | Drag handle selector or predicate within list items                       |
| `group`              | `String \| Object`        | -                       | Drag between groups with the same group name                              |
| `scroller`           | `Document \| HTMLElement` | -                       | The scroll element of the virtual list                                    |
| `direction`          | `vertical \| horizontal`  | `vertical`              | Virtual list scroll direction                                             |
| `tableMode`          | `Boolean`                 | `false`                 | Display with table, tbody and tr element                                  |
| `keepOffset`         | `Boolean`                 | `false`                 | Keep the current visual position stable after the new items are prepended |
| `lockAxis`           | `x \| y`                  | -                       | Axis on which dragging will be locked                                     |
| `sortable`           | `Boolean`                 | `true`                  | Whether the current list can be sorted by dragging                        |
| `disabled`           | `Boolean`                 | `false`                 | Disables the sortable if set to true                                      |
| `debounceTime`       | `Number`                  | -                       | Scroll debounce time                                                      |
| `throttleTime`       | `Number`                  | -                       | Scroll throttle time                                                      |
| `animation`          | `Number`                  | `150`                   | Drag-and-drop's animation delay                                           |
| `autoScroll`         | `Boolean`                 | `true`                  | Automatic scrolling when moving to the edge of the container              |
| `scrollSpeed`        | `Object`                  | `{ x: 10, y: 10 }`      | Vertical&Horizontal scrolling speed (px)                                  |
| `scrollThreshold`    | `Number`                  | `55`                    | Threshold to trigger autoscroll                                           |
| `delay`              | `Number`                  | -                       | Time in milliseconds to define when the sorting should start              |
| `delayOnTouchOnly`   | `Boolean`                 | `false`                 | Only delay on press if user is using touch                                |
| `appendToBody`       | `Boolean`                 | `false`                 | Appends the ghost element into the document's body                        |
| `dropOnAnimationEnd` | `Boolean`                 | `true`                  | Drop item on animation end                                                |
| `rootTag`            | `String`                  | `div`                   | Label type for root element                                               |
| `wrapTag`            | `String`                  | `div`                   | Label type for list wrap element                                          |
| `wrapStyle`          | `Object`                  | `{}`                    | The style of the list wrap element                                        |
| `wrapClass`          | `String`                  | -                       | The class name of the list wrap element                                   |
| `ghostStyle`         | `Object`                  | `{}`                    | The style of the mask element when dragging                               |
| `ghostClass`         | `String`                  | -                       | The class name of the mask element when dragging                          |
| `chosenClass`        | `String`                  | -                       | The class name of the chosen item                                         |
| `placeholderClass`   | `String`                  | -                       | The class name of the drop placeholder                                    |
| `header`             | `ReactNode`               | -                       | Top of list                                                               |
| `footer`             | `ReactNode`               | -                       | Bottom of list                                                            |

## Methods

| **Method**                    | **Description**                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `getSize(key)`                | Get the size of the current item by unique key value                              |
| `getOffset()`                 | Get the current scroll offset                                                     |
| `getClientSize()`             | Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`) |
| `getScrollSize()`             | Get all scroll size (`scrollHeight` or `scrollWidth`)                             |
| `scrollToTop()`               | Scroll to the top of the list                                                     |
| `scrollToBottom()`            | Scroll to the bottom of the list                                                  |
| `scrollToKey(key, align)`     | Scroll to the specified `dataKey` position                                        |
| `scrollToIndex(index, align)` | Scroll to the specified `index` position                                          |
| `scrollToOffset(offset)`      | Scroll to the specified offset                                                    |
