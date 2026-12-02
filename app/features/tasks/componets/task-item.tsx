import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card"
import { taskStatus } from "@/lib/task-status";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { Task } from "@/types";
import clsx from "clsx";

type TaskItemProps = {
  task: Task;
  isDetail?: boolean;
};

const TaskItem = ({ task, isDetail }: TaskItemProps) => {
  const detailButton = (
    <Button variant="outline" size="icon">
           <Link
              href={`/tasks/${task.id}`}
              className="text-sm underline text-blue"
            >
              <ExternalLink className="h-4 w-4"/>
            </Link>
          </Button>
  )
  return (
    <div className={clsx("flex gap-2", {
      "w-full max-w-145": isDetail,
      "w-full max-w-105": !isDetail
    })}>
     <Card key={task.id} className="w-full max-w-105 p-4">
          <CardTitle className="flex gap-2">
            <span>{taskStatus[task.status as keyof typeof taskStatus]}</span> 
            <span className="font-bold">{task.title}</span>
            </CardTitle>
          <CardContent className={clsx("text-sm text-muted-foreground whitespace-break-spaces", {
            "line-clamp-3": !isDetail,
          })}>
            {task.description}
          </CardContent>
        </Card>
        {isDetail ? null : <div className="flex gap-y-1 flex-col">
          {detailButton}
        </div>}
    </div>
  )
}

export {TaskItem}