import { useMemo } from 'react'

/**
 * PersonList Component
 * Displays list of registered persons
 * Can render as card list or table view
 * Receives persons data as props and handles deletions
 */
function PersonList({ persons, onDeletePerson, isTableView = false }) {
  // Sort persons by registration time (newest first)
  const sortedPersons = useMemo(() => {
    return [...persons].sort((a, b) => b.id - a.id)
  }, [persons])

  // Table view for desktop display
  if (isTableView) {
    return (
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 border-b-2 border-gray-400">
            <th className="px-4 py-3 text-left font-bold text-gray-700">ID</th>
            <th className="px-4 py-3 text-left font-bold text-gray-700">Full Name</th>
            <th className="px-4 py-3 text-left font-bold text-gray-700">Email</th>
            <th className="px-4 py-3 text-left font-bold text-gray-700">Phone</th>
            <th className="px-4 py-3 text-left font-bold text-gray-700">Age</th>
            <th className="px-4 py-3 text-left font-bold text-gray-700">Gender</th>
            <th className="px-4 py-3 text-center font-bold text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedPersons.map((person, index) => (
            <tr 
              key={person.id} 
              className={`border-b border-gray-300 hover:bg-gray-50 transition ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              <td className="px-4 py-3 text-gray-800">{index + 1}</td>
              <td className="px-4 py-3 text-gray-800 font-medium">{person.fullName}</td>
              <td className="px-4 py-3 text-gray-700">{person.email}</td>
              <td className="px-4 py-3 text-gray-700">{person.phone}</td>
              <td className="px-4 py-3 text-gray-700">{person.age}</td>
              <td className="px-4 py-3 text-gray-700">{person.gender}</td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => onDeletePerson(person.id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded transition duration-200"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  // Card view for mobile/responsive display
  return (
    <div className="space-y-4">
      {sortedPersons.map((person) => (
        <div 
          key={person.id} 
          className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-blue-500"
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-bold text-gray-800">{person.fullName}</h3>
            <button
              onClick={() => onDeletePerson(person.id)}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-2 rounded text-sm transition duration-200"
            >
              Delete
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-gray-600">Email</p>
              <p className="text-gray-800 font-medium break-all">{person.email}</p>
            </div>
            <div>
              <p className="text-gray-600">Phone</p>
              <p className="text-gray-800 font-medium">{person.phone}</p>
            </div>
            <div>
              <p className="text-gray-600">Age</p>
              <p className="text-gray-800 font-medium">{person.age}</p>
            </div>
            <div>
              <p className="text-gray-600">Gender</p>
              <p className="text-gray-800 font-medium">{person.gender}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PersonList
