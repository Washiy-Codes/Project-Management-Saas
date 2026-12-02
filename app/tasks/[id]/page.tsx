import {getTask} from "@/app/features/tasks/componets/querries/get-task";
import { Suspense } from "react";
import { TaskItem } from "@/app/features/tasks/componets/task-item";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const TaskDetailsContent = async ({ params }: Props) => {
  const { id } = await params;

  const task = await getTask({ taskId: id });

  if (!task) {
    return notFound()
  }

  return (
    <div className="flex justify-center mt-16 ">
    <TaskItem task={task} isDetail={true} />
    </div>
  );
};

// This is the main page
const TaskDetailsPage = ({ params }: Props) => {
  return (
    <Suspense fallback={<p>Loading task...</p>}>
      <TaskDetailsContent params={params} />
    </Suspense>
  );
};

export default TaskDetailsPage;

