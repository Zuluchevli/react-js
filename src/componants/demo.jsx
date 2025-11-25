import { useEffect, useState } from "react";
export default function Demo() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [user, setUser] = useState([])

    function sumdata() {

        const us = { name, email, pass }
        //    console.log(us);
        setUser(us)
        setName("")
        setEmail("")
        setPass("")
    }
    function submitForm(e) {
        e.preventDefault()
        const us = { name, email, pass }
        setUser(us)
        
        
    }
    useEffect(() => {
        console.log(user);
    }, [user])
    return <>
        {/* <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <br />
        <input type="text" value={email} onChange={(r) => setEmail(r.target.value)} />
        <br />
        <input type="text" value={pass} onChange={(r) => setPass(r.target.value)} />
        <br />

        <button onClick={sumdata}> button</button> */}

        <form action="" onSubmit={submitForm}>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            <br />
            <input type="text" value={email} onChange={(r) => setEmail(r.target.value)} />
            <br />
            <input type="text" value={pass} onChange={(r) => setPass(r.target.value)} />
            <br />

            <button type="submit"> button</button>


        </form>
    </>
}