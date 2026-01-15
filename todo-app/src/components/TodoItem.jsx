import { useState } from "react";

export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  function handleSave() {
    onEdit(task.id, text);
    setIsEditing(false);
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <>
          <input value={text} onChange={e => setText(e.target.value)} />
          <button onClick={handleSave}>שמור</button>
        </>
      ) : (
        <span style={{ textDecoration: task.completed ? "line-through" : "" }}>
          {task.text}
        </span>
      )}

      <button onClick={() => setIsEditing(!isEditing)}>✏️</button>
      <button onClick={() => onDelete(task.id)}>🗑</button>
    </li>
  );
}
