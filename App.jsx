import Productcard from "./components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Nike Air Max 270",
      price: 150,
      description: "Lightweight comfort with a bold style.",
      image: "https://static.nike.com/a/images/t_default/1b8e8e0e-acdd-429a-986c-24ccb2254d05/W+AIR+MAX+270.png"
    },
    {
      id: 2,
      name: "Adidas Ultraboost 22",
      price: 180,
      description: "Responsive cushioning for daily runs.",
      image: "https://www.poobienaidoos.co.za/wp-content/uploads/2021/12/GX5461_FTW_photo_side-lateral-center_gradient.png"
    },
    {
      id: 3,
      name: "Puma RS-X",
      price: 110,
      description: "Retro-inspired design meets comfort.",
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/391928/01/sv01/fnd/PHL/fmt/png/RS-X-Triple-Sneakers"
    },
    {
      id: 4,
      name: "New Balance 574",
      price: 90,
      description: "Classic look with modern cushioning.",
      image: "https://nb.scene7.com/is/image/NB/ml574evg_nb_02_i?$pdpflexf2$&wid=440&hei=440"
    },
    {
      id: 5,
      name: "Converse Chuck 70",
      price: 85,
      description: "Timeless high-top sneaker style.",
      image: "https://www.converse.ph/media/catalog/product/0/8/0802-CON162053C000012-1.jpg"
    },
    {
      id: 6,
      name: "Vans Old Skool",
      price: 70,
      description: "Classic skate style since 1977.",
      image: "https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_488,w_390,e_unsharp_mask:100/dpr_2.0/v1742926191/VN000D75Y28-HERO/Knu-Skool-Shoe.png?$PLP-IMAGE$"
    }
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/007/636/167/small_2x/shoes-icon-design-free-vector.jpg"
          alt="Shoe Logo"
          className="app-logo"
        />
        Micco Shoe Shop
      </h1>
      <div className="product-container">
        {products.map((product) => (
          <Productcard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
            onBuy={() => console.log(`You clicked Buy Now for: ${product.name}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
