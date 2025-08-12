<template>
    <div class="categories-card"> 
        <img :src="`/assets/${categoryItemVal.image}`" :alt="`${categoryItemVal.name}`" loading="lazy">
        <h3>{{ categoryItemVal.name}}</h3>
    </div>
</template>

<script lang="ts">

    import { ICategoryCard } from '@/interfaces/ICategoryCard';
    import { computed, defineComponent, PropType } from "vue";
    
    export default defineComponent({

        props:{
            categoryItem: {
                type: Object as PropType<ICategoryCard>,
                required: true,
            },
        },
        setup(props) {
            
        return { categoryItemVal: props.categoryItem};
    }
    });
</script>


<style lang="less">
  @import "../styles/freshandDeliciousMain.less";
</style>