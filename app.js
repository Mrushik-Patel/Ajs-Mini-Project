var app = angular.module("myApp", ["ngRoute"]);

app.config(function($routeProvider) {
    $routeProvider
    .when("/", {
        templateUrl: "home.html",
        controller: "homeCtrl"
    })
    .when("/add", {
        templateUrl: "add.html",
        controller: "addCtrl"
    })
    .when("/view", {
        templateUrl: "view.html",
        controller: "viewCtrl"
    })
    .otherwise({
        redirectTo: "/"
    });
});

app.factory("productService", function() {
    var products = [];
    return {
        get: function() { return products; },
        add: function(p) { products.push(p); },
        remove: function(i) { products.splice(i,1); }
    };
});

app.controller("homeCtrl", function($scope, productService) {
    $scope.total = productService.get().length;
});

app.controller("addCtrl", function($scope, productService) {
    $scope.product = {};
    $scope.addProduct = function() {
        if ($scope.productForm.$valid) {
            productService.add($scope.product);
            $scope.product = {};
            alert("Product Added");
        }
    };
});

app.controller("viewCtrl", function($scope, productService) {
    $scope.products = productService.get();
    $scope.deleteProduct = function(i) {
        productService.remove(i);
    };
});