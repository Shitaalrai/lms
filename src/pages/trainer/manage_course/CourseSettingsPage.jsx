import React from "react";
import Button from "../../../components/ui/Button";

const CourseSettingsPage = () => (
  <div className="card">
    <p className="text-md font-bold border-b border-b-gray-200 pb-2">Course Status</p>
    <div className="py-3 flex justify-between">
      <div>
        <p className="text-[13px] font-bold ">Draft</p>
        <p className="text-gray-500 text-[12px]">only you can see this course. Submit it when it is ready.</p>
      </div>
      <div>
        <Button btnType="primary">Submit for review</Button>
      </div>
    </div>
    
  </div>
);

export default CourseSettingsPage;
