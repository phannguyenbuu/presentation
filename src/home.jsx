import React from 'react';
import YouTubeVideoWidget from './components/YouTubeVideoWidget';
import AbstractBackground from './components/dlux/AbstractBackground';
import { Stack, Box, Typography, Grid } from '@mui/material';

import infor from './json/index.json';
import SinglePanel, {BigPanel, FamousGiveawayPanel, WinnerPanel} from './components/dlux/SinglePanel';
import PartnerPanel from './components/dlux/PartnerPanel';
import AboutUsBackground from './components/dlux/AboutUsBackground';
import ScrollablePanels from './components/dlux/ScrollablePanels';
import TitlePanel, {CenterBox, StyledButton} from './components/dlux/TitlePanel';
import ContactForm from './components/dlux/ContactForm';
import { FlareEffect } from './components/dlux/TitlePanel';
import TownShipModal from './modals/township';
import ProposalModal from './modals/proposal';
import ConclusionModal from './modals/conclusion';
import ActionPlanModal from './modals/action_plan';
import { useGlobal } from './components/hooks/useGlobal';
import BoardModal from './modals/board';

export default function Homepage() {
  const {modalOpens, setModalOpens} = useGlobal();

  return (
    <>
      <AbstractBackground />

      <Box sx={{position:'absolute', left:{xs: 50, sm:150}, top:500}}>
            <StyledButton title="Statistics" onClick={()=>
            {
              console.log(4);
              setModalOpens([false,false,false,false,true]);
            }}/>
            <Typography sx={{fontSize:{xs: 30, sm:20}, fontFamily:'Poppins', fontStyle:'italic', 
              textShadow: '0 0 5px rgba(0, 0, 0, 1)',
              fontWeight:700, color: '#ffffff'}}>Action - Efficiency - Innovation</Typography>
      
      </Box>

      

      <TownShipModal/>
      <ProposalModal/>
      <ConclusionModal/>
      <ActionPlanModal/>
      <BoardModal/>
    </>
  );
}
