import { ReactNode } from "react";
import "@/lib/fontawesome";
import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import "@fortawesome/fontawesome-svg-core/styles";
import { config } from "@fortawesome/fontawesome-svg-core";
import { Exo } from 'next/font/google'
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Providers from '@/components/Providers/Providers'
import { verifytoken } from "@/features/auth/server/auth.action";
import { CartState } from "@/features/cart/store/cart.slice"
import { getLoggedUserCart } from "@/features/cart/server/cart.actions";
import Banners from "@/components/shared/Banners";


config.autoAddCss = false;
const exo = Exo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-exo'
})
const defaultCartState: CartState = {
  cartId: null,
  isLoading: false,
  numOfCartItems: 0,
  products: [],
  totalCartPrice: 0,
  error: null,
};
export default async function RootLayout({ children }: { children: ReactNode }) {
  const authValues = await verifytoken();

  let cartState: CartState = defaultCartState;

  if (authValues.isAuthenticated) {
    try {
      const cartResponse = await getLoggedUserCart();

      cartState = {
        cartId: cartResponse.cartId,
        totalCartPrice: cartResponse.data.totalCartPrice,
        numOfCartItems: cartResponse.numOfCartItems,
        products: cartResponse.data.products,
        isLoading: false,
        error: null,
      };
    } catch (error) {
      cartState = defaultCartState;
    }
  }
  return (
    <html lang="en">
      <body className={`${exo.className} font-medium`}>
      <Providers preloadedState={{ auth: authValues, cart: cartState }}>
       <Navbar />
        {children}
        <Banners />
        <Footer />
      </ Providers>
      </body>
    </html>
  );
}