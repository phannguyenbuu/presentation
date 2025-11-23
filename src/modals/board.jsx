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
const { TabPane } = Tabs;

export const ServiceGridView = ({ls, indexes}) => 
<>

    <Row gutter={[50, 24]}>
      {indexes.map((index) => (
        <Col key={index} xs={24} sm={12} md={6} spacing={10}>
          <SinglePanel {...ls[index]}/>
        </Col>
      ))}
    </Row>
  
</>;

const BoardModal = ({}) => {
    const {modalOpens, setModalOpens} = useGlobal();
    const [data, setData] = useState(null);
    
    useEffect(() => {
        if (infor && Object.keys(infor).length > 0) {
            setData(infor);
        }
    }, [infor]);

    return (
        <Modal
        open={modalOpens[4]}
        onCancel={() => setModalOpens(list => list.map((open, i) => false))}
        footer={null}
        // title={"Statistics"}
        style={{minWidth: '92vw', top: 0, minHeight:'80vh'}}
        centered
        >

                <CustomNavTab
                    height="100%"
                    // maxHeight="65vh"
                    minHeight="80vh"
                    tabs={["board_33", "board_34", "board_35","board_36"].map((keyName, idx) => ({
                        tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                        key: (idx + 2).toString(),
                        content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                    }))}
                />

            
        </Modal>
    )
}

export default BoardModal;