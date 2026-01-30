import { CheckCircle, XCircle } from "lucide-react";

export default function Comparison() {
  const data = [
    {
      criteria: "Information Depth",
      propsoch: "80+ data points",
      others: "20-40 data points",
    },
    {
      criteria: "Transparency",
      propsoch: "Detailed pros & cons",
      others: "Only pros highlighted",
    },
    {
      criteria: "Data Accuracy",
      propsoch: "Verified by architects",
      others: "Loose verification",
    },
    {
      criteria: "Service Validity",
      propsoch: "Till you find your home",
      others: "Based on no. of contacts",
    },
    {
      criteria: "Data Sources",
      propsoch: "RERA, GMaps, CDP etc.",
      others: "Added by developer & broker",
    },
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
          <p className="text-orange-600 font-semibold mb-2">What makes us different?</p>
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Our homebuyers say we're refreshing, <br />
            intelligent and supportive. Here's why.
          </h2>
        </div>

        <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
          {/* Desktop/table view */}
          <div className="hidden md:block">
            <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-sm font-bold text-gray-900 uppercase tracking-wider w-1/3">
                  What you care about
                </th>
                <th scope="col" className="px-6 py-4 text-left text-sm font-bold text-orange-600 uppercase tracking-wider w-1/3 bg-orange-50/50">
                  Propsoch
                </th>
                <th scope="col" className="px-6 py-4 text-left text-sm font-bold text-gray-500 uppercase tracking-wider w-1/3 bg-gray-100/50">
                  Online portals <span className="block text-xs font-normal normal-case">(Housing/99Acres/Magicbricks)</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.criteria}
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-900 font-semibold bg-orange-50/30">
                      <div className="flex items-center text-orange-600">
                        {item.propsoch}
                      </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-500 bg-gray-100/30">
                     {item.others}
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <div className="md:hidden divide-y divide-gray-200">
            {data.map((item, idx) => (
              <div key={idx} className="p-4 bg-white">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">{item.criteria}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-sm font-semibold text-orange-600">Propsoch</div>
                  <div className="text-sm text-gray-600">Online portals</div>
                  <div className="col-span-2 text-gray-800 font-medium">{item.propsoch}</div>
                  <div className="col-span-2 text-gray-500">{item.others}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
