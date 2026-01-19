import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrums/Breadcrum.jsx';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay.jsx';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox.jsx';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts.jsx';

const Product = () => {
  const { all_product } = useContext(ShopContext); // Get all products from context
  const { productId } = useParams(); // Get the product ID from the route
  const product = all_product?.find((e) => e.id === Number(productId)); // Find the specific product

  // Ensure the product exists before rendering
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div>
      {/* Pass the product to Breadcrum as a prop */}
      <Breadcrum product={product} />
      {/* Pass the product to ProductDisplay as a prop */}
      <ProductDisplay product={product} />
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  );
};

export default Product;
