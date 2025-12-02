// const filterVipUsers = (users, vipUserIdsSet) => {
//   const vipUserObjects = [];

//   for (let i = 0; i < users.length; i++) {
//     const user = users[i];
//     if (vipUserIdsSet.has(user.id)) {
//       vipUserObjects.push(user);
//     }
//   }

//   return vipUserObjects;
// };

const filterVipUsers = (users, vipUserIdsSet) => {
  const vipUserObjects = users.filter((user) =>{
    return vipUserIdsSet.has(user.id)
  })
  return vipUserObjects
}

// const multiplicativeAverage = (nums) => {
//   let product = 1;

//   for (let i = 0; i < nums.length; i++) {
//     const num = nums[i];
//     product *= num;
//   }

//   return product / nums.length;
// };

const multiplicativeAverage = (nums) => {
  const product = nums.reduce((acc, num) => {
    return acc * num
  }, 1)
  return product / nums.length
}

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
