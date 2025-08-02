import Heading from "./components/Heading";
import Container from "./components/Container";
import Search from "./components/Search";
import Items from "./components/Items";
import "./App.css";
import { Store } from "./utils/store";
import { useReducer } from "react";

let workingFunction = (state, action) => {
  let newValue = state
  if(action.type === "New_Item"){
    return newValue = [...state, action.payload.newItem]
  }
  else if(action.type === "Delete_Item"){
    newValue = state.filter((item) => {
      return item != action.payload.deleteItem
    })
  }
  return newValue;
}

function App() {
  let [values, dispactValues] = useReducer(workingFunction, [])

  function handleAdd(newItem){
    let newAfterAdd = {
      type: "New_Item",
      payload: {
        newItem,
      }
    }
    dispactValues(newAfterAdd)
  }

  function handleDelete(deleteItem){
    let newAfterDelete = {
      type: "Delete_Item",
      payload: {
        deleteItem,
      }
    }
    dispactValues(newAfterDelete)
  }

  return (
    <>
      <Heading />

      <Store.Provider
        value={{
          values,
          handleAdd,
          handleDelete,
        }}
      >
        <Container>
          <Search />
          <Items />
        </Container>

      </Store.Provider>
    </>
  );
}

export default App;
