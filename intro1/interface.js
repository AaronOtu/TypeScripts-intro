"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var personnel = {
    id: 1,
    email: "test@gmail.com",
    password: "test123",
    startTrail: function () { return "trail started"; },
    start: function () {
        return "trail started";
    },
    getCoupon: function (couponName) { return 89; },
    githubToken: "1234567890",
    role: "admin" /* Role.ADMIN */,
};
personnel.email;
console.log(personnel.start());
var NewBorn = /** @class */ (function () {
    function NewBorn() {
    }
    NewBorn.prototype.start = function () {
        throw new Error("Method not implemented.");
    };
    NewBorn.prototype.getCoupon = function (couponName) {
        console.log("".concat(couponName, " number is"));
        return 9;
    };
    return NewBorn;
}());
var child = new NewBorn();
;
console.log("".concat(child.getCoupon("Awura Abena")));
