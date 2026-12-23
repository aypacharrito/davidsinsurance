import {notFound} from "next/navigation";

/* Deeper unknown addresses get the same "page not found" as short ones. */
export default function Page(){notFound();}
