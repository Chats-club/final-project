import React from "react";
import { FilterOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import "./Me.css";
import AvatarUpload from "../me/AvartarUpload";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import {
  GiftOutlined,
  HistoryOutlined,
  CustomerServiceOutlined,
  StarOutlined,
} from "@ant-design/icons";
import {
  FileTextFilled,
  ContactsFilled,
  SettingFilled,
  KeyOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { Button, Layout, Menu, theme } from "antd";
const { Header, Sider, Content } = Layout;
const Me = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <>
      <div className="me w-full">
        <div>
          <div className="footer-me h-25 bg-gray-700 flex flex-col">
            <FilterOutlined
              style={{ color: "white", fontSize: "24px" }}
              className="flex justify-end m-3"
            />
            <ArrowLeftOutlined
              style={{ color: "white", fontSize: "24px" }}
              className="flex justify-start ml-2.5 bg-amber-300 rounded-full w-6 h-6"
            />
            <h1 className="text-amber-100 flex justify-center tranformtransform -translate-y-5">
              My Profile
            </h1>
          </div>
        </div>
      </div>

      <Layout className="mt-4">
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="demo-logo-vertical" />

          <h2 className="mt-5">Our service</h2>

          <Menu
            className="mb-4"
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              {
                key: "1",
                icon: <GiftOutlined />,
                label: "Voucher",
              },
              {
                key: "2",
                icon: <HistoryOutlined />,
                label: "History",
              },
              {
                key: "3",
                icon: <StarOutlined />,
                label: "Tier",
              },
              {
                key: "4",
                icon: <CustomerServiceOutlined />,
                label: "Support",
              },
            ]}
          />
          <h2>Setting</h2>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              {
                key: "1",
                icon: <FileTextFilled />,
                label: "Your Account",
              },
              {
                key: "2",
                icon: <ContactsFilled />,
                label: "Contact us",
              },
              {
                key: "3",
                icon: <SettingFilled />,
                label: "Setting",
              },
              {
                key: "4",
                icon: <KeyOutlined />,
                label: "Change password",
              },
              {
                key: "5",
                icon: <LogoutOutlined />,
                label: "Logout",
              },
            ]}
          />
        </Sider>
        <Layout>
          <Header style={{ padding: 0, background: colorBgContainer }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: "16px",
                width: 64,
                height: 64,
              }}
            />
          </Header>
          <Content
            style={{
              margin: "24px 16px",
              padding: 24,
              minHeight: 500,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
           <AvatarUpload/>
          </Content>
        </Layout>
      </Layout>
    </>
  );
};

export default Me;
