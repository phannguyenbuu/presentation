import { Tabs, Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import React, { useState } from 'react';

const { TabPane } = Tabs;

const animations = [
  { inkBar: true, tabPane: true }, // slide (mặc định)
  { inkBar: false, tabPane: { enter: "fadeIn", leave: "fadeOut" } }, // fade (custom)
  { inkBar: false, tabPane: { enter: "zoomIn", leave: "zoomOut" } }, // zoom (custom)
];

const getRandomAnimation = () => {
  const idx = Math.floor(Math.random() * animations.length);
  return animations[idx];
};

const CustomNavTab = ({tabs,...props}) => {
  const [activeKey, setActiveKey] = useState(tabs[0]?.key || "");
  const [animation, setAnimation] = useState(getRandomAnimation());

  const onChange = key => {
    setActiveKey(key);
    setAnimation(getRandomAnimation());
  };

  const goPrev = () => {
    const currIndex = tabs.findIndex(t => t.key === activeKey);
    if (currIndex > 0) setActiveKey(tabs[currIndex - 1].key);
  };
  const goNext = () => {
    const currIndex = tabs.findIndex(t => t.key === activeKey);
    if (currIndex < tabs.length - 1) setActiveKey(tabs[currIndex + 1].key);
  };

  return (
    <>
    {tabs.length > 1 &&
      <div style={{ marginBottom: 10 }}>
        <Button icon={<LeftOutlined />} onClick={goPrev} disabled={activeKey === tabs[0]?.key} />
        <Button
          icon={<RightOutlined />}
          onClick={goNext}
          disabled={
            
            tabs.findIndex(t => t.key === activeKey) === tabs.length - 1
          }
          style={{ marginLeft: 8 }}
        />
      </div>}

      <Tabs activeKey={activeKey} onChange={onChange} animated={false} style={{...props}}>
        {tabs.map(t => (
          <TabPane tab={t.tab} key={t.key}
          className={activeKey === t.key ? 'custom-tab-pane' : ''}>
            {t.content}
        </TabPane>
        ))}
      </Tabs>
    </>
  );
};

export default CustomNavTab;
