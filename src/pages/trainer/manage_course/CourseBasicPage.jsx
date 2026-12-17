import React from "react";
import CourseBuilderPage from "./CourseBuilderPage";
import { useOutletContext } from "react-router-dom";

const CourseBasicPage = () => {
    const {courseData} = useOutletContext()
  console.log(courseData,"hey");
  
  return (
    <CourseBuilderPage
      title="Edit course"
      subtitle="Update the course title and category. Your changes are saved with this course."
      submitLabel="Save changes"
      courseTitle={courseData.title}
    />
  );
};

export default CourseBasicPage;
