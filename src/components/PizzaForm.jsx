import React from "react";

function PizzaForm() {
    return (
        <form>
            <input type="text" id="name" name="name" placeholder="Name"/><br/>
            <select id="size" name="size">
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
            </select><br/>
            <input type="checkbox" id="topping1" name="topping1" value="pepperoni"/>
            <label htmlFor="topping1">Pepperoni</label><br/>
            <input type="checkbox" id="topping2" name="topping2" value="ham"/>
            <label htmlFor="topping2">Ham</label><br/>
            <input type="checkbox" id="topping3" name="topping3" value="onions"/>
            <label htmlFor="topping3">Onions</label><br/>
            <input type="number" id="quantity" name="quantity" placeholder="quantity" required/><br/>
            <input type="text" id="address" name="address" required/><br/>
            <input type="datetime-local" id="delivery_time" name="delivery_time" required/><br/>
            <input type="submit" value="Place Order"/>      
        </form>
    );
}

export default PizzaForm;