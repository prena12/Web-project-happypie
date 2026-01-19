import React from 'react'
import './DescriptionBox.css'

 const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>An ecommerce website is an online store where customers can find products, browse offerings, and place purchases online. It facilitates the transaction between a buyer and seller. A digital storefront can serve as the virtual equivalent of the product shelves, sales staff, and cash register of a physical shop.</p>
            <p>An e-commerce website allows businesses to sell products or services online. It enables users to browse items, make purchases, and complete transactions securely. These websites often include features like search, payment gateways, and customer support. They simplify the buying and selling process for both customers and sellers.</p>
        </div>

    </div>
  )
}
export default DescriptionBox
