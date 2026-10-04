// import { Cart } from './cart.js'
// import { Customer } from './customer';

import { Inventory } from "./inventory.js";

/**
 * store may display receipt
 * from different customer.
 */
export class Store {
    #name;
    #inventory;

    /**
     * @param {string} name 
     * @param {Inventory} inventory 
     */
    constructor(name, inventory) {
        if (typeof name !== "string" || name.trim() === "") {
            throw new Error(`Enter a valid name`)
        }

        if (!(inventory instanceof Inventory)) {
            throw new Error(`Inventory is not valid`)
        }

        this.#name = name;
        this.#inventory = []
    }

    /**
     * display order information
     * name, item, quantity, prices, subtotal, and total
     * @param {Cart} cart 
     */
    displayReceipt(Cart, Customer) {
        const storeName = this.#name

        console.log(`-------------------`)
        console.log(`Store: ${storeName}`)
        Cart.productOrder(Customer)
        console.log(`-------------------`)
    }

    /**
     * 
     * @param {*} Cart 
     * @param {*} Product 
     * @returns 
     */
    addToInventory(Cart, Product) {
        return this.#inventory.push(Cart.showProductInfo(Product))
    }

    /**
     * 
     */
    displayInventory() {
        for (let i = 0; i < this.#inventory.length; i++) {
            console.log(this.#inventory[i])
        }
    }

    
}