import { useEffect, useState } from "react";
import API from "./api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.log("Unauthorized");
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div className="product-card" key={p.id}>
          <strong>{p.name}</strong>
          <br />
          Price: ${p.price}
        </div>
      ))}
    </div>
  );
}

export default Products;