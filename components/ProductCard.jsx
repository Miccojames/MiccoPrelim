import "./Productcard.css";

 function Productcard({ image, name, price, description, onBuy }) {
  return (
    <div className="product-card">
      <div className="product-badge">NEW</div>
      <img src={image} alt={name} className="product-image" />
      <div className="product-info">
        <h2 className="product-name">{name}</h2>
        <p className="product-description">{description}</p>
        <p className="product-price">${price}</p>
        <button className="buy-button" onClick={onBuy}>Buy Now</button>
      </div>
    </div>
  );
}

export default Productcard;