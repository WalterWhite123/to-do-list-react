const ListItem = ({children, deleteItem,moveTaskUp,moveTaskDown})=>{
   

    

    return (
    <li>
    <input type="checkbox"  />
    <p>{children}</p>
    <div className="btns">
    <button onClick ={deleteItem}>Remove</button>
    <button id = "upward-arrow" onClick={moveTaskUp}>↑</button>
    <button id ="downward-arrow"onClick={moveTaskDown}>↓</button>
    </div>
    </li>
    
    )
}

export default  ListItem;