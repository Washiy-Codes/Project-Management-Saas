import { LucideLoaderCircle } from "lucide-react"

const Spinner = () => {
    return(
        <div className="flex items-center justify-center flex-1 self-center">
            <LucideLoaderCircle className= "h-8 w-8 animate-spin" />
        </div>
    )
}

export { Spinner }