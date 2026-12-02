import { data } from "@/initial-data";
import { Task } from "@/types";

const getTask = async ({taskId}: { taskId: string }): Promise<Task | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay
    const task = data.find((task) => task.id === taskId);

    return new Promise((resolve) => {
        resolve(task);
    });
}

export { getTask };