import React from "react";

function PizzaForm() {
    return (
        <div>
            <input type="text" id="name" name="name" placeholder="Name"/>
            <select id="size" name="size">
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
            </select>
            <input type="checkbox" id="topping1" name="topping1" value="pepperoni"/>
            <label htmlFor="topping1">Pepperoni</label>
            <input type="checkbox" id="topping2" name="topping2" value="ham"/>
            <label htmlFor="topping2">Ham</label>
            <input type="checkbox" id="topping3" name="topping3" value="onions"/>
            <label htmlFor="topping3">Onions</label>
            <input type="number" id="quantity" name="quantity" placeholder="quantity" required/>
            <input type="text" id="address" name="address" required/>
            <input type="datetime-local" id="delivery_time" name="delivery_time" required/>
            <input type="submit" value="Place Order"/>      
        </div>
    );
}

export default PizzaForm;