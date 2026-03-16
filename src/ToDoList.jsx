import {useEffect, useState} from "react"

import ListItem from "./ListItem"
import "./toDoList.css"


const ToDoList = ()=>{
    const [list,setList] = useState(()=>{
        const savedList = localStorage.getItem("list");
        return savedList ? JSON.parse(savedList):[]
    });
    const [value,setValue] = useState("");

   

    function addItem(){
        if (value != ""){
        setList([...list,value]);
        setValue("") ;
        }
      
    }
    function removeItem(indexToRemove){
        setList((prevItems) =>
    prevItems.filter((_, index) => index !== indexToRemove)
  ); 
    }

      function moveTaskUp(index){
        console.log("up");
        if (index != 0){
            setList(()=>{
            let array = [];
            for (let i = 0; i < list.length; i++){
                if (i == index - 1){
                    array.push(list[i+1]);
                }
                else if (i == index){
                    array.push(list[i-1]);
                }
                else {
                    array.push(list[i]);
                }
            }
            return array;
        })
        }
        
            
        }
    
    function moveTaskDown(index){
        console.log("down");
         if (index != list.length - 1){
            setList(()=>{
            let array = [];
            for (let i = 0; i < list.length; i++){
                if (i == index){
                    array.push(list[i+1]);
                }
                else if (i == index + 1){
                    array.push(list[i - 1]);
                }
                else {
                    array.push(list[i]);
                }
            }
            return array;
        })
        }

    }


    useEffect(()=>{
        localStorage.setItem("list",JSON.stringify(list));
    },[list]);

    return (<>
        <h1>To-Do List</h1>
    <input type="text" id="user-input" value={value} onChange={ (e)=>{setValue(e.target.value)}} />
    <button onClick={addItem} >Add Item</button>
    <ul>
        {list.map((task,index)=>{
           return <ListItem key={index} deleteItem={()=>{removeItem(index)} } moveTaskUp = {()=>{moveTaskUp(index)}} moveTaskDown = {()=>{moveTaskDown(index)}} >{task}</ListItem>
        })}
    </ul>
    </>
)
}

export default ToDoList;