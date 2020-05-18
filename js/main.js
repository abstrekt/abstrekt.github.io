"use strict";
$(window).load(function () {
  // PORTFOLIO ISOTOPE
  if ($(".isotope_items").length) {
    var $container = $(".isotope_items");
    $container.isotope();

    $(".portfolio-filter ul li").on("click", function () {
      $(".portfolio-filter ul li").removeClass("select-cat");
      $(this).addClass("select-cat");
      var selector = $(this).attr("data-filter");
      $(".isotope_items").isotope({
        filter: selector,
        animationOptions: {
          duration: 750,
          easing: "linear",
          queue: false,
        },
      });
      return false;
    });
  }

  $(".portfolio-filter ul li").click(function () {
    $("html, body").animate(
      {
        scrollTop: $(".isotope_items").offset().top - 30,
      },
      500
    );
  });
}); // window load end

$(document).ready(function () {
  //PRELOADER
  $("#preloader").delay(350).fadeOut("slow"); // will fade out the white DIV that covers the website.

  // HOME PAGE HEIGHT
  function centerInit() {
    var wrapper = $(".wrapper");

    wrapper.css({
      "margin-top": $(window).height() + "px",
    });
  }
  centerInit();
  $(window).resize(centerInit);

  // MAGNIFIC POPUP FOR PORTFOLIO PAGE
  if ($(".gallery").length) {
    $(".gallery").magnificPopup({
      type: "image",
      gallery: { enabled: true },
      zoom: { enabled: true, duration: 300 },
    });
  }

  // RESPONSIVE MENU
  $(".hamburger").on("click", function () {
    $(".nav").toggleClass("open");
  });

  $("#nav-icon").click(function () {
    $(this).toggleClass("open");
  });

  // SUBMENU
  $(".hassub i").on("click", function () {
    $(this).parent(".hassub").children(".submenu").slideToggle();
  });

  //BLOG LINE
  $(".blogs .post").hover(
    function () {
      $(this).next(".line").hide();
      $(this).prev(".line").hide();
    },
    function () {
      $(this).next(".line").show();
      $(this).prev(".line").show();
    }
  );

  // HERO EFFECT
  if ($(window).width() > 481) {
    function promoEffect() {
      var pro = $(".hero");
      var where = window.pageYOffset || document.documentElement.scrollTop;
      pro.css({
        transform: "scale(" + (100 - where / 100) / 98 + ")",
        opacity: 1 - where / 20 / 30,
      });
    }
    promoEffect();
    $(window).scroll(promoEffect);
  } else {
    function promoEffect() {
      var pro = $(".hero");
      var where = window.pageYOffset || document.documentElement.scrollTop;
      pro.css({
        transform: "scale(" + (100 - where / 100) / 99 + ")",
        opacity: 1 - where / 20 / 15,
      });
    }
    promoEffect();
    $(window).scroll(promoEffect);
  }

  // STICKY SIDEBAR
  if ($(".left-filter-section").length) {
    var windowh = $(window).height();
    var filter = $(".left-filter-section").height();
    var coord = windowh - filter;

    var sidebar = new StickySidebar(".left-filter-section", {
      containerSelector: ".wrapper",
      innerWrapperSelector: ".isotope_items",
      resizeSensor: true,
      topSpacing: 90,
      bottomSpacing: 20,
    });
  }

  // OWL CAROUSEL GENERAL JS
  var owlcar = $(".owl-carousel");
  if (owlcar.length) {
    owlcar.each(function () {
      var $owl = $(this);
      var itemsData = $owl.data("items");
      var autoPlayData = $owl.data("autoplay");
      var paginationData = $owl.data("pagination");
      var navigationData = $owl.data("navigation");
      var stopOnHoverData = $owl.data("stop-on-hover");
      var itemsDesktopData = $owl.data("items-desktop");
      var itemsDesktopSmallData = $owl.data("items-desktop-small");
      var itemsTabletData = $owl.data("items-tablet");
      var itemsTabletSmallData = $owl.data("items-tablet-small");
      $owl.owlCarousel({
        items: itemsData,
        pagination: paginationData,
        navigation: navigationData,
        autoPlay: autoPlayData,
        stopOnHover: stopOnHoverData,
        navigationText: ["<", ">"],
        itemsCustom: [
          [0, 1],
          [500, itemsTabletSmallData],
          [710, itemsTabletData],
          [992, itemsDesktopSmallData],
          [1199, itemsDesktopData],
        ],
      });
    });
  }
}); // document ready end

$(document).ready(function($) {
    //set animation timing
    var animationDelay = 2500,
      //loading bar effect
      barAnimationDelay = 3800,
      barWaiting = barAnimationDelay - 3000, //3000 is the duration of the transition on the loading bar - set in the scss/css file
      //letters effect
      lettersDelay = 50,
      //type effect
      typeLettersDelay = 150,
      selectionDuration = 500,
      typeAnimationDelay = selectionDuration + 800,
      //clip effect 
      revealDuration = 600,
      revealAnimationDelay = 1500;
  
    initHeadline();
  
  
    function initHeadline() {
      //insert <i> element for each letter of a changing word
      singleLetters($('.cd-headline.letters').find('b'));
      //initialise headline animation
      animateHeadline($('.cd-headline'));
    }
  
    function singleLetters($words) {
      $words.each(function() {
        var word = $(this),
          letters = word.text().split(''),
          selected = word.hasClass('is-visible');
        for (i in letters) {
          if (word.parents('.rotate-2').length > 0) letters[i] = '<em>' + letters[i] + '</em>';
          letters[i] = (selected) ? '<i class="in">' + letters[i] + '</i>' : '<i>' + letters[i] + '</i>';
        }
        var newLetters = letters.join('');
        word.html(newLetters).css('opacity', 1);
      });
    }
  
    function animateHeadline($headlines) {
      var duration = animationDelay;
      $headlines.each(function() {
        var headline = $(this);
  
        if (headline.hasClass('loading-bar')) {
          duration = barAnimationDelay;
          setTimeout(function() {
            headline.find('.cd-words-wrapper').addClass('is-loading')
          }, barWaiting);
        } else if (headline.hasClass('clip')) {
          var spanWrapper = headline.find('.cd-words-wrapper'),
            newWidth = spanWrapper.width() + 10
          spanWrapper.css('width', newWidth);
        } else if (!headline.hasClass('type')) {
          //assign to .cd-words-wrapper the width of its longest word
          var words = headline.find('.cd-words-wrapper b'),
            width = 0;
          words.each(function() {
            var wordWidth = $(this).width();
            if (wordWidth > width) width = wordWidth;
          });
          headline.find('.cd-words-wrapper').css('width', width);
        };
  
        //trigger animation
        setTimeout(function() {
          hideWord(headline.find('.is-visible').eq(0))
        }, duration);
      });
    }
  
    function hideWord($word) {
      var nextWord = takeNext($word);
  
      if ($word.parents('.cd-headline').hasClass('type')) {
        var parentSpan = $word.parent('.cd-words-wrapper');
        parentSpan.addClass('selected').removeClass('waiting');
        setTimeout(function() {
          parentSpan.removeClass('selected');
          $word.removeClass('is-visible').addClass('is-hidden').children('i').removeClass('in').addClass('out');
        }, selectionDuration);
        setTimeout(function() {
          showWord(nextWord, typeLettersDelay)
        }, typeAnimationDelay);
  
      } else if ($word.parents('.cd-headline').hasClass('letters')) {
        var bool = ($word.children('i').length >= nextWord.children('i').length) ? true : false;
        hideLetter($word.find('i').eq(0), $word, bool, lettersDelay);
        showLetter(nextWord.find('i').eq(0), nextWord, bool, lettersDelay);
  
      } else if ($word.parents('.cd-headline').hasClass('clip')) {
        $word.parents('.cd-words-wrapper').animate({
          width: '2px'
        }, revealDuration, function() {
          switchWord($word, nextWord);
          showWord(nextWord);
        });
  
      } else if ($word.parents('.cd-headline').hasClass('loading-bar')) {
        $word.parents('.cd-words-wrapper').removeClass('is-loading');
        switchWord($word, nextWord);
        setTimeout(function() {
          hideWord(nextWord)
        }, barAnimationDelay);
        setTimeout(function() {
          $word.parents('.cd-words-wrapper').addClass('is-loading')
        }, barWaiting);
  
      } else {
        switchWord($word, nextWord);
        setTimeout(function() {
          hideWord(nextWord)
        }, animationDelay);
      }
    }
  
    function showWord($word, $duration) {
      if ($word.parents('.cd-headline').hasClass('type')) {
        showLetter($word.find('i').eq(0), $word, false, $duration);
        $word.addClass('is-visible').removeClass('is-hidden');
  
      } else if ($word.parents('.cd-headline').hasClass('clip')) {
        $word.parents('.cd-words-wrapper').animate({
          'width': $word.width() + 10
        }, revealDuration, function() {
          setTimeout(function() {
            hideWord($word)
          }, revealAnimationDelay);
        });
      }
    }
  
    function hideLetter($letter, $word, $bool, $duration) {
      $letter.removeClass('in').addClass('out');
  
      if (!$letter.is(':last-child')) {
        setTimeout(function() {
          hideLetter($letter.next(), $word, $bool, $duration);
        }, $duration);
      } else if ($bool) {
        setTimeout(function() {
          hideWord(takeNext($word))
        }, animationDelay);
      }
  
      if ($letter.is(':last-child') && $('html').hasClass('no-csstransitions')) {
        var nextWord = takeNext($word);
        switchWord($word, nextWord);
      }
    }
  
    function showLetter($letter, $word, $bool, $duration) {
      $letter.addClass('in').removeClass('out');
  
      if (!$letter.is(':last-child')) {
        setTimeout(function() {
          showLetter($letter.next(), $word, $bool, $duration);
        }, $duration);
      } else {
        if ($word.parents('.cd-headline').hasClass('type')) {
          setTimeout(function() {
            $word.parents('.cd-words-wrapper').addClass('waiting');
          }, 200);
        }
        if (!$bool) {
          setTimeout(function() {
            hideWord($word)
          }, animationDelay)
        }
      }
    }
  
    function takeNext($word) {
      return (!$word.is(':last-child')) ? $word.next() : $word.parent().children().eq(0);
    }
  
    function takePrev($word) {
      return (!$word.is(':first-child')) ? $word.prev() : $word.parent().children().last();
    }
  
    function switchWord($oldWord, $newWord) {
      $oldWord.removeClass('is-visible').addClass('is-hidden');
      $newWord.removeClass('is-hidden').addClass('is-visible');
    }
  });