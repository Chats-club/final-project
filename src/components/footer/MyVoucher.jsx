import React from 'react'
import { FilterOutlined,ArrowLeftOutlined } from '@ant-design/icons'
import { Tabs } from 'antd'
const MyVoucher = () => {
  return (
    <div>
      <div className="footer-vc h-30 bg-gray-700 flex flex-col">
        <FilterOutlined style={{ color: "white" , fontSize:"24px"}} className='flex justify-end m-3'/>
        <ArrowLeftOutlined style={{ color: "white",fontSize:"24px" }} className='flex justify-start ml-2.5 bg-amber-300 rounded-full w-6 h-6'/>
         <h1 className="text-amber-100 flex justify-center tranformtransform -translate-y-5" >My Voucher</h1>
      </div>
       <Tabs
          className="mt-0.5"
          defaultActiveKey="1"
          items={[
            {
              label: "Available",
              key: "1",
              children: "Tab 1",
            },
            {
              label: "Process",
              key: "2",
              children: "Tab 2",
            },
            {
              label: "Rejected",
              key: "3",
              children:"Tab 3",
            },
              {
              label: "Void",
              key: "4",
              children:"Tab 4",
            },
              {
              label: "Used",
              key: "5",
              children:"Tab 5",
            },
              {
              label: "Expired",
              key: "6",
              children:"Tab 6",
            },
          ]}
        />
    </div>
  )
}

export default MyVoucher
