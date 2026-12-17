var siteRoot = new URL('.', document.currentScript.src).pathname;
var app = angular.module('anomalist', []);

app.directive('topMenu', function() {
   return {
      templateUrl: siteRoot + 'menu.html?v=20261217-portfolio-urls',
      link: function(scope) { scope.siteRoot = siteRoot; },
      scope: {
        active: '@'
      }
   };
});

app.directive('carousel', function() {
   return {
      templateUrl: siteRoot + 'carousel.html'
   };
});

app.controller('FrontPageCarousel', function($scope){
  $scope.slides = [
    { imageL: siteRoot + 'img/home-timber-interior.jpg', imageP: siteRoot + 'img/home-timber-interior.jpg', caption: 'Timber interior with a dark ceiling' },
    { imageL: siteRoot + 'img/home-landscape-exterior.jpg', imageP: siteRoot + 'img/home-landscape-exterior.jpg', caption: 'Building exterior in a wooded landscape' },
    { imageL: siteRoot + 'img/home-library-interior.jpg', imageP: siteRoot + 'img/home-library-interior.jpg', caption: 'Library interior with a central courtyard' },
    { imageL: siteRoot + 'img/Home carousel 05.png', imageP: siteRoot + 'img/Home carousel 05.png', caption: 'Sansiri Residence living room' },
    { imageL: siteRoot + 'design/img/commercial/img24b.png', imageP: siteRoot + 'design/img/commercial/img24b.png', caption: 'Neur Koo beef noodle restaurant' },
    { imageL: siteRoot + 'design/img/residential/img12b.jpg', imageP: siteRoot + 'design/img/residential/img12b.jpg', caption: 'Loft House living room' },
    { imageL: siteRoot + 'img/Home carousel 01.png', imageP: siteRoot + 'img/Home carousel 01.png', caption: 'Japanese Barbecue Restaurant interior' },
    { imageL: siteRoot + 'img/home-patom-exterior.png', imageP: siteRoot + 'img/home-patom-exterior.png', caption: 'Patom Village learning centre exterior' },
    { imageL: siteRoot + 'design/img/educational/img54b.png', imageP: siteRoot + 'design/img/educational/img54b.png', caption: 'Patom Village learning centre cafe' },
    { imageL: siteRoot + 'img/home-uselessland-welcome.png', imageP: siteRoot + 'img/home-uselessland-welcome.png', caption: 'Uselessland: the land of unusual creativity' },
    { imageL: siteRoot + 'learning/img/events/bkkdw-exhibition-photo.jpg', imageP: siteRoot + 'learning/img/events/bkkdw-exhibition-photo.jpg', caption: 'Bangkok Design Week exhibition' },
    { imageL: siteRoot + 'img/home-team-workshop.jpg', imageP: siteRoot + 'img/home-team-workshop.jpg', caption: 'Participants at a team workshop' },
    { imageL: siteRoot + 'img/home-uselessland-workshop-moments.jpg', imageP: siteRoot + 'img/home-uselessland-workshop-moments.jpg', caption: 'Participants sharing ideas at a workshop' },
    { imageL: siteRoot + 'img/home-uselessland-workshop.jpg', imageP: siteRoot + 'img/home-uselessland-workshop.jpg', caption: 'Participants at a Uselessland workshop' }
  ];
});

app.controller('MuseumCarousel', function($scope){
  $scope.slides = [
    {
      imageP: siteRoot + 'img/homeP.jpg',
      imageL: siteRoot + 'img/homeL.jpg'
    },
    {
      imageP: siteRoot + 'img/homeP.jpg',
      imageL: siteRoot + 'img/homeL.jpg'
    },
    {
      imageP: siteRoot + 'img/homeP.jpg',
      imageL: siteRoot + 'img/homeL.jpg'
    },
    {
      imageP: siteRoot + 'img/homeP.jpg',
      imageL: siteRoot + 'img/homeL.jpg'
    }
  ];
});

app.controller('BoligCarousel', function($scope){
  $scope.slides = [
    {
      imageP: siteRoot + 'category/bolig/img/b01.jpg',
      imageL: siteRoot + 'category/bolig/img/b01W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b02.jpg',
      imageL: siteRoot + 'category/bolig/img/b02W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b03.jpg',
      imageL: siteRoot + 'category/bolig/img/b03W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b04.jpg',
      imageL: siteRoot + 'category/bolig/img/b04W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b05.jpg',
      imageL: siteRoot + 'category/bolig/img/b05W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b06.jpg',
      imageL: siteRoot + 'category/bolig/img/b06W.jpg'
    },
    {
      imageP: siteRoot + 'category/bolig/img/b07.jpg',
      imageL: siteRoot + 'category/bolig/img/b07W.jpg'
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