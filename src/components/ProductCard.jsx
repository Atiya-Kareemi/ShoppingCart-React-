const ProductCard = ({ product,addtoCart }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.name} />
      </div>
      <div className="product-details">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button type="button" className="btn-add-to-cart" onClick={()=>{addtoCart(product)}}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
