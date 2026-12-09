import { useEffect, useState } from 'react';
import ProductList from './ProductList';

function Products() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:4000/photographs')
            .then(res => res.json())
            .then(productsData => {
                console.log("Raw data from server:", productsData); // Check your console!
                
                setData(productsData);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    function addToBasket(product) {
        const existingBasket = JSON.parse(localStorage.getItem('shoppingBasket')) || [];
        const itemIndex = existingBasket.findIndex(item => item.id === product.id);

        if (itemIndex > -1) {
            if (existingBasket[itemIndex].quantity < product.stock_quantity) {
                existingBasket[itemIndex].quantity += 1;
            } else {
                alert('Cannot order more items than we have in stock!');
                return;
            }
        } else {
            existingBasket.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('shoppingBasket', JSON.stringify(existingBasket));
        alert(`${product.name} added to basket!`);
    }

    return (
        <div>
            <h2>PHOTOGRAPHY</h2>
            {data ? (
                <ProductList data={data} addToBasket={addToBasket} />
            ) : (
                <p>Loading products...</p>
            )}
        </div>
    );
}

export default Products;