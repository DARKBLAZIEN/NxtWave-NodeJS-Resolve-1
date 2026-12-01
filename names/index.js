const listOfNames = require('../country/state/city/index')
const getFirstNames = require('../utilities/utils/index')

function getPeopleInCity(listOfNames) {
  listOfFirstNames = getFirstNames(listOfNames)
  return listOfFirstNames
}

module.exports = getPeopleInCity

// Test Case Failures:

// Test Case 4: The first names of the people should be obtained by using the imported utility function
// ↳ TypeError: Cannot read properties of undefined (reading '0')

// Test Case 5: The exported function from the file 'index.js' of 'names' directory should return the first names of the people
// ↳ TypeError: names is not a function
