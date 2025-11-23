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

const TownShipModal = ({}) => {
    const {modalOpens, setModalOpens} = useGlobal();
    const [data, setData] = useState(null);

    useEffect(() => {
        if (infor && Object.keys(infor).length > 0) {
            setData(infor);
        }
    }, [infor]);

    return (
        <Modal
        open={modalOpens[0]}
        onCancel={() => setModalOpens(list => list.map((open, i) => false))}
        footer={null}
        // title={"TOWNSHIP OPERATION STRATEGY"}
        style={{minWidth: '92vw', top: 0}}
        centered
        >
            <Tabs tabPosition="left" style={{ height: '100%', marginTop: 10, maxHeight: '80vh', minHeight: '80vh', }}>
                <TabPane tab="OVERVIEW" key="1">
                <CustomNavTab
                    height="100%"
                    maxHeight="65vh"
                    minHeight="65vh"
                    tabs={[
                        {
                        tab: "1. Core Business",
                        key: "1",
                        content: (
                            <>
                            {data?.services && <ServiceGridView ls={data.services} indexes={[0,1,2,3]} />}
                            <Typography style={{ fontSize: 8, letterSpacing: "0.5rem", marginTop: 50 }}>
                                WILL BE UPGRADED IN THE FUTURE
                            </Typography>
                            </>
                        ),
                        },
                        // Nối mảng map với các tab tiếp theo
                        ...["overview01", "overview02", "overview03"].map((keyName, idx) => ({
                        tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                        key: (idx + 2).toString(),
                        content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                        })),
                    ]}
                />

                </TabPane>

                <TabPane tab="CURRENT PROVIDED SERVICES" key="2">
                    <CustomNavTab
                    height="100%"
                    maxHeight="65vh"
                    minHeight="65vh"
                    tabs={["current00", "current1.1", "current1.2","current1.3",
                        "current2.1","current2.2","current2.3"].map((keyName, idx) => ({
                        tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                        key: (idx + 2).toString(),
                        content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                        }))
                    }/>
                </TabPane>
                <TabPane tab="ADDITIONAL SERVICES" key="3">
                    <CustomNavTab
                        height="100%"
                        maxHeight="65vh"
                        minHeight="65vh"
                        tabs={["highend1.1", "highend1.2", "highend1.3","repair",
                            "landscaping01","landscaping02","consulting",
                            "add_services"].map((keyName, idx) => ({
                            tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                            key: (idx + 2).toString(),
                            content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                            }))
                        }/>
                </TabPane>
                <TabPane tab="STRATEGIC RATIONALE" key="4">
                    <CustomNavTab
                    height="100%"
                    maxHeight="65vh"
                    minHeight="65vh"
                    tabs={["strategic_rationale"].map((keyName, idx) => ({
                        tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                        key: (idx + 2).toString(),
                        content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                        }))
                    }/>
                </TabPane>
                <TabPane tab="IMPLEMENTATION ROADMAP" key="5">
                    <CustomNavTab
                        height="100%"
                        maxHeight="65vh"
                        minHeight="65vh"
                        tabs={["roadmap"].map((keyName, idx) => ({
                            tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                            key: (idx + 2).toString(),
                            content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                            }))
                        }/>
                </TabPane>

            </Tabs>
            
        </Modal>
    )
}

export default TownShipModal;