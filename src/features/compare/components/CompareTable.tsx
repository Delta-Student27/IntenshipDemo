import { useCompareStore } from "../store/compareStore";

export default function CompareTable() {
  const {
    colleges,
  } = useCompareStore();

  if (colleges.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-3 text-left">
              Criteria
            </th>

            {colleges.map(
              (college) => (
                <th
                  key={college.id}
                  className="border p-3"
                >
                  {college.name}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border p-3 font-medium">
              Location
            </td>

            {colleges.map(
              (college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  {
                    college.location
                  }
                </td>
              )
            )}
          </tr>

          <tr>
            <td className="border p-3 font-medium">
              Fees
            </td>

            {colleges.map(
              (college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  ₹
                  {college.fees.toLocaleString()}
                </td>
              )
            )}
          </tr>

          <tr>
            <td className="border p-3 font-medium">
              Rating
            </td>

            {colleges.map(
              (college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  {
                    college.rating
                  }
                </td>
              )
            )}
          </tr>

          <tr>
            <td className="border p-3 font-medium">
              Highest Package
            </td>

            {colleges.map(
              (college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  ₹
                  {college.highestPackage.toLocaleString()}
                </td>
              )
            )}
          </tr>

          <tr>
            <td className="border p-3 font-medium">
              Average Package
            </td>

            {colleges.map(
              (college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  ₹
                  {college.averagePackage.toLocaleString()}
                </td>
              )
            )}
          </tr>
        </tbody>
      </table>
    </div>
  );
}