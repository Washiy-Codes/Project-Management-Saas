import { Task } from "@/types";
import { getTasks } from "./querries/get-tasks";
import { TaskItem } from "./task-item";

const TaskList = async () => {
    const tasks = await getTasks();
    return (
     <div className="flex flex-1 items-center gap-y-4 flex-col">
      {tasks.map((task: Task) => (
       <TaskItem key={task.id} task={task} />
      ))}
      </div>
    )
}

export { TaskList };