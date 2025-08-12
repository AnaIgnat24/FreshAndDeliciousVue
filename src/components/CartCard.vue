<template>
    <div class="cart-card hidden-products" v-if="cartItemVal.quantity >= 1"> 
        <img :src="`/assets/${cartItemVal.image}`" :alt="`${cartItemVal.name}`" class="cart-fruits" loading="lazy">
        <div class="name-qty-price">
        <h3>{{ cartItemVal.name}}</h3>
        <div class="quantityControl">
            <p>Qty:</p>
            <div class="quantityButtons">
            <button class="quantityButton" @click="decreaseQuantity" :disabled="cartItemVal.quantity <= 0">−</button>
            <p>  <span class="cart-quantity">{{ cartItemVal.quantity }}</span></p>
            <button class="quantityButton" @click="increaseQuantity">+</button>
            </div>
        </div>
        <p>Price: $<span>{{ cartItemVal.cartPrice.toFixed(2) }}</span></p>
        </div>
        <button id="close-product-btn1" @click="removeProductFromCart">X</button>
    </div>
</template>

<script lang="ts">

    import { IProductCard } from '../interfaces/IProductCard';
    import { computed, defineComponent, PropType } from "vue";
    import { useCartStore } from '@/stores/cartStore'
    
    export default defineComponent({

        props:{
            cartItem: {
                type: Object as PropType<IProductCard>,
                required: true,
            },
        },
        setup(props) {
            const cartStore = useCartStore()

            function addToCart() {
                console.log("Adding:", props.cartItem.name);
                cartStore.addToCart(1, props.cartItem.name);
            }

            function increaseQuantity() {
                console.log("Adding:", props.cartItem.name);
                cartStore.increaseQuantity(1, props.cartItem.name);
            }

            function decreaseQuantity() {
                console.log("Substracting:", props.cartItem.name);
                cartStore.decreaseQuantity(props.cartItem.name);
            }

            function removeProductFromCart() {
                console.log("Removing:", props.cartItem.name);
                cartStore.removeProductFromCart(props.cartItem.name);
            }
        // Correct way to access props
        return { cartItemVal: props.cartItem, addToCart, increaseQuantity, decreaseQuantity, cartStore, removeProductFromCart};
    }
    });
</script>


<style lang="less">
  @import "../styles/freshandDeliciousMain.less";
</style>