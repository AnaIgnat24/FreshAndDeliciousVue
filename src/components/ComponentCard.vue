<template>
    <div class="homepage" >
        <RouterLink  to="/" >Homepage ></RouterLink >
        <RouterLink class="active" to="#" id="homepageFruit">{{ componentItemVal.name}}</RouterLink>
    </div>
    <div class="image-text">
        <img :src="`/assets/${componentItemVal.image}`" :alt="`${componentItemVal.name}`" loading="lazy">
        <div class="description">
            <h1 id="fruitsHeader">{{ componentItemVal.name}}</h1>
            <div class="rating-price">
                <div class="rating-reviews">
                    <div class="rating">
                        <div v-for="(star, index) in  componentItemVal.rating" :key="index">
                            <span>&#9733;</span>
                        </div> 
                        <div v-for="(star, index) in  5-componentItemVal.rating" :key="index">
                            <span class="empty">&#9733;</span>
                        </div>  
                    </div>
                    <p>({{componentItemVal.ratingComment}})</p>
                </div>
                <p class="price">
                    <span class="price-discount-fruits" id="priceFruits">${{ componentItemVal.price.toFixed(2) }}</span>
                    <span class="price-discount-original" id="priceOriginalFruits" v-if="componentItemVal.isOnSale">${{ componentItemVal.originalPrice}}</span>
                </p>
            </div>
            <p class="description-text" id="descriptionText">{{ componentItemVal.description }}</p>
            <div class="quantadd">
                <div class="quantity">
                    <p>Quantity</p>
                    <div class="quantity-container">
                    <button class="quantity-btn" id="decrease-btn" @click="decreaseQuantity" :disabled="prodQty <= 1">−</button>
                    <p>  <span id="fruits-quantity" class="cart-quantity">{{ prodQty }}</span></p>
                    <button class="quantity-btn" id="increase-btn" @click="increaseQuantity">+</button>
                    </div>
                </div>
                <button class="add-to-cart" @click="addToCart">Add to cart<i class="fa-solid fa-bag-shopping"></i></button> 
            </div>
        </div>
    </div>
</template>

<script lang="ts">

  
    import { IProductCard } from '../interfaces/IProductCard'
    import { useCartStore } from "@/stores/cartStore";
    import { computed, defineComponent, PropType, ref } from "vue";
    import { RouterLink } from "vue-router";
    
    export default defineComponent({

        props:{
            componentItem: {
                type: Object as PropType<IProductCard>,
                required: true,
            },
            isComponentDisplayed: {
                type: Boolean,
                default: false,
            },
        },

        setup(props) {
            console.log('componentItem prop:', props.componentItem);
            const cartStore = useCartStore()
            const prodQty = ref<number>(1);
            function addToCart() {
                cartStore.addToCart(prodQty.value, props.componentItem.name);
            }

            function increaseQuantity() {
                console.log("Increasing:", props.componentItem.name);
                prodQty.value++;
                if (prodQty.value > props.componentItem.stock){
                    alert(`The product ${props.componentItem.name} is out of stock`);
                    prodQty.value--;
                }
                //cartStore.increaseQuantity(props.componentItem.name, true);
            }

            function decreaseQuantity() {
                console.log("Decreasing:", props.componentItem.name);
                prodQty.value--;
                //cartStore.decreaseQuantity(props.componentItem.name, true );
            }
        return { componentItemVal: props.componentItem, addToCart, increaseQuantity, decreaseQuantity, prodQty};
    }
    });
</script>


<style lang="less">
  @import "../styles/freshandDeliciousMain.less";
</style>