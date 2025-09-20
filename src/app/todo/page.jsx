import TodoList from '../components/TodoList/TodoList';

export default function TodoPage() {
  return (
    <div className="section">
      <h1 className="page-title">Список задач</h1>
      <TodoList />
    </div>
  );
}