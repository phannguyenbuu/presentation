import { useState, useEffect } from "react";
import { Modal } from "antd"
import { Stack, Box, Typography, Grid } from '@mui/material';
import { useGlobal } from "../components/hooks/useGlobal";
import { CenterBox } from "../components/dlux/TitlePanel";
import SinglePanel from "../components/dlux/SinglePanel";
import infor from '../json/index.json';
import { Row, Col } from 'antd';
import { Tabs } from 'antd';
import AboutUsBackground from '../components/dlux/AboutUsBackground';
import CustomNavTab from "./CustomNavTab";
import { ServiceGridView } from "./township";
const { TabPane } = Tabs;

export const FiveServiceGridView = ({ls, indexes}) => 
<>

    <Row gutter={[50, 24]}>
      {indexes.map((index) => (
        <Col key={index} xs={24} sm={12} md={6} spacing={10} 
        style={{ flexBasis: '20%', maxWidth: '20%' }}>
          <SinglePanel {...ls[index]}/>
        </Col>
      ))}
    </Row>
  
</>;

const ConclusionModal = ({}) => {
    const {modalOpens, setModalOpens} = useGlobal();
    const [data, setData] = useState(null);

    useEffect(() => {
        if (infor && Object.keys(infor).length > 0) {
            setData(infor);
        }
    }, [infor]);

    return (
        <Modal
        open={modalOpens[3]}
        onCancel={() => setModalOpens(list => list.map((open, i) => false))}
        footer={null}
        // title={"CONCLUSION"}
        style={{minWidth: '92vw', top: 0}}
        centered
        >

        {data?.services && <FiveServiceGridView ls={data.summary} indexes={[0,1,2,3,4]} />}
        <Typography style={{ fontSize: 8, letterSpacing: "0.5rem", marginTop: 50 }}>
            SUMMARY OFF THE STRATEGIC ADVANTAGES
        </Typography>
        
        </Modal>
    )
}

export default ConclusionModal;