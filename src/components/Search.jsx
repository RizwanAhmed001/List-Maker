import { useContext, useRef } from "react";
import { Store } from "../utils/store";

function Search(){
  let {handleAdd} = useContext(Store)
  let val = useRef("")

  return(
    <>
    <div className="search">
      <input ref={val} type="text" placeholder="Item Name..." />
      <button onClick={() => {handleAdd(val.current.value), val.current.value = ""}} className="add">Add</button>
    </div>
    </>
  )
}
export default Search;