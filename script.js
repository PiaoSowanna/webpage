var app = angular.module('anomalist', []);

app.directive('topMenu', function() {
   return {
      templateUrl: '/webpage/menu.html',
      scope: {
        active: '@'
      }
   };
});

app.directive('carousel', function() {
   return {
      templateUrl: '/webpage/carousel.html'
   };
});

app.controller('FrontPageCarousel', function($scope){
  $scope.slides = [];
});

app.controller('MuseumCarousel', function($scope){
  $scope.slides = [
    {
      imageP: '/webpage/img/homeP.jpg',
      imageL: '/webpage/img/homeL.jpg'
    },
    {
      imageP: '/webpage/img/homeP.jpg',
      imageL: '/webpage/img/homeL.jpg'
    },
    {
      imageP: '/webpage/img/homeP.jpg',
      imageL: '/webpage/img/homeL.jpg'
    },
    {
      imageP: '/webpage/img/homeP.jpg',
      imageL: '/webpage/img/homeL.jpg'
    }
  ];
});

app.controller('BoligCarousel', function($scope){
  $scope.slides = [
    {
      imageP: '/webpage/category/bolig/img/b01.jpg',
      imageL: '/webpage/category/bolig/img/b01W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b02.jpg',
      imageL: '/webpage/category/bolig/img/b02W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b03.jpg',
      imageL: '/webpage/category/bolig/img/b03W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b04.jpg',
      imageL: '/webpage/category/bolig/img/b04W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b05.jpg',
      imageL: '/webpage/category/bolig/img/b05W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b06.jpg',
      imageL: '/webpage/category/bolig/img/b06W.jpg'
    },
    {
      imageP: '/webpage/category/bolig/img/b07.jpg',
      imageL: '/webpage/category/bolig/img/b07W.jpg'
    }	
  ];
});

(function () {
  var user = "chayanon.sowanna";
  var domain = "gmail" + "." + "com";

  function setEmailLinks() {
    var links = document.querySelectorAll(".email-link");
    for (var i = 0; i < links.length; i++) {
      links[i].href = "mailto:" + user + "@" + domain;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setEmailLinks);
  } else {
    setEmailLinks();
  }
})();