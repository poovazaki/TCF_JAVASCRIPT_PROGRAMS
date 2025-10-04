let car={
    name:"BMW",
    model:"X5",
    color:"Black",
    Price:50000,
    onRoadPrice(Price){
        return Price*10
    }
};
console.log(car.onRoadPrice(car.Price));