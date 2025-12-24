import { useEffect, useState } from "react";
import { fetchProducts } from "../services/productService";
import ProductTable from "../components/ProductTable";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [limit, setLimit] = useState(5);
  const [sort, setSort] = useState("asc");

  useEffect(() => {
    fetchProducts({ limit, sort }).then((data) => setProducts(data));
  }, [limit, sort]);

  return (
    <div className="p-6">
      <ProductTable
        products={products}
        setProducts={setProducts}
        limit={limit}
        setLimit={setLimit}
        sort={sort}
        setSort={setSort}
      />
    </div>
  );
};

export default Products;

