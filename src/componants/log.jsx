import { useEffect } from "react";
import user from "./demo";
import name from "./demo";
import Demo from "./demo";
export default function Log() {
    useEffect(() => {
        console.log(user);
        console.log(name);

    })

    return (<>
        <h1>{Demo}</h1>
        <h1>from log :{name}</h1>
    </>)

}