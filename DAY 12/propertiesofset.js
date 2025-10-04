//delete a pa

let set=new Set();
set.add(1);
set.add(2);
set.add(3);
set.add(2);
set.delete(2);
console.log(set);

//to check the particular value is present or not
console.log(set.has(3));

//size of set
console.log(set.size);

//to remove all values
set.clear();
console.log(set);