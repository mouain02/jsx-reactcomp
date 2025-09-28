import React from 'react';
import productData from './Product';

function Image() {
  return <img src={productData.Image} alt={productData.name1} />;
}

export default Image;