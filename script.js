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
  $scope.slides = [
    { imageL: '/webpage/img/home-timber-interior.jpg', imageP: '/webpage/img/home-timber-interior.jpg', caption: 'Timber interior with a dark ceiling' },
    { imageL: '/webpage/img/home-landscape-exterior.jpg', imageP: '/webpage/img/home-landscape-exterior.jpg', caption: 'Building exterior in a wooded landscape' },
    { imageL: '/webpage/img/home-library-interior.jpg', imageP: '/webpage/img/home-library-interior.jpg', caption: 'Library interior with a central courtyard' },
    { imageL: '/webpage/img/Home carousel 05.png', imageP: '/webpage/img/Home carousel 05.png', caption: 'Sansiri Residence living room' },
    { imageL: '/webpage/design/img/commercial/img24b.png', imageP: '/webpage/design/img/commercial/img24b.png', caption: 'Neur Koo beef noodle restaurant' },
    { imageL: '/webpage/design/img/residential/img12b.jpg', imageP: '/webpage/design/img/residential/img12b.jpg', caption: 'Loft House living room' },
    { imageL: '/webpage/img/Home carousel 01.png', imageP: '/webpage/img/Home carousel 01.png', caption: 'Japanese Barbecue Restaurant interior' },
    { imageL: '/webpage/img/home-patom-exterior.png', imageP: '/webpage/img/home-patom-exterior.png', caption: 'Patom Village learning centre exterior' },
    { imageL: '/webpage/design/img/educational/img54b.png', imageP: '/webpage/design/img/educational/img54b.png', caption: 'Patom Village learning centre cafe' },
    { imageL: '/webpage/img/home-uselessland-welcome.png', imageP: '/webpage/img/home-uselessland-welcome.png', caption: 'Uselessland: the land of unusual creativity' },
    { imageL: '/webpage/learning/img/events/bkkdw-exhibition-photo.jpg', imageP: '/webpage/learning/img/events/bkkdw-exhibition-photo.jpg', caption: 'Bangkok Design Week exhibition' },
    { imageL: '/webpage/img/home-team-workshop.jpg', imageP: '/webpage/img/home-team-workshop.jpg', caption: 'Participants at a team workshop' },
    { imageL: '/webpage/img/home-uselessland-workshop-moments.jpg', imageP: '/webpage/img/home-uselessland-workshop-moments.jpg', caption: 'Participants sharing ideas at a workshop' },
    { imageL: '/webpage/img/home-uselessland-workshop.jpg', imageP: '/webpage/img/home-uselessland-workshop.jpg', caption: 'Participants at a Uselessland workshop' }
  ];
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