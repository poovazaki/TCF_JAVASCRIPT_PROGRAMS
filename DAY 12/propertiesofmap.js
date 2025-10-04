//to get value of particular key
let map=new Map();
map.set(1,"apple");
map.set(2,"banana");
map.set(3,"grapes");
console.log(map.get(2))

//to check particular key is present or not
console.log(map.has(3));
console.log(map.has(5));

//to delete particular key value pair
map.delete(1);
console.log(map);

//to remove all key value pairs
map.clear();
console.log(map);

//size of map
console.log(map.size);

