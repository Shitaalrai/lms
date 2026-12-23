import React from "react";
import { useOutletContext } from "react-router-dom";
import TrainerClassesPage from "../TrainerClassesPage";

const CourseClassesPage = () => {
  const { courseData } = useOutletContext();

  return <TrainerClassesPage courseId={courseData?.id} />;
};

export default CourseClassesPage;
