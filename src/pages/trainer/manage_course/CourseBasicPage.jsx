import React from "react";
import CourseBuilderPage from "./CourseBuilderPage";
import { useOutletContext } from "react-router-dom";

const CourseBasicPage = () => {
  const { courseData, categoryList } = useOutletContext()

  return (
    <CourseBuilderPage
      title="Edit course"
      subtitle="Update the course title and category. Your changes are saved with this course."
      submitLabel="Update changes"
      courseTitle={courseData?.title ?? ""}
      categoryList={categoryList ?? []}
      selectedCategory={courseData?.category?.id ?? ""}
      slug={courseData.slug}
    />
  );
};

export default CourseBasicPage;
