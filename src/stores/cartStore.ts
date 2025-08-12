import { defineStore } from 'pinia'
import productsData from './products.json'
import { ref } from 'vue'
import { ILocalStorage, IProductCard } from '@/interfaces/IProductCard'
import { RememberedCartItems } from '@/utils/useCookies'



export const useCartStore = defineStore('products', () => {
  const allProducts = ref<IProductCard[]>(productsData);
  const isCartVisible = ref(false);
  const isPageOverlayed = ref(false);
  const cartCount = ref(0);
  const cartSubtotal = ref(0);
  let currentDisplayedProduct: IProductCard;
  const cart: IProductCard[] = []
  const cookieManager = new RememberedCartItems()

  function loadCartFromStorage() {
    const savedCart = localStorage.getItem("Cart Items");
    if (!savedCart) return;
  
    const cartData = JSON.parse(savedCart);
    cart.length = 0; 
  
    cartData.items.forEach((item: ILocalStorage) => {
      const product = allProducts.value.find(p => p.name === item.name);
      if (product) {
        product.quantity = item.quantity;
        product.stock -= item.quantity;
        product.cartPrice = parseFloat((product.quantity * product.price).toFixed(2));
        cart.push(product);
        cartCount.value += product.quantity;
        cartSubtotal.value += parseFloat((product.quantity * product.price).toFixed(2));
      }
    });
    isCartVisible.value = true;
  }

  loadCartFromStorage();

    
  function addToCart(qty: number, productName: string) {
    console.log("dd", productName);
    const product = allProducts.value.find(p => p.name === productName);

    if (!product) {
      alert(`The product ${productName} was not found`);
      return;
    }

    if (product.stock >= qty) {
      if (!cart.includes(product)) {
        cart.push(product);
      }
      adjustStock(qty,product);
      adjustCartData(product, false, qty);
      product.cartPrice = parseFloat((product.quantity * product.price).toFixed(2));
      isCartVisible.value = true;
      const cartData : { items: ILocalStorage[] } = {
        items: cart.map(product => ({
          name: product.name,
          quantity: product.quantity,
          price: product.price,
          stock: product.stock
        })),
      };
      cookieManager.setCookie("Cart Items", true, 7);
      localStorage.setItem("Cart Items", JSON.stringify(cartData));
    }else{
      alert(`The product ${product.name} is out of stock`);
    }
  }

  function adjustStock(qty: number, product: IProductCard, removeFromStock = true){ 

    if (removeFromStock){
      product.stock -= qty;
      product.quantity += qty;
    }else{
      product.stock += product.quantity;
      product.quantity = 0;
    }
  }


  function adjustCartData(product: IProductCard, removeFromCart = true, qty = 0) {
    if (removeFromCart){   
      cartCount.value -= product.quantity;
      cartSubtotal.value -= parseFloat((product.quantity * product.price).toFixed(2));
    }else{
      if(qty > 0){
        cartCount.value += qty;
        cartSubtotal.value += parseFloat((qty * product.price).toFixed(2));
      }else{
        cartCount.value++;
        cartSubtotal.value += parseFloat((product.price).toFixed(2));
      }  
    }
    removeCart();
  }
  

  function increaseQuantity(qty: number, productName: string) {
    const product = allProducts.value.find(p => p.name === productName);
    if (!product) {
      alert(`The product ${productName} was not found`);
      return;
    }

    if (product && product.stock >= qty) {
      adjustStock(qty,product);
      adjustCartData(product, false, qty);
      product.cartPrice = parseFloat((product.quantity * product.price).toFixed(2));
      isCartVisible.value = true;
      const cartData : { items: ILocalStorage[] } = {
        items: cart.map(product => ({
          name: product.name,
          quantity: product.quantity,
          price: product.price,
          stock: product.stock
        })),
      }
      cookieManager.setCookie("Cart Items", true, 7);
      localStorage.setItem("Cart Items", JSON.stringify(cartData));
    }else{
      alert(`The product ${product?.name} is out of stock`);
    }
  }

  function decreaseQuantity(productName: string) {
    const product = allProducts.value.find(p => p.name === productName);
    if (!product) {
      alert(`The product ${productName} was not found`);
      return;
    }

    const qty = product.quantity;
  
    if (qty > 1){
      product.stock ++;
      product.quantity --;
      cartCount.value --;
      cartSubtotal.value -= parseFloat((product.price).toFixed(2));
      product.cartPrice = parseFloat((product.quantity * product.price).toFixed(2));
    } else if (qty === 1) {
      product.stock++;
      cartCount.value--;
      cartSubtotal.value -= parseFloat(product.price.toFixed(2));
      product.quantity = 0;
      const index = cart.indexOf(product);
      if (index > -1) {
        cart.splice(index, 1);
     }
    } else {
     return; // do nothing if already 0
    }
    const cartData : { items: ILocalStorage[] } = {
      items: cart.map(product => ({
        name: product.name,
        quantity: product.quantity,
        price: product.price,
        stock: product.stock
      })),
    };
    cookieManager.setCookie("Cart Items", true, 7);
    localStorage.setItem("Cart Items", JSON.stringify(cartData)); 
    removeCart();
  }      


  function removeProductFromCart(productName: string) {
    const product = allProducts.value.find(p => p.name === productName);

    if (!product) {
      alert(`The product ${productName} was not found`);
      return;
    }

    const index = cart.indexOf(product);
    if (index > -1) { // only splice array when item is found
      cart.splice(index, 1); // 2nd parameter means remove one item only
      const cartData : { items: ILocalStorage[] } = {
        items: cart.map(product => ({
          name: product.name,
          quantity: product.quantity,
          price: product.price,
          stock: product.stock
        })),
      };
      cookieManager.setCookie("Cart Items", true, 7);
      localStorage.setItem("Cart Items", JSON.stringify(cartData));
      adjustCartData(product);
      adjustStock(0,product, false);
      removeCart();
    }
  }


  function removeCart() {
    if (cartCount.value === 0){
      cartSubtotal.value = 0;
      isCartVisible.value = false;
      localStorage.removeItem("Cart Items");
      cookieManager.setCookie("Cart Items", false, -1); //remove cookie
    }
  }


  function openCart(){
    isCartVisible.value=true
  }


  function closeCart() {
    isCartVisible.value = false
  }

  return {
    cart, loadCartFromStorage, allProducts, cookieManager, addToCart, isCartVisible, closeCart, cartCount, cartSubtotal, increaseQuantity, decreaseQuantity, adjustCartData, removeProductFromCart, removeCart, openCart
  }
})
