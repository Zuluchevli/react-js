import { useEffect, useState } from "react";
export default function Demo() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")

    const [newUser, setNewuser] = useState({
        name: name,
        email: email,
        pass: pass
    })
    const [user, setUser] = useState([])

    function sumdata() {

        setNewuser({
            name: name,
            email: email,
            pass: pass
        })
        // user.push 
        setUser([...user, newUser])
        console.log(newUser);
        
        //  overide user
        // setUser([newUser])
        
    }
    function printData()
    {

        console.log(user);
    }
    
    useEffect(() => {
      printData()
    })
    return <>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <br />
        <input type="text" value={email} onChange={(r) => setEmail(r.target.value)} />
        <br />
        <input type="text" value={pass} onChange={(r) => setPass(r.target.value)} />
        <br />

        <button onClick={sumdata}> button</button>


    </>
}