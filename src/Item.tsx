import * as React from 'react';
import { isEqual } from './core';
import type { ListItemProps } from './interface';

function Item(props: ListItemProps) {
  const { itemKey, isHorizontal, dragging, children, onSizeChange } = props;

  const eleRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    let observer: ResizeObserver | null;
    if (typeof ResizeObserver !== undefined) {
      observer = new ResizeObserver(() => {
        const sizeKey = isHorizontal ? 'offsetWidth' : 'offsetHeight';
        const size = eleRef.current![sizeKey];
        onSizeChange(itemKey, size);
      });
      eleRef.current && observer?.observe(eleRef.current);
    }
    return () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    };
  }, [eleRef]);

  const itemStyle: React.CSSProperties = React.useMemo(() => {
    const style = children.props.style || {};
    const isDragging = isEqual(itemKey, dragging);

    return { ...style, display: isDragging ? 'none' : '' };
  }, [dragging]);

  return React.cloneElement(children, {
    'data-key': itemKey,
    role: 'item',
    ref: eleRef,
    style: itemStyle,
    className: children.props.className,
  });
}

export default React.memo(Item);
