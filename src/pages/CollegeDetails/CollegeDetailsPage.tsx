import { useParams } from "react-router-dom";

import { useCollegeDetails } from "../../features/colleges/hooks/useCollegeDetails";

import CollegeOverview from "../../features/colleges/components/CollegeOverview";

import CoursesSection from "../../features/colleges/components/CoursesSection";

import PlacementSection from "../../features/colleges/components/PlacementSection";

import ReviewSection from "../../features/colleges/components/ReviewSection";

export default function CollegeDetailsPage() {
  const { id } =
    useParams();

  const {
    data: college,
    isLoading,
  } =
    useCollegeDetails(
      id || ""
    );

  if (isLoading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  if (!college) {
    return (
      <div className="p-6">
        College not found
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6">
      <CollegeOverview
        overview={
          college.overview
        }
      />

      <CoursesSection
        courses={
          college.courses
        }
      />

      <PlacementSection
        placements={
          college.placements
        }
      />

      <ReviewSection
        reviews={
          college.reviews
        }
      />
    </div>
  );
}