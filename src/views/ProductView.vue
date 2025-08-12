<template>
  <section id="fruitsComponent" class="fruits-styling">
    <ComponentCard v-if="component" :componentItem="component"/>
    <div class="product-informations">
      <div class="ingredients">
        <h3>Ingredients</h3>
        <p id="fruitIngredients">Fruit ingredients</p>
      </div>
      <div class="nutrition">
        <h3>Nutrition information (100g)</h3>
        <ul>
          <li>Energy: 140kj/33kcal</li>
          <li>Fat: 0.1g</li>
          <li>Fat of which saturates: 0.02g</li>
          <li>Carbohydrate: 5.8g/</li>
          <li>Carbohydrate of which sugars: 5.8g</li>
          <li>Fibre: 2.7g</li>
          <li>Protein: 0.9g</li>
          <li>Salt: 0.01g</li>
        </ul>
      </div>
      <div class="health">
        <h3>Health benefits:</h3>
        <ul>
          <li>Help improve Blood Sugar and insulin response</li>
          <li>Provide many nutrients to your body</li>
          <li>Help fight inflammation</li>
          <li>May help lower cholesterol level</li>
          <li>May be good for your skin</li>
          <li>May help protect against cancer</li>
          <li>May help keep your arteries healthy</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style lang="less">
  @import "../styles/fruitComponent.less";
</style>


<script lang="ts">
  import ComponentCard from '@/components/ComponentCard.vue';
  import { IProductCard } from '../interfaces/IProductCard';
  import { computed, defineComponent, ref, watch } from 'vue';
  import { useCartStore } from '@/stores/cartStore';
  import { useRoute } from 'vue-router';

  export default defineComponent({

    components: {
      ComponentCard
    },

    setup(){
      const cartStore = useCartStore();
      const route = useRoute();
      let path = route.path.replace("/","");
      const id = route.query.id;
      console.log(id);
      const prodName = path.charAt(0).toUpperCase() + path.slice(1).toLowerCase();
      const component = cartStore.allProducts.find(prod => prod.name === prodName);
      return {cartStore, component};
    }
  });
</script>

