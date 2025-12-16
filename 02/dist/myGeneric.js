"use strict";
const score = [1, 2, 3, 4, 5];
const names = ["Aaron", "Otu", "John", "Doe"];
const mixed = [1, "Aaron", 2, "Otu", 3, "John", 4, "Doe"];
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
function identityThree(val) {
    return val;
}
function identityFour(val) {
    return val;
}
identityFour("Hello World");
identityFour({});
function getSearchProducts(products) {
    const myIndex = 3;
    return products[myIndex];
}
const getMoreSearchProducts = (products) => {
    const myIndex = 2;
    return products.slice(myIndex, myIndex + 3);
};
const getMoreSearchProductsTwo = (products, user) => {
    const myIndex = 2;
    console.log(user);
    return products.slice(myIndex, myIndex + 3);
};


