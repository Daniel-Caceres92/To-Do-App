type ToDo = {
  value: string;
  createdAt: number;
};

interface Props {
  toDos: Array<ToDo>;

  onDelete: (toDo: ToDo) => void;

  onEdit: (toDo: ToDo) => void;
}

export default function ToDoList(props: Props) {
  console.log(props.toDos);

  return (
    <ul>
      {props.toDos.map(function (toDo) {
        return (
          <li key={toDo.createdAt}>
            {toDo.value} <button onClick={() => props.onEdit(toDo)}>E</button>{" "}
            <button onClick={() => props.onDelete(toDo)}>X</button>
          </li>
        );
      })}
    </ul>
  );
}
