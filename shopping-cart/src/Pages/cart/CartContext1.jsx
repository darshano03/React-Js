// import { createContext, useContext, useReducer } from 'react';

// let CartContext = createContext();

// const CartProvider = ({children})=>{
//     let intialState={
//         cart:[],
//         items:0,
//         totalAmount:0,
//     }
//     let [state,disptach] = useReducer(reducer,intialState)
//     const addToCart = (id)=>{
//         disptach({type:"ADD",payload:{id}})
//     }
//     return<CartContext.Provider value={{...state,addToCart}}>
//         {children}
//     </CartContext.Provider>
// }

// let useCarTContext = ()=>{
//     return useContext(CartContext)
// }

// export {CartProvider,useCarContext}

import { createContext, useContext, useReducer } from "react";

const CartContext1 = createContext(null);

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: "ADD", payload: product });
  };

  return (
    <CartContext1.Provider value={{ ...state, addToCart }}>
      {children}
    </CartContext1.Provider>
  );
};

const initialState = {
  cart: [],
  items: 0,
  totalAmount: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {...state,cart: [...state.cart, action.payload], items: state.items + 1,totalAmount: state.totalAmount + action.payload.price,
      };

    default:
      return state;
  }
}



const useCartContext = () => {
  return useContext(CartContext1);
};

export { CartProvider, useCartContext };
