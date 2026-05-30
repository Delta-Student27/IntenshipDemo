import CollegeCard from "./CollegeCard";
import type { College } from "../types/college.types";

interface Props {
  colleges: College[];
}

export default function CollegeGrid({ colleges }: Props) {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
      {colleges.map((college) => (
        <CollegeCard key={college.id} college={college} />
      ))}
    </div>
  );
}