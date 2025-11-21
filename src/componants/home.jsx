import { useState } from "react";

export default function Home() {

    const [value, setValue] = useState("");
    const [value2, setValue2] = useState("")
    const [res, setRes] = useState("")
    const [Res2, setRes2] = useState("")
    const [Res3, setRes3] = useState("")
    const [Res4, setRes4] = useState("")
    const [user, setUser] = useState([])
    // setValue(10)
    // console.log(value);

    function sumdata() {
        setRes(Number(value) + Number(value2))

        setUser([...user, 10])
        console.log(user);
      
    }
    function minus() {
        setRes4(Number(value) - Number(value2))
    }
    function multiplication() {
        setRes2(Number(value) * Number(value2))

    }
    function devide() {
        setRes3(Number(value) / Number(value2))
    }



    return <>
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
        <br />
        <input type="text" value={value2} onChange={(r) => setValue2(r.target.value)} />
        <br />

        <button onClick={sumdata}> button</button>
        <button onClick={multiplication}>For multiply</button>
        <button onClick={devide}>For devide </button>
        <button onClick={minus}>For Substraction </button>


        <h3 style={{ color: "blue" }}>The result is  {res} </h3>
        <h3 style={{ color: "red" }}>The multiplication is  {Res2} </h3>
        <h3 style={{ color: "ornagered" }}>The devide is  {Res3} </h3>
        <h3 style={{ color: "ornagered" }}>The Subtraction is  {Res4} </h3>

    </>
}