"use client";

import { Placeholder } from "@/components/placeholder"

const Error = ({error}: {error: Error}) => {
   <Placeholder  label={error.message || "An error occurred"}/>  
}

export default Error