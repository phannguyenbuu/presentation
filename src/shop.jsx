import React, {useEffect, useState} from 'react';
import ReactDOM from 'react-dom/client';
// import infor from './json/index.json';
import LayoutCommon from './common';
import { Stack, Box, Typography, Button } from '@mui/material';
// import TextPreciseWidget from '../../components/TextPreciseWidget';
// import { HashLink } from 'react-router-hash-link';
import ProductGallery from './components/dlux/ProductGallery';
import { generateFakeProducts } from './components/dlux/Faker';
import TitlePanel, { CenterBox } from './components/dlux/TitlePanel';
import infor from './json/shop.json';

window.TITLE = 'Shop';

export default function Shop() {
  const [products, setProducts] = useState(generateFakeProducts(100));

  useEffect(()=>{
    setProducts(products.map((el, idx) => ({
        ...el,
        img: `/images/shop/${infor.images[idx]}`
      })));
  },[]);

  return (
  <React.StrictMode>
      <TitlePanel title="SHOP"/>
        <CenterBox>
          <ProductGallery data={products} sc = {1.5} imgSize={200}/>
        </CenterBox>
    </React.StrictMode>
  );
}

