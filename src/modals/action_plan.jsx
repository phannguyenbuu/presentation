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


const ActionPlanModal = ({}) => {
    const {modalOpens, setModalOpens} = useGlobal();
    const [data, setData] = useState(null);

    useEffect(() => {
        if (infor && Object.keys(infor).length > 0) {
            setData(infor);
        }
    }, [infor]);

    return (
        <Modal
        open={modalOpens[2]}
        onCancel={() => setModalOpens(list => list.map((open, i) => false))}
        footer={null}
        // title={"CONCLUSION"}
        style={{minWidth: '92vw', top: 0}}
        centered
        >


            <CustomNavTab
                height="100%"
                maxHeight="65vh"
                minHeight="65vh"
                tabs={["action_plan"].map((keyName, idx) => ({
                    tab: data?.[keyName].tab, // Đặt tên tab phù hợp nếu cần
                    key: (idx + 2).toString(),
                    content: <AboutUsBackground data={data?.[keyName]} marginTop={0} marginLeft={50} />,
                    }))
            }/>
        
        </Modal>
    )
}

export default ActionPlanModal;