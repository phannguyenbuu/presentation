import React from 'react';
import YouTubeVideoWidget from './components/YouTubeVideoWidget';
import PageAbBackground from './components/dlux/PageAbBackground';
import { Stack, Box, Typography, Button } from '@mui/material';

import SinglePanel, {BigPanel, FamousGiveawayPanel, WinnerPanel} from './components/dlux/SinglePanel';
import PartnerPanel from './components/dlux/PartnerPanel';
import AboutUsBackground from './components/dlux/AboutUsBackground';
import ScrollablePanels from './components/dlux/ScrollablePanels';
import TitlePanel, {CenterBox, StyledButton} from './components/dlux/TitlePanel';
import ContactForm from './components/dlux/ContactForm';
import { FlareEffect } from './components/dlux/TitlePanel';
import infor from "./json/register.json";
import RegisterForm from './components/dlux/RegisterForm';
import RegisterBackground from './components/dlux/RegisterBackground';

const isMobile = () => {
  return window.screen.innerWidth < 768;
}

export default function Register() {
  return (
    <>
      <RegisterBackground />

      <TitlePanel title="PACKAGE"/>

      <Stack direction={{xs:"column", sm:"row"}}
        spacing={5} justifyContent="center" alignItems="center" sx={{ marginTop: 20 }}>
        {[0, 1, 2].map((i) => (
          <SinglePanel key={i} {...infor.packages[i]} fontScale={0.8}/>
        ))}
        <FlareEffect top={100}/>
      </Stack>
      
      <TitlePanel title="REGISTER NOW" />

      <CenterBox id='contact' top={5}>
        <RegisterForm/>
      </CenterBox>

      <TitlePanel title="CLIENTS REVIEW" />
      <ScrollablePanels data={infor}>
        <FlareEffect top={-60}/>
      </ScrollablePanels>
    </>
  );
}
