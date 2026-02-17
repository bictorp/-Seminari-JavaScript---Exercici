
// Objective: Practice array manipulation using functional patterns (filter, map, reduce, and destructuring) by processing real data from an API.
// Filter: Only include users whose id is an even number.
// Transform: Create a new array of objects containing only the id, name, and the city (extracted from the nested address object).
// Add: Insert a "Guest User" at the beginning of the list without mutating the original result.
// Statistics: Calculate the total number of characters in all usernames combined using reduce.

fetch('https://jsonplaceholder.typicode.com/users/')
  .then(response => response.json())
  .then(users => {

      // 1. Filter even IDs
      const evenUsers = users.filter(user => user.id % 2 === 0);
      
      // 2. Map to clean objects
      const cleanUsers = evenUsers.map(({ id, name, address: { city } }) => {
          return { id, name, city };
      });

      // 3. Add Guest User
      const guest = { id: 0, name: "Guest User", city: "Unknown" };
      const finalUsers = [guest, ...cleanUsers];

      // 4. Reduce to count total characters
      const totalChars = finalUsers.reduce((acc, user) => {
          return acc + user.name.length;
      }, 0);

      
      console.log("--- Processed Users ---");
      console.log(finalUsers);

      console.log("--- Statistics ---");
      console.log(`Total characters in names: ${totalChars}`);
  });
