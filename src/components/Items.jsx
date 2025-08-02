import { useContext } from "react";
import { Store } from "../utils/store";

function Items(){
  let {values}  = useContext(Store);
  let {handleDelete} = useContext(Store);
  return(
    <>
    {
      values.map((item) => {
        return(
          <div className="itemCont" key={item}>
            <div className="value">{item}</div>
            <button onClick={() => handleDelete(item)} className="delete">Delete</button>
          </div>
        )
      })
    }
    </>
  )
}
export default Items;