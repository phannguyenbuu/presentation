import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import MenuList from './MenuList';
import UseIsMobile  from './hooks/UseIsMobile';
import { Stack, Box, Button } from '@mui/material';
import { useMediaQuery, useTheme } from '@mui/material';
import { CenterBox } from './dlux/TitlePanel';

const HeaderMenu = ({ menus, logo, menuLeft = 0, color_1 = '#000' }) => 
  {
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const isMobile = UseIsMobile();
  
    return (
  <Stack
    sx={{ position: 'fixed',
      top: {xs: -70, sm: 0},
      zIndex:999,
      display:'flex',
      justifyContent:'center',
      width: '100vw', 
      height: 120,
      paddingLeft: isMobile ? parseFloat(menuLeft) : 0,
      backgroundColor:'#050e20',
     }}
  >
      <CenterBox>
        <Stack direction="center">
          <MenuList menus={menus} color_1={color_1} />
        
          {/* <Button px = {{xs: 0, sm: 60 }}
              ml={{xs: 0, sm:window.innerWidth - 200}}
              sx={{
                position: {xs:'fixed',sm:'relative'},
                fontSize:{xs:12, sm:20}, 
                width:{xs:80,sm:180}, height:40, 
                borderRadius:{xs:2,sm:3}, 
                left:{xs:220,sm:0}, top:{xs:25,sm:35},
              textTransform: 'none', 
              color: '#fff',
              px : {xs: 0, sm: 60 },
              border:'1px solid #00b3ffff',
              }}
            onClick={() => window.location.href = '/register'}>
            Register
          </Button> */}

          <Logo image={logo.image} href = {logo.href} width={100}/>
        </Stack>
      </CenterBox>
    
  </Stack>
)};

export default HeaderMenu;
