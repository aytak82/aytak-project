import { useState } from "react"

 export default function Test(){
    let [todos , setTodo] = useState([])

    function clickHandler(){
        let inputElement = document.getElementById("todoInput")
        let newTodo = inputElement.value
        //setTodo(todos.concat(newTodo))
        setTodo([...todos,newTodo])
        inputElement.value = ""
    }
    return(
        <div>
            <h2> لیست کار های روزانه</h2>

            <input type="text" placeholder="تودوی خودرا وارد کنید"  id="todoInput"/>
            <button onClick={clickHandler}>اضافه کنید</button>

            <ul>
                {
                todos.map(
                    (todo,index) => <li key={index}>{todo}</li>
                )
                }

            </ul>
        </div>
    )



    // let[bg , setBg] = useState("red")
    
    // function changeHandler(event){
    //     setBg(event.target.value)
    // }
    // let divStyles={
    //     width:"100px",
    //     height:"100px",
    //     backgroundColor: bg,
    //     right:"50px",
    //     position: "absolute",
    // }
    // return(
    //     <div>
    //     <h1>انتخاب رنگ</h1>
    //     <select onChange={changeHandler}>
    //         <option value="red">red</option>
    //         <option value="blue">blue</option>
    //         <option value="yellow">yellow</option>
    //         <option value="green">green</option>
           
    //     </select>
    //     <div style={divStyles}>

    //     </div>
    //     </div>
    // )
}