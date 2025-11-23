import React from 'react';
import UseIsMobile from './hooks/UseIsMobile';
import { Stack, Box, Typography, Button } from '@mui/material';

const Logo = ({image,display, href, width={xs:150, sm: 200}}) => {
  const isMobile = UseIsMobile();
  // console.log('Logo',image, href);
  return (
    <Box ml={2}>
      <a id="myLink" href={href}>
       <Box
        component="img"
        src={process.env.PUBLIC_URL + image}
        alt="logo"
        width={width}
        sx={{
          display: display,
          marginLeft: { xs: 12, sm: 3 },     // 3 = 24px (spacing * 3)
          marginTop: { xs: 15, sm: 5 },     // 15*8=120px
          position: 'relative',
        }}
      />
      </a>
    </Box>
  );
};

export default Logo;
