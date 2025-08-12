export interface IProductCard {
    id: number,
    name: string,
    image: string,
    quantityLabel: string,
    rating: number,
    ratingComment: number,
    price: number,
    originalPrice: number | null, 
    stock: number,
    isOnSale: boolean,
    quantity: number,
    description: string,
    cartPrice: number

}

export interface ILocalStorage {
    name: string,
    price: number,
    quantity: number,
    stock: number
}
       
        
       
     