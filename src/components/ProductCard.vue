<template>
    <div class="card">
        <div class="sale-badge" v-if="productItemVal.isOnSale == true" >Sale</div>
        <img :src="`/assets/${productItemVal.image}`" :alt="`${productItemVal.name}`" loading="lazy">
        <div class="notimage">
            <div class="fruitquantity">
                <h3 class="showfruit">
                    <router-link :to="`/${productItemVal.name.toLowerCase()}/?id=${productItemVal.id}`">{{productItemVal.name}}</router-link>
                </h3>
                <p>{{ productItemVal.quantityLabel }}</p>
            </div>
            <div class="priceshop">
                <div class="rating">
                    <div v-for="(star, index) in  productItemVal.rating" :key="index">
                        <span>&#9733;</span>
                    </div> 
                    <div v-for="(star, index) in  5-productItemVal.rating" :key="index">
                        <span class="empty">&#9733;</span>
                    </div>  
                </div>
                <div class="price">
                    <span class="price" v-if="!productItemVal.isOnSale">${{ productItemVal.price.toFixed(2) }}</span>
                    <div v-else>
                        <span class="price-discount" >${{ productItemVal.price.toFixed(2) }}</span>
                        <span class="price-original" >${{ productItemVal.originalPrice?.toFixed(2)}}</span>
                    </div>
                </div>
                <button id="mobileCartStrawberries" class="add-to-cart-mobile" @click="addToCart"><i class="fa-solid fa-bag-shopping"></i></button> 
                <button id="desktopCartStrawberries" class="add-to-cart-desktop" @click="addToCart">Add to cart<i class="fa-solid fa-bag-shopping" ></i></button> 
            </div>
            <div class="stock">
                <p>Stock: <span class="stock-quantity">{{ productItemVal.stock }}</span></p>
            </div>
        </div>
    </div>
</template>

<script lang="ts">

    import { IProductCard } from "../interfaces/IProductCard";
    import { computed, defineComponent, PropType, ref } from "vue";
    import { useCartStore } from '@/stores/cartStore'
    


    
    export default defineComponent({

        props:{
            productItem: {
                type: Object as PropType<IProductCard>,
                required: true,
            },
        },
        setup(props) {
            const cartStore = useCartStore()

            function addToCart() {
                console.log("Adding:", props.productItem.name);
                cartStore.addToCart(1, props.productItem.name);
            }
            
            return { productItemVal: props.productItem, addToCart};
        }
    });
</script>


<style lang="less">
  @import "../styles/freshandDeliciousMain.less";
</style>