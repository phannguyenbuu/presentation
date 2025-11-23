import React, { useState } from "react";
import {
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Typography,
  Box,
  Button,
  Stack,
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ProductDialog from "./ProductDialogy";
import { CenterBox } from "./TitlePanel";
import { useTheme, useMediaQuery } from "@mui/material";

function ProductGallery({ data, sc = 1, imgSize = 100 }) {
  const theme = useTheme();
  
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [dialogProduct, setDialogProduct] = useState(null);
  const isXs = useMediaQuery(theme.breakpoints.down("sm")); 
  

  const itemsPerPage = isSmallScreen ? 8 : 15;
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const pageData = data.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleProductClick = (product, img) => {
    console.log('New infor', {...product, img:img});
    setDialogProduct({...product, img:img});
    setOpen(true);
  }
  const cols = isXs ? 2 : 3;
  // console.log(data);

  return (
    <CenterBox>
    <Box sx={{ width: {xs: 320, sm: "100%"}, padding: {xs:1, sm:2} }}>
      <ImageList sx={{ minHeight: {xs: 1800 * sc, sm: 1500 * sc} }} cols={cols} gap={12}>
        {pageData.map((product, idx) => (
          <ImageListItem key={product.id} sx={{ width: {xs: 100 * sc, sm: 320 * sc}, height: {xs: 300 * sc, sm: 600* sc} }}>
            
            <ImageListItemBar title={product.name}
              onClick={() => handleProductClick(product, product.img)}
               sx={{ backgroundColor:"#fff", width: {xs: 100 * sc, sm: 250 * sc}, height: {xs: 300 * sc, sm: 300* sc} }}
              subtitle={
                <>
                  {product.img && 
                    <CenterBox>
                      <img src={product.img}
                          alt={product.name}
                          loading="lazy"
                          style={{ maxWidth: imgSize, width:'auto', height:'auto' }}/>
                    </CenterBox>
                  }

                  {product.material &&
                    <Typography variant="body2" color="#313131" 
                     sx={{position:'absolute', fontSize:12, top: 265 * sc}}>
                      Material: {product.material}
                    </Typography>
                  }

                  {product.name &&
                  <Typography variant="body2" color="#313131" 
                     sx={{position:'absolute', fontWeight:700,
                       width:{xs: 100, sm: 250},
                       top:20 * sc,

                      whiteSpace: 'normal',       // Cho phép xuống hàng mặc định
                      wordBreak: 'break-word',    // Xuống hàng khi từ dài quá
                      overflowWrap: 'break-word',
                     }}>
                      {product.name}
                    </Typography>
                  }

                  <Typography variant="body2" color="#313131"
                   sx={{position:'absolute', fontSize:12, width:{xs: 100, sm: 250},
                    whiteSpace: 'normal',       // Cho phép xuống hàng mặc định
                    wordBreak: 'break-word',    // Xuống hàng khi từ dài quá
                    overflowWrap: 'break-word',
                    top: {xs: 255 * sc, sm:280 * sc}}}>
                    {product.basePrice}
                  </Typography>
                </>
              }
            />
          </ImageListItem>
        ))}
      </ImageList>

      {/* Pagination with Next/Prev buttons and white text */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
          size = {isSmallScreen ? "small" : "medium"}
          renderItem={(item) => (
            <PaginationItem
              {...item}
              sx={{
                color: "white",
                "&.Mui-selected": {
                  backgroundColor: "#1976d2", // Màu nền nút được chọn
                  color: "white",
                },
                "&:hover": {
                  backgroundColor: "rgba(25, 118, 210, 0.1)",
                },
              }}
              slots={{ previous: Button, next: Button }}
              slotProps={{
                previous: { sx: { color: "white" }, children: "Prev" },
                next: { sx: { color: "white" }, children: "Next" },
              }}
            />
          )}
        />
      </Box>
    </Box>

    <ProductDialog open={open} setOpen={setOpen} {...dialogProduct}/>
    </CenterBox>
  );
}

export default ProductGallery;
