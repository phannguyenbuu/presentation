import React, { useState, useEffect } from 'react';
import Menu, { SubMenu, MenuItem } from 'rc-menu';
import { Stack, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import 'rc-menu/assets/index.css';
import './Component.css';
import UseIsMobile from './hooks/UseIsMobile';
import { Link } from 'react-router-dom';
import '../css/style.css';
import menus from '../json/menus.json';
import { useGlobal } from './hooks/useGlobal';

import { useMediaQuery, useTheme } from '@mui/material';

const HamburgerIcon = ({ onClick, open }) => (
    <Button
      id= "hamburger"
      onClick={onClick}
      aria-label="Toggle menu"
      sx={{
        display:{xs:'block',sm:'none'},
        position:'fixed',
        fontSize: 24,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        
        left: 0,
        top: 30,
        padding: 0,
        width: 50,
      }}
    >
      {open ? '✕' : '☰'}
    </Button>
);

function MenuList() {
  // const isMobile = UseIsMobile();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {modalOpens, setModalOpens} = useGlobal();
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const handleMenuClick = () => {
    if (isSmallScreen) {
      setMobileMenuOpen(false);
    }
  };

  

  return (
    <nav>
      <HamburgerIcon onClick={toggleMobileMenu} open={mobileMenuOpen} />

      {(!isSmallScreen || mobileMenuOpen) && (
        <Menu
          mode={isSmallScreen ? 'vertical' : 'horizontal'}
          // onClick={handleMenuClick}
          style = {{
            border: 'none',
            position: isSmallScreen ? 'fixed':'relative',
            left: isSmallScreen ? 20: 0,
            top: isSmallScreen ? 50: 0,
            maxWidth: isSmallScreen ? 300: '100vw',
            marginTop: isSmallScreen ? 50: 20, 
            padding: 10,
            background:'none', 
            color:"#fff",
            
             
        
        }}
        >
          {menus.map(({ index, title, description, href }, idx) => (
            <MenuItem
              key={index}
              onClick={() => {
                setModalOpens(list => list.map((_, i) => i === idx));

                // handleMenuClick(); // Đảm bảo đóng menu khi click item
              }}
              style={{ textTransform: 'uppercase',
                    color: 'inherit',
                    transition: 'background 0.35s, color 0.35s'
               }}
            >
              <Stack direction="row" spacing={1}>
                <p className="index-scale"
                  style={{
                    fontSize: 40,
                    fontWeight: 700,
                    color: '#ffbf00',
                    textAlign: 'center',
                  }}>{index}</p>
                  <Stack style={{marginTop:10}}>
                    <p style={{textAlign:'left', marginTop:0}}>{title}</p>
                    <p style={{fontSize:8,color:'#888',textAlign:'left', marginTop:-15}}>{description}</p>
                </Stack>
              </Stack>
            </MenuItem>
          ))}
        </Menu>
      )}
    </nav>
  );
}

export default MenuList;
