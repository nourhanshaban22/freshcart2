import { configureStore } from "@reduxjs/toolkit";
import { authReducer, AuthState } from "@/features/auth/store/auth.slice";
import { cartReducer, CartState }from "@/features/cart/store/cart.slice";
import { useSelector,useDispatch,TypedUseSelectorHook} from "react-redux";
import { wishlistReducer } from "@/features/wishlist/store/wishlist.slice";
export type PreloadedState = {
  auth: ReturnType<typeof authReducer>;
  cart: ReturnType<typeof cartReducer>;
};

export function createStore(preloadedState?: PreloadedState) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      cart: cartReducer,
       wishlist: wishlistReducer
    },
    preloadedState,
  });

  return store;
}

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<AppStore["getState"]>;
type AppDispatch = AppStore["dispatch"];
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;
export const useAppDispatch = () => useDispatch<AppDispatch>();