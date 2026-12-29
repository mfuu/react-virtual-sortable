import * as React from 'react';
import Sortable from 'sortable-dnd';
import {
  CoreService,
  getDataKey,
  type DragEvent,
  type DropEvent,
  type Range,
  type ScrollEvent,
} from './core';
import useCombine from './hooks/useCombine';
import useEvent from './hooks/useEvent';
import type { CallbackEvent, KeyValueType, VirtualListHandle, VirtualListProps } from './interface';
import Item from './Item';

function VirtualList<T>(props: VirtualListProps<T>, ref: React.ForwardedRef<VirtualListHandle>) {
  const {
    children,

    dataKey = () => undefined,
    dataSource = [],

    size = undefined,
    keeps = 30,
    group = undefined,
    handle = undefined,
    buffer = undefined,
    lockAxis = undefined,
    scroller = undefined,
    direction = 'vertical',
    tableMode = false,
    draggable = '[role="item"]',
    debounceTime = undefined,
    throttleTime = undefined,

    delay = undefined,
    disabled = false,
    sortable = true,
    animation = 150,
    autoScroll = true,
    scrollSpeed = { x: 10, y: 10 },
    ghostClass = undefined,
    ghostStyle = undefined,
    chosenClass = undefined,
    placeholderClass = undefined,
    appendToBody = false,
    scrollThreshold = 55,
    delayOnTouchOnly = false,
    dropOnAnimationEnd = true,

    wrapTag = 'div',
    rootTag = 'div',

    style = {},
    className = undefined,
    wrapStyle = {},
    wrapClass = undefined,
  } = props;

  const [range, setRange] = React.useState<Range>({
    start: 0,
    end: keeps - 1,
    front: 0,
    behind: 0,
  });

  const dragging = React.useRef<KeyValueType>();
  const rootElRef = React.useRef<HTMLElement>();
  const wrapElRef = React.useRef<HTMLElement>();

  const getSize = (key: KeyValueType) => {
    return core.current?.virtual.getSize(key) ?? 0;
  };

  const getOffset = () => {
    return core.current?.virtual.getOffset() ?? 0;
  };

  const getClientSize = () => {
    return core.current?.virtual.getClientSize() ?? 0;
  };

  const getScrollSize = () => {
    return core.current?.virtual.getScrollSize() ?? 0;
  };

  const scrollToOffset = (offset: number) => {
    core.current?.virtual.scrollToOffset(offset);
  };

  const scrollToIndex = (index: number, align?: 'top' | 'bottom' | 'auto') => {
    core.current?.virtual.scrollToIndex(index, align);
  };

  const scrollToKey = (key: KeyValueType, align?: 'top' | 'bottom' | 'auto') => {
    const index = uniqueKeys.current.indexOf(key);
    if (index > -1) {
      core.current?.virtual.scrollToIndex(index, align);
    }
  };

  const scrollToTop = () => {
    scrollToOffset(0);
  };

  const scrollToBottom = () => {
    core.current?.virtual.scrollToBottom();
  };

  React.useImperativeHandle(ref, () => ({
    getSize,
    getOffset,
    getClientSize,
    getScrollSize,
    scrollToTop,
    scrollToKey,
    scrollToIndex,
    scrollToOffset,
    scrollToBottom,
  }));

  // ========================================== data source ==========================================
  const uniqueKeys = React.useRef<KeyValueType[]>([]);
  const lastListLength = React.useRef<number>(0);
  const listLengthWhenTopLoading = React.useRef<number>(0);

  React.useEffect(() => {
    updateUniqueKeys();
    detectRangeChange(lastListLength.current, dataSource.length);

    // if auto scroll to the last offset
    if (listLengthWhenTopLoading.current && props.keepOffset) {
      const index = dataSource.length - listLengthWhenTopLoading.current;
      if (index > 0) {
        core.current?.virtual.scrollToIndex(index);
      }
      listLengthWhenTopLoading.current = 0;
    }

    lastListLength.current = dataSource.length;
  }, [dataSource]);

  React.useEffect(() => {
    initVirtualSortable();

    return () => {
      core.current?.destroy();
    };
  }, []);

  const getItemKey = useEvent((item: T) => {
    if (typeof dataKey === 'function') {
      return dataKey(item);
    }

    return getDataKey(item, dataKey);
  });

  const updateUniqueKeys = () => {
    const len = dataSource.length;
    const keys = new Array(len);

    for (let i = 0; i < len; i++) {
      keys[i] = getItemKey(dataSource[i]);
    }

    uniqueKeys.current = keys;
    core.current?.option('uniqueKeys', uniqueKeys.current);
  };

  const detectRangeChange = (oldListLength: number, newListLength: number) => {
    if (oldListLength === newListLength) {
      return;
    }

    let start = range.start;
    if (
      oldListLength > keeps &&
      newListLength > oldListLength &&
      range.end === oldListLength - 1 &&
      core.current?.virtual.isReachedBottom()
    ) {
      start++;
    }

    core.current?.virtual.updateRange(start);
  };

  const dispatchEvent = useEvent(
    <K extends CallbackEvent>(
      name: K,
      ...args: Parameters<NonNullable<VirtualListProps<T>[K]>>
    ) => {
      const handler = props[name];
      handler && (handler as any)(...args);
    }
  );

  // ========================================== virtual sortable ==========================================
  const core = React.useRef<CoreService<KeyValueType>>();

  const combinedAttrs = {
    // virtual attrs
    size,
    keeps,
    buffer,
    scroller,
    direction,
    debounceTime,
    throttleTime,
    // sortable attrs
    delay,
    group,
    handle,
    lockAxis,
    disabled,
    sortable,
    draggable,
    animation,
    autoScroll,
    ghostClass,
    ghostStyle: ghostStyle as Partial<CSSStyleDeclaration>,
    chosenClass,
    scrollSpeed,
    appendToBody,
    scrollThreshold,
    delayOnTouchOnly,
    placeholderClass,
    dropOnAnimationEnd,
  };

  const initVirtualSortable = () => {
    core.current = new CoreService<KeyValueType>(rootElRef.current as HTMLElement, {
      ...combinedAttrs,
      wrapper: wrapElRef.current!,
      scroller: scroller || rootElRef.current!,
      uniqueKeys: uniqueKeys.current,
      ghostContainer: wrapElRef.current!,
      onDrag,
      onDrop,
      onScroll,
      onUpdate,
    });
  };

  useCombine(combinedAttrs, (key, val) => {
    core.current?.option(key, val);
  });

  const onScroll = useEvent((event: ScrollEvent) => {
    dispatchEvent('onScroll', event);

    listLengthWhenTopLoading.current = 0;
    if (!!dataSource.length && event.top) {
      listLengthWhenTopLoading.current = dataSource.length;
      dispatchEvent('onTop');
    } else if (event.bottom) {
      dispatchEvent('onBottom');
    }
  });

  const onUpdate = useEvent((range: Range, changed: boolean) => {
    setRange(range);

    changed && dispatchEvent('onRangeChange', range);
  });

  const onSizeChange = useEvent((key: KeyValueType, size: number) => {
    // ignore changes for dragging element
    if (!core.current || key === dragging.current) {
      return;
    }

    const sizes = core.current.virtual.sizes.size;
    core.current.virtual.updateItemSize(key, size);

    if (sizes === keeps - 1 && dataSource.length > keeps) {
      core.current.virtual.updateRange(range.start);
    }
  });

  const onDrag = useEvent((event: DragEvent<KeyValueType>) => {
    const { key, index } = event;
    const item = dataSource[index];

    dragging.current = key;
    Sortable.store.draggingItem = item;

    dispatchEvent('onDrag', { ...event, item });
  });

  const onDrop = useEvent((event: DropEvent<KeyValueType>) => {
    dragging.current = undefined;

    const item = Sortable.store.draggingItem;
    const { oldIndex, newIndex } = event;

    const oldList = [...dataSource];
    const newList = [...dataSource];

    if (oldIndex === -1) {
      newList.splice(newIndex, 0, item);
    } else if (newIndex === -1) {
      newList.splice(oldIndex, 1);
    } else {
      newList.splice(oldIndex, 1);
      newList.splice(newIndex, 0, item);
    }

    dispatchEvent('onDrop', { ...event, item, list: newList, oldList });
  });

  // ========================================== layout ==========================================
  const isHorizontal = React.useMemo(() => direction !== 'vertical', [direction]);

  const { rootElTag, wrapElTag } = React.useMemo(() => {
    const rootElTag = tableMode ? 'table' : rootTag;
    const wrapElTag = tableMode ? 'tbody' : wrapTag;

    return {
      rootElTag,
      wrapElTag,
    };
  }, [rootTag, wrapTag, tableMode]);

  const { rootElStyle, wrapElStyle } = React.useMemo(() => {
    const { front, behind } = range;

    const padding = isHorizontal ? `0px ${behind}px 0px ${front}px` : `${front}px 0px ${behind}px`;
    const overflow = isHorizontal ? 'auto hidden' : 'hidden auto';

    const rootElStyle: React.CSSProperties = {
      ...style,
      overflow: tableMode || scroller ? '' : overflow,
    };
    const wrapElStyle: React.CSSProperties = {
      ...wrapStyle,
      padding: tableMode ? '' : padding,
    };

    return {
      rootElStyle,
      wrapElStyle,
    };
  }, [range, style, wrapStyle, scroller, tableMode, isHorizontal]);

  const renderSpacer = (offset: number, key: string) => {
    if (tableMode) {
      const offsetKey = direction === 'vertical' ? 'height' : 'width';
      const style = { padding: 0, border: 0, [offsetKey]: `${offset}px` };
      return (
        <tr key={key}>
          <td style={style}></td>
        </tr>
      );
    }

    return null;
  };

  const renderItems = React.useMemo(() => {
    const renders: any[] = [];

    renders.push(renderSpacer(range.front, 'front'));

    for (let i = range.start; i <= range.end; i++) {
      const item = dataSource[i];
      if (item == null) continue;

      const itemKey = getItemKey(item);

      renders.push(
        <Item
          key={itemKey}
          style={{ display: itemKey === dragging.current ? 'none' : undefined }}
          itemKey={itemKey}
          isHorizontal={isHorizontal}
          onSizeChange={onSizeChange}>
          {typeof children === 'function' ? children(item, i, itemKey) : children}
        </Item>
      );
    }

    renders.push(renderSpacer(range.behind, 'behind'));

    return renders;
  }, [dataSource, range, direction, isHorizontal, tableMode, children, getItemKey, onSizeChange]);

  return React.createElement(
    rootElTag,
    {
      ref: rootElRef,
      style: rootElStyle,
      className,
    },
    props.header,
    React.createElement(
      wrapElTag,
      {
        ref: wrapElRef,
        style: wrapElStyle,
        className: wrapClass,
      },
      ...renderItems
    ),
    props.footer
  );
}

export type { Range, ScrollEvent } from './core';
export type { DragEvent, DropEvent, VirtualListHandle, VirtualListProps } from './interface';

export default React.forwardRef(VirtualList) as <T>(
  props: VirtualListProps<T> & { ref?: React.ForwardedRef<VirtualListHandle> }
) => ReturnType<typeof VirtualList>;
