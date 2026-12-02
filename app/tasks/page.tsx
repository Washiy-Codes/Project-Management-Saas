import {Heading} from "@/components/heading"
import { Suspense } from "react";
import { TaskList } from "../features/tasks/componets/task-list";
import { Spinner } from "@/components/spinner";

const Tasks =  () => {

  return (
    <div className="mt-18 flex flex-col flex-1 gap-y-8">
         <Heading title="Tasks" description="All tasks at one place"/>
        {<Suspense fallback={<Spinner />}>
            <TaskList />
        </Suspense> } 
    </div>
  );
};

export default Tasks;