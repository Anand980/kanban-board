import { useState } from "react";

const initialData = {
  columns: {
    todo: {
      id: "todo",
      title: "Todo",
      items: [
        { id: "1", text: "Design UI" },
        { id: "2", text: "Setup project" },
      ],
    },
    inprogress: {
      id: "inprogress",
      title: "In Progress",
      items: [{ id: "3", text: "Build components" }],
    },
    done: {
      id: "done",
      title: "Done",
      items: [{ id: "4", text: "Initial commit" }],
    },
  },
  columnOrder: ["todo", "inprogress", "done"],
};

export default function KanbanBoard() {
  const [board, setBoard] = useState(initialData);
  const [dragItem, setDragItem] = useState(null);

  const handleDragStart = (columnId, index) => {
    setDragItem({ columnId, index });
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Allow drop
  };

  const handleDrop = (targetColumnId, targetIndex) => {
    if (!dragItem) return;

    const { columnId: sourceColumnId, index: sourceIndex } = dragItem;
    if (sourceColumnId === targetColumnId && sourceIndex === targetIndex)
      return;

    const sourceColumn = board.columns[sourceColumnId];
    const targetColumn = board.columns[targetColumnId];

    const sourceItems = [...sourceColumn.items];
    const targetItems =
      sourceColumnId === targetColumnId ? sourceItems : [...targetColumn.items];

    // Remove item from source
    const [movedItem] = sourceItems.splice(sourceIndex, 1);

    // Insert into target
    targetItems.splice(targetIndex, 0, movedItem);

    setBoard((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [sourceColumnId]: {
          ...sourceColumn,
          items: sourceColumnId === targetColumnId ? targetItems : sourceItems,
        },
        [targetColumnId]: {
          ...targetColumn,
          items: targetItems,
        },
      },
    }));

    setDragItem(null);
  };

  return (
    <div style={{ display: "flex", gap: 16, padding: 20 }}>
      {board.columnOrder.map((columnId) => {
        const column = board.columns[columnId];
        return (
          <div
            key={column.id}
            style={{
              width: 250,
              background: "#f4f5f7",
              padding: 10,
              borderRadius: 6,
            }}
            onDragOver={handleDragOver}
          >
            <h3>{column.title}</h3>

            {column.items.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => handleDragStart(column.id, index)}
                onDrop={() => handleDrop(column.id, index)}
                style={{
                  padding: 10,
                  marginBottom: 8,
                  background: "#fff",
                  borderRadius: 4,
                  cursor: "grab",
                  border: "1px solid #ddd",
                }}
              >
                {item.text}
              </div>
            ))}

            {/* Drop at end of column */}
            <div
              onDrop={() => handleDrop(column.id, column.items.length)}
              style={{ height: 20 }}
            />
          </div>
        );
      })}
    </div>
  );
}
