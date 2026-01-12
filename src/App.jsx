import { Route, Routes } from "react-router-dom";
import "./App.css";

import Notfound from "./pages/Notfound";
import { createContext, useReducer, useRef } from "react";
import EditT from "./pages/EditTransaction";
import NewT from "./pages/NewTransaction";
import Tohome from "./pages/Home";

const mockData = [
  {
    id: 0,
    name: "월급",
    amount: 3500000,
    type: "income",
    category: "🏢 급여",
    date: new Date().getTime() + 3,
  },
];

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.data;
    case "CREATE":
      return [action.data, ...state];
    case "UPDATE":
      return state.map((item) =>
        String(item.id) === String(action.data.id) ? action.data : item
      );
    case "DELETE":
      return state.filter((item) => String(item.id) !== String(action.id));
    default:
      return state;
  }
}

export const AccountStateContext = createContext();
export const AccountDispatchContext = createContext();

function App() {
  const [data, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(3);

  const onCreate = ({ name, amount, type, category, date }) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        name,
        amount,
        type,
        category,
        date,
      },
    });
  };

  const onUpdate = (id, name, amount, type, category, date) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        name,
        amount,
        type,
        category,
        date,
      },
    });
  };

  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id,
    });
  };

  return (
    <>
      <AccountStateContext.Provider value={data}>
        <AccountDispatchContext.Provider
          value={{ onCreate, onUpdate, onDelete }}
        >
          <Routes>
            <Route path="/" element={<Tohome />} />
            <Route path="/editT/:id" element={<EditT />} />
            <Route path="/newT" element={<NewT />} />
            <Route path="*" element={<Notfound />} />
          </Routes>
        </AccountDispatchContext.Provider>
      </AccountStateContext.Provider>
    </>
  );
}

export default App;
