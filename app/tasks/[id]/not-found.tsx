import { Placeholder } from "@/components/placeholder";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const NotFound = () => {
    return (
        <Placeholder
            label="Task not found"
            button={
                <Button variant="outline">
                    <Link href="/tasks">Go back to tasks</Link>
                </Button>
            }
        />
    );
};

export default NotFound;