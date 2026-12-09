import './card.css';

function ProductList(props) {
    const theList = props.data.map(product => (
        <div key={product.id} className="card">
            {product.image && (
                <img src={product.image} alt={product.name} className="product-image" />
            )}
            <div>{product.name}</div>
            <div>£{product.price}</div>
            <div>In Stock: {product.stock_quantity}</div>
            <button className="add-btn" onClick={() => props.addToBasket(product)}>ADD TO BASKET</button>
        </div>
    ));

    return (
        <div className="product-list-container">
            {theList}
        </div>
    );
}

export default ProductList;