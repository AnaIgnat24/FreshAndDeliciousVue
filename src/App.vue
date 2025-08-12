<template>
  <header>
    <div class="logo">
      <img src="./assets/logo.png" alt="Fresh&Delicious Logo">
      <nav class="nav-container">
        <div class="nav-list">
          <div id="shop-top" class="nav-item shop-item">Shop
            <div class="submenu">
              <div class="fruit-categories">
                <ul class="nav-list-submenu">
                  <li>Fruits</li>
                  <li>Berries</li>
                  <li>Vegetables</li>
                  <li>Meat</li>
                  <li>Chicken</li>
                  <li>Fish</li>
                  <li>Cheese</li>
                  <li>Bread</li>
                  <li>Sweets</li>
                  <li>Seeds and Spices</li>
                </ul>
              </div>
              <div class="inspiration">
                <img src="./assets/menu-pic.jpg" alt="Spices">
                <div class="inspiration-text">
                  <h3>Need some inspiration?</h3>
                  <p>Check out one of our<br>
                      famous recipes</p>
                  <a href="#">Read recipes &rarr;</a>
                </div>
              </div>
            </div>
          </div>
          <div id="aboutus-top" class="nav-item">About us</div>
          <div id="contact-top" class="nav-item">Contact</div>
          <div id="sale-top" class="nav-item">Sale
            <div class="submenu-sale" id="submenuSale">
              <div id="submenuSale" class="submenu-sale" @mouseenter="show = true" @mouseleave="show = false">
                <SaleItemsList v-if="show" />
              </div>
            </div>
          </div>
        </div>
    </nav> 
    <div id="shopcart-top" @click="cartStore.openCart">
      <i class="fa-solid fa-cart-shopping"></i>
      <span id="shopcart-quantity">{{ cartStore.cartCount }}</span>
    </div>
    </div>
    <div class="container">
      <div class="text-search">
        <div class="title">
          <h1>Fire Up more table time</h1>
          <p>Summer is sweet together</p>
        </div>
        <div class="search">
          <input 
          type="text" 
          placeholder="Search groceries..."
          onfocus="this.placeholder=''"
          onblur="this.placeholder='Search groceries...'">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
      </div>
      <div class="imagesearch">
        <img class="imagemobile" src="./assets/Search-Mobile.png" alt="Fresh&Delicious search area">
        <img class="imagedesktop" src="./assets/Search-Desktop.png" alt="Fresh&Delicious search area">      
      </div>
    </div>
  </header>

  <router-view></router-view>

  <!-- Footer-->

  <footer class="footer">
    <img src="./assets/logo.png" alt="Fresh&Delicious logo">
    <div class="footer-container">
      <div class="ourcompany">
        <h3>Our Company</h3>
        <div class="ourcompany-1">
          <a href="error.html">About Us</a>
          <a href="error.html">Terms & Conditions</a>
          <a href="error.html">Return Request</a>
          <a href="error.html">Contact</a>
        </div>
      </div>
      <div class="sociallinks">
        <h3>Social links</h3>
        <div class="sociallinks-1">
          <a href="error.html">Facebook</a>
          <a href="error.html">Instagram</a>
          <a href="error.html">Google+</a>
        </div>
      </div>
      <div class="contact">
        <h3>Contact</h3>
        <div class="contact-1">
          <p>
            Email: <a href="mailto:contact@fresh-delicious.com">contact@fresh-delicious.com</a><br>
            Phone: <a href="tel:257024873">257 024 873</a><br>
            Address: Fresh Gardens, Main building, 2nd Floor
          </p>
        </div>
        </div>
    </div>
    <div class="rights">&copy; 2021 Fresh&Delicious - All Rights Reserved.</div>
  </footer>
</template>

<style lang="less">
  @import "styles/freshanddeliciousHeader.less";
  @import "styles/freshanddeliciousFooter.less";
</style>

<script lang="ts">
  import { defineComponent, ref} from 'vue';
  import { useCartStore } from '@/stores/cartStore'
  import SaleItemsList from '@/components/SaleItemsList.vue'
  
 

  export default defineComponent({

    setup(props) {
        const cartStore = useCartStore()
        const show = ref(false)

        function openCart() {
            
            cartStore.openCart();
        }
        
        return { openCart, cartStore, show};
    }
  });
</script>

