import React from "react";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

const CourseSettingsPage = () => (
  <div className="flex flex-col gap-4">
    <div className="card">
      <p className="text-md font-bold border-b border-b-gray-200 pb-2">Course Status</p>
      <div className="py-3 flex justify-between">
        <div>
          <p className="text-[13px] font-bold ">Draft</p>
          <p className="text-gray-500 text-[12px] w-[13rem] md:w-auto">only you can see this course. Submit it when it is ready.</p>
        </div>
        <div>
          <Button btnType="primary">Submit for review</Button>
        </div>
      </div>
    
    </div>

    <div className="card">
      <p className="text-md font-bold mb-1">Course Link</p>
          <p className="text-gray-500 text-[12px]">Learners open your course at this address. It cannot be changed.</p>
      <div className="py-3 flex gap-2">
        <div className="w-[95%]">
          <Input  placeholder="lms.lunar.sanamtamang.com.np/courses/react-nextjs-bootcamp" />
        </div>
        <div>
          <Button btnType="secondary">copy</Button>
        </div>
      </div>
    
    </div>

    <div className="card !border-red-300">
      <p className="text-md font-bold border-b border-b-gray-200 pb-2">Archive this course</p>
      <div className="py-3 flex justify-between">
        <div>
          <p className="text-[13px] font-bold ">Archive course</p>
          <p className="text-gray-500 text-[12px]">The course is hidden from learners and from search. You can brint it back at any time.</p>
        </div>
        <div>
          <Button btnType="reject">Archive</Button>
        </div>
      </div>
    
    </div>
  </div>
);

export default CourseSettingsPage;
