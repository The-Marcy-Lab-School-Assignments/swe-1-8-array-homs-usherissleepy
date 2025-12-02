// find
const getUserById = (users, id) => {
  const foundUser = users.find(function(user) {
    return user.id === id;
  })
  return foundUser
 };

// findIndex
const getIndexOfApple = (foods) => {
  const index = foods.findIndex(function(food){
    return food.name === "apple"
  })
  return index
 };

// reduce
const getSquaredTotal = (numbers) => {
  return numbers.reduce(function(total, num){
    return total + num * num
  }, 0)
 };

// every
const hasOnlyEvenNumbers = (numbers) => {
  if (numbers.length === 0) return false 
  return numbers.every(num => num % 2 === 0)
}

// some
const anyGreaterThan10 = numbers => numbers.some(num => num > 10)

// Use your judgement to decide which array method to use!
const roundAll = (numbers) => {
  return numbers.map((num) => {
    return Math.round(num)
  })
 };

const onlyStrings = (values) => {
  return values.filter((value) => {
    return typeof value === "string"
  })
 };

const stringsToLength = (strings) => {
  return strings.map((str) => {
    return str.length
  })
 };

const totalGreaterThanGiven = (numbers, amount) => {
  const total = numbers.reduce((sum, num) => {
    return sum + num
  }, 0)
  return total > amount
 };

const numberOfLongWords = (words) => {
  const longWords = words.filter((word) => {
    return word.length > 4
  })
  return longWords.length
 };

const numberOfCharacters = (str) => {
  return str.split("").reduce((counts, char) => {
    if (counts[char]) {
      counts[char] += 1
    } else {
      counts[char] = 1
    }
    return counts
  }, {})
 };

const removeJerkFromCompany = (people) => {
  const jerkIndex = people.findIndex((person) => {
    return person.personality === "jerk"
  })
  if (jerkIndex !== -1){
    people.splice(jerkIndex, 1)
  }
 };

const chosenCoordinates = (coordinates, target) => {
  return coordinates.find((pair) => {
    const sum = pair[0] + pair[1]
    return sum === target
  })
 };

// Sorting Functions
const sortWords = (words) => {
  const copy = [...words]
  copy.sort()
  return copy
 };

const sortNumbers = (nums) => {
  const copy = [...nums]
  copy.sort((a, b) => {
    return a - b
  })
  return copy
 };

const sortNumbersBetter = (nums, isDescending = false) => {
  const copy = [...nums]
  if (isDescending){
    copy.sort((a, b) => {
      return b - a
    })
  } else {
    copy.sort((a, b) => {
      return a - b
    })
  }
  return copy
 };

const sortUsersByOrder = (users) => {
  const copy = [...users]
  copy.sort((a, b) => {
    return a.order - b.order
  })
  return copy
 };

const sortUsersByName = (users) => {
  const copy = [...users]
  copy.sort((a, b) => {
    if (a.name < b.name){
      return -1
    }
    if (a.name > b.name) {
      return 1
    }
    return 0
  })
  return copy
 };

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
