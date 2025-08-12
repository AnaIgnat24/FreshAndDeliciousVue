<template>
  <section>
      <div id="anchor" class="fruits content hidden">
        <div class="spinner-container">
          <div class="spinner"></div>
        </div>  
        <h2>Fruits</h2>
        <div class="items-per-page">
          <p>Showing 1-12 of 48 products</p>
          <div class="label-items">
            <label for="items">Items per page</label>
            <select id="itemsperpage" name="items">
              <option value="twelve">12</option>
              <option value="six">6</option>
              <option value="twentyfor">24</option>
              <option value="all">All</option>
            </select>
          </div>
        </div>
        <div class="fruits-list">
          <ProductCard v-for="(fruit, index) in cartStore.allProducts" :key="index" :productItem="fruit"/>
        </div>
      </div>
        
      
      <div id="page-overlay" class="page-overlay" :class="{ visible: cartStore.isCartVisible }"
      @click="cartStore.closeCart"></div>
      <div v-if="cartStore.isCartVisible" id="mini-cart">
        <div class="mini-cart-header">
          <h3><span id="cart-items-count">{{ cartStore.cartCount }}</span> item(s) in Cart</h3>
          <p>Subtotal: $<span id="cart-subtotal">{{ cartStore.cartSubtotal.toFixed(2) }}</span></p>
        </div>
          <div id="cart-items">
            <CartCard v-for="(fruit, index) in cartStore.cart" :key="index" :cartItem="fruit"/>
          </div>
        <button class="go-to-checkout">Go to Checkout</button>
        <button class="close-cart-btn" @click="cartStore.closeCart">X</button>
      </div>
      <div class="pagination">
        <span>&lt;</span>
        <span class="active">1</span>
        <a href="#">2</a>
        <a href="#">3</a>
        <a href="#">&gt;</a>
      </div>
      <div class="categories">
        <h2>Categories</h2>
        <div class="categories-list">
          <div class="categories-card">
            <CategoryCard v-for="(product, index) in categoryCards" :key="index" :categoryItem="product"/>
          </div>
        </div>
      </div>
    </section>
</template>

<style lang="less">
  @import "../styles/freshanddeliciousMain.less";
</style>

<script lang="ts">
import ProductCard from '@/components/ProductCard.vue';
import { computed, defineComponent, onMounted, ref, watch } from 'vue';
import CartCard from '@/components/CartCard.vue';
import CategoryCard from '@/components/CategoryCard.vue';
import { ICategoryCard } from '../interfaces/ICategoryCard';
import { useCartStore } from '@/stores/cartStore';
import axios from 'axios';
import { IProductCard } from '@/interfaces/IProductCard';


export default defineComponent({

  components: {
    ProductCard,
    CartCard,
    CategoryCard,
  },

  setup(){
    const cartStore = useCartStore();

    onMounted(async () => {
      await getHealth();

    })
   const getHealth = async () =>{
    try{
       const response = await axios.get<IProductCard[]>('http://localhost:7250/api/FreshAndDelicious');
       const data = response.data;
       console.log(data);
    }
    catch{
      console.log("Error");
    }
   }
    const categoryCards= ref<ICategoryCard[]>([
      {
        image: 'apple.jpg',
        name: 'Fruits',
      },
      {
        image: 'strawberry.jpg',
        name: 'Berries',
      },
      {
        image: 'bananas-big.jpg',
        name: 'Bananas',
      },
      {
        image: 'carrot.jpg',
        name: 'Vegetables',
      },
      {
        image: 'meat.jpg',
        name: 'Meat',
      },
      {
        image: 'chicken.jpg',
        name: 'Chicken',
      },
      {
        image: 'fish.jpg',
        name: 'Fish',
      },
      {
        image: 'seafood.jpg',
        name: 'seafood',
      },
      {
        image: 'cheese.jpg',
        name: 'Cheese',
      },
      {
        image: 'bread.jpg',
        name: 'Bread',
      },
      {
        image: 'sweets.jpg',
        name: 'Sweets',
      },
    ]);   

    return { categoryCards, cartStore };
  }
});



</script>

