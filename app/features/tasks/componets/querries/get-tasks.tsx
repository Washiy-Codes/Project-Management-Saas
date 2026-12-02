import { data } from "@/initial-data";
import { Task } from "@/types";

const getTasks = async (): Promise<Task[]> => {

    
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay
    
    return new Promise((resolve) => {
        resolve(data);
    });
};

export { getTasks };