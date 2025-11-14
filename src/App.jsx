import { useState, useEffect } from 'react'
import PersonForm from './components/PersonForm'
import PersonList from './components/PersonList'

/**
 * App Component
 * Main component that manages global state of persons
 * Handles adding new persons and displaying the list
 */
function App() {
  const [persons, setPersons] = useState([])
  const [successMessage, setSuccessMessage] = useState('')

  // Load persons from localStorage on component mount
  useEffect(() => {
    const savedPersons = localStorage.getItem('persons')
    if (savedPersons) {
      setPersons(JSON.parse(savedPersons))
    }
  }, [])

  // Save persons to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('persons', JSON.stringify(persons))
  }, [persons])

  /**
   * Handle adding a new person
   * Receives form data from PersonForm component
   * Adds unique ID and appends to persons list
   */
  const handleAddPerson = (newPerson) => {
    const personWithId = {
      ...newPerson,
      id: Date.now() // Simple ID generation
    }
    setPersons([...persons, personWithId])
    
    // Show success message and clear after 3 seconds
    setSuccessMessage('✓ Person registered successfully!')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  /**
   * Handle deleting a person by ID
   */
  const handleDeletePerson = (id) => {
    setPersons(persons.filter(person => person.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Person Registration System
          </h1>
          <p className="text-gray-600">Register and manage persons efficiently</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg animate-pulse">
            {successMessage}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Registration Form */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Register Person
            </h2>
            <PersonForm onAddPerson={handleAddPerson} />
          </div>

          {/* Persons List */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Registered Persons ({persons.length})
            </h2>
            {persons.length > 0 ? (
              <PersonList 
                persons={persons} 
                onDeletePerson={handleDeletePerson}
              />
            ) : (
              <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
                <p>No persons registered yet. Add one using the form!</p>
              </div>
            )}
          </div>
        </div>

        {/* Table View for Desktop */}
        {persons.length > 0 && (
          <div className="mt-12 bg-white p-8 rounded-lg shadow-md overflow-x-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              All Persons (Table View)
            </h2>
            <PersonList 
              persons={persons} 
              onDeletePerson={handleDeletePerson}
              isTableView={true}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
