import { useRef, useCallback, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";

function KanbanBoard({
  data,
  filteredColumns,
  visibleTasks,
  t,
  onDragEnd,
  onEditTask,
  onDeleteTask,
  onLoadMore,
  onAddTask,
  canEditTask,
  canDeleteTask,
  users,
}) {
  const boardRef = useRef(null);
  const animationRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const autoScrollRef = useRef(null);

  const stopAutoScroll = useCallback(() => {
    isDraggingRef.current = false;

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const autoScroll = useCallback(() => {
    if (!isDraggingRef.current) return;

    const board = boardRef.current;

    if (!board) return;

    if (window.innerWidth >= 1024) {
      animationRef.current = requestAnimationFrame(
        () => autoScrollRef.current?.()
      );
      return;
    }

    const rect = board.getBoundingClientRect();
    const pointerX = pointerRef.current.x;

    const edgeSize = 90;
    const maxSpeed = 14;

    let scrollAmount = 0;

    if (pointerX > rect.right - edgeSize) {
      const distance = rect.right - pointerX;

      scrollAmount =
        ((edgeSize - distance) / edgeSize) * maxSpeed;
    } else if (pointerX < rect.left + edgeSize) {
      const distance = pointerX - rect.left;

      scrollAmount =
        -((edgeSize - distance) / edgeSize) * maxSpeed;
    }

    if (scrollAmount !== 0) {
      const maxScroll =
        board.scrollWidth - board.clientWidth;

      board.scrollLeft = Math.max(
        0,
        Math.min(
          maxScroll,
          board.scrollLeft + scrollAmount
        )
      );
    }

    animationRef.current = requestAnimationFrame(
      () => autoScrollRef.current?.()
    );
  }, []);

  useEffect(() => {
    autoScrollRef.current = autoScroll;
  }, [autoScroll]);

  const handleDragStart = useCallback(() => {
    isDraggingRef.current = true;

    animationRef.current = requestAnimationFrame(
      () => autoScrollRef.current?.()
    );
  }, []);

  const handlePointerMove = useCallback((event) => {
    if (!isDraggingRef.current) return;

    pointerRef.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }, []);

  useEffect(() => {
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [handlePointerMove]);

  const handleDragEnd = useCallback(
    (result) => {
      stopAutoScroll();
      onDragEnd(result);
    },
    [onDragEnd, stopAutoScroll]
  );

  return (
    <DragDropContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        ref={boardRef}
        className="
          kanban-board-scroll
          flex
          overflow-x-auto
          overflow-y-hidden
          pb-4
          gap-4 sm:gap-6
          lg:grid lg:grid-cols-3
          lg:overflow-visible
        "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          scrollBehavior: "auto",
        }}
      >
        <style>
          {`
            .kanban-board-scroll::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {data.columnOrder.map((columnId) => {
          const column = filteredColumns[columnId];

          const tasks = column.taskIds
            .map((taskId) => data.tasks[taskId])
            .filter(Boolean);

          return (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={tasks}
              visibleTaskCount={visibleTasks[column.id]}
              t={t}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              onLoadMore={onLoadMore}
              onAddTask={onAddTask}
              canEditTask={canEditTask}
              canDeleteTask={canDeleteTask}
              users={users}
            />
          );
        })}
      </div>
    </DragDropContext>
  );
}

export default KanbanBoard;