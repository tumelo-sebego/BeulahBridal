/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Set Header
3. Init Menu
4. Init Timer
5. Init Favorite
6. Init Fix Product Border
7. Init Isotope Filtering
8. Init Slider


******************************/

jQuery(document).ready(function ($) {
  'use strict'

  const data = [
    {
      imgArry: [
        './images/product_1.jpg',
        './images/product_1_1.jpg',
        './images/product_1_2.jpg',
      ],
      name: 'Amor',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: 1,
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_2.jpg',
        './images/product_2_1.jpg',
        './images/product_2_2.jpg',
      ],
      name: 'Phenyo',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '2',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_3.jpg',
        './images/product_3_1.jpg',
        './images/product_3_2.jpg',
      ],
      name: 'Glory',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '3',
      available: 0,
      cat: 'mermaid',
    },
    {
      imgArry: [
        './images/product_4.jpg',
        './images/product_4_1.jpg',
        './images/product_4_2.jpg',
      ],
      name: 'Patience',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '4',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_5.jpg',
        './images/product_5_1.jpg',
        './images/product_5_2.jpg',
      ],
      name: 'Happy',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      price: 'R150.00',
      id: '5',
      available: 0,
      cat: 'mermaid',
    },
    {
      imgArry: [
        './images/product_6.jpg',
        './images/product_6_1.jpg',
        './images/product_6_2.jpg',
      ],
      name: 'Ahava',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '6',
      available: 0,
      cat: 'bodyHugging',
    },
    {
      imgArry: [
        './images/product_7.jpg',
        './images/product_7_2.jpg',
        './images/product_7_1.jpg',
      ],
      name: 'Rejoice',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '7',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_8.jpg',
        './images/product_8_1.jpg',
        './images/product_8_2.jpg',
      ],
      name: 'Grace',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '8',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_9.jpg',
        './images/product_9_1.jpg',
        './images/product_9_2.jpg',
      ],
      name: 'Kindness',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '9',
      available: 0,
      cat: 'classyDress',
    },
    {
      imgArry: [
        './images/product_10.jpg',
        './images/product_10_1.jpg',
        './images/product_10_2.jpg',
      ],
      name: 'Bonolo',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '10',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_11.jpg',
        './images/product_11_1.jpg',
        './images/product_11_2.jpg',
      ],
      name: 'Beauty',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '11',
      available: 0,
      cat: 'classyDress',
    },
    {
      imgArry: [
        './images/product_12.jpg',
        './images/product_12_1.jpg',
        './images/product_12_2.jpg',
      ],
      name: 'Hope',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '12',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_13.jpg',
        './images/product_13_1.jpg',
        './images/product_13_2.jpg',
      ],
      name: 'Gift',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '13',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_14.jpg',
        './images/product_14_1.jpg',
        './images/product_14_2.jpg',
      ],
      name: 'Mercy',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '14',
      available: 0,
      cat: 'mermaid',
    },
    {
      imgArry: [
        './images/product_15.jpg',
        './images/product_15_1.jpg',
        './images/product_15_2.jpg',
      ],
      name: 'Palesa',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '15',
      available: 0,
      cat: 'mermaid',
    },
    {
      imgArry: [
        './images/product_16.jpg',
        './images/product_16_1.jpg',
        './images/product_16_2.jpg',
      ],
      name: 'Joy',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '16',
      available: 0,
      cat: 'mermaid',
    },
    {
      imgArry: [
        './images/product_17.jpg',
        './images/product_17_1.jpg',
        './images/product_17_2.jpg',
      ],
      name: 'Peace',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '17',
      available: 0,
      cat: 'ballGown',
    },
    {
      imgArry: [
        './images/product_18.jpg',
        './images/product_18_1.jpg',
        './images/product_18_2.jpg',
      ],
      name: 'Tshwarelo',
      desc: 'Dress desc Nam tempus turpis at metus scelerisque placerat nulla deumantos solicitud felis. Pellentesque diam dolor, elementum etos lobortis des mollis',
      id: '18',
      available: 0,
      cat: 'mermaid',
    },
  ]

  const testimonials = [
    {
      img: 'images/r5.jpg',
      review:
        'Thank you Ms Abie for helping me look like a Princesson my wedding day. The dress fitted me like a glove,details and quality we just perfect. Thank you for your positive energy that that kept me calm through this process',
      name: 'Dr Musa',
    },
    {
      img: 'images/r1.jpg',
      review:
        'I totally recommend Beulah Bridal for brides to be andgive a rating of 5/5',
      name: 'Moroka',
    },
    {
      img: 'images/r2.jpg',
      review:
        ' On a low budget I definitely looked like a Princess and thanks to Ms Abie.',
      name: 'Portia',
    },
    {
      img: 'images/r3.jpg',
      review:
        'On my wedding day I looked stunning thanks to Beula Bridal. The efficiency and friendliness of the owner just put me at easy. The quality of this dress was absolutely great and I surely',
      name: 'Tokollo',
    },
    {
      img: 'images/r4.jpg',
      review:
        'Planning my wedding alone was stressful until I met Ms Abie. Beulah Bridal took the weight off my shoulders. Ms Abie’s advice and warm personality put me at easy.',
      name: 'Lulu',
    },
  ]

  /* 

	1. Vars and Inits

	*/

  var header = $('.header')
  var topNav = $('.top_nav')
  var mainSlider = $('.main_slider')
  var hamburger = $('.hamburger_container')
  var menu = $('.hamburger_menu')
  var menuActive = false
  var hamburgerClose = $('.hamburger_close')
  var fsOverlay = $('.fs_menu_overlay')

  setHeader()

  $(window).on('resize', function () {
    initFixProductBorder()
    setHeader()
  })

  $(document).on('scroll', function () {
    setHeader()
  })

  initMenu()
  initTimer()
  initFavorite()
  initFixProductBorder()
  initIsotopeFiltering()
  iniContent()
  initSlider()
  iniContent()
  initTestimonials()

  function getPageName() {
    return window.location.href.substr(window.location.href.lastIndexOf('/'))
  }

  function initTestimonials() {
    let pageName = getPageName()

    if (pageName == '/about.html') {
      let container = $('.testimonials .group')

      let testList = testimonials.map((item) => {
        return `<div class="row review-item">
                <div class="col-sm-3 mb-2 text-center">
                  <img
                    class="rounded-circle"
                    src="${item.img}"
                    style="width: 100px; height: 100px"
                  />
                </div>
                <div class="col-sm-9 text-md-left text-center">
                  <p>
                    ${item.review}
                  </p>
                  
                  <small class="stars">
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i>5/5</i></small>
                  <br>
                  <small class="review-name">${item.name}</small>
                </div>
              </div>`
      })

      testList = testList.join('')
      container.append(testList)
    }
  }

  function iniContent() {
    var $grid = $('.product-item')
    let current_url = window.location.href
    let pageName = getPageName()

    console.log(pageName)

    if (
      pageName == '/' ||
      pageName == '/index.html' ||
      pageName == '/catalogue.html'
    ) {
      let limit = 0
      pageName == 'index.html' || pageName == '/' ? (limit = 10) : (limit = 18)

      $grid.each((i, item) => {
        // console.log(i, limit)
        if (i != limit) {
          var dressObj = $(item)
          var dressData = data[i]
          var singlePath =
            current_url.substr(0, current_url.lastIndexOf('/') + 1) +
            'single.html?id=' +
            dressData.id

          dressObj.addClass(dressData.cat)
          dressObj.find('img').attr('src', dressData.imgArry[0])

          dressObj.find('.dress_name').attr('href', singlePath)
          dressObj.find('.dress_name').text(dressData.name)

          dressObj.find('a.view_dress').attr('href', singlePath)
        } else {
          return false
        }

        // console.log(dressObj.hasClass('ballGown') ? dressObj : '')
        // if (dressObj.hasClass('ballGown')) {
        //   dressObj.removeClass('ballGown').addClass('tuti')
        // }
      })

      // putting border fix inside of setTimeout because of the transition duration
      // setTimeout(function () {
      //   initFixProductBorder()
      // }, 500)

      // $('.grid_sorting_button.active').removeClass('active')
      // $(this).addClass('active')

      // var selector = $(this).attr('data-filter')
      // $('.product-grid').isotope({
      //   filter: selector,
      //   animationOptions: {
      //     duration: 750,
      //     easing: 'linear',
      //     queue: false,
      //   },
      // })
    }
    // console.log({ $grid }[0])
    // console.log($grid[0].classList())

    // $grid.imagesLoaded().progress(() => {
    //   $grid.isotope('layout')
    // })
  }
  // function iniContent() {
  //   $('.product-item').addClass('.ballGown')
  // }

  /* 

	2. Set Header

	*/

  function setHeader() {
    $('.ps-slider').owlCarousel({
      loop: false,
      margin: 10,
      // nav: true,
      items: 3,
      dots: true,
      smartSpeed: 1200,
      autoHeight: false,
      autoplay: true,
    })

    $('#quote-carousel').carousel({
      pause: true,
      interval: 10000,
    })

    if (window.innerWidth < 992) {
      if ($(window).scrollTop() > 100) {
        header.css({ top: '0' })
      } else {
        header.css({ top: '0' })
      }
    } else {
      if ($(window).scrollTop() > 100) {
        header.css({ top: '0px' })
      } else {
        header.css({ top: '0' })
      }
    }
    if (window.innerWidth > 991 && menuActive) {
      closeMenu()
    }
  }

  /* 

	3. Init Menu

	*/

  function initMenu() {
    if (hamburger.length) {
      hamburger.on('click', function () {
        if (!menuActive) {
          openMenu()
        }
      })
    }

    if (fsOverlay.length) {
      fsOverlay.on('click', function () {
        if (menuActive) {
          closeMenu()
        }
      })
    }

    if (hamburgerClose.length) {
      hamburgerClose.on('click', function () {
        if (menuActive) {
          closeMenu()
        }
      })
    }

    if ($('.menu_item').length) {
      var items = document.getElementsByClassName('menu_item')
      var i

      for (i = 0; i < items.length; i++) {
        if (items[i].classList.contains('has-children')) {
          items[i].onclick = function () {
            this.classList.toggle('active')
            var panel = this.children[1]
            if (panel.style.maxHeight) {
              panel.style.maxHeight = null
            } else {
              panel.style.maxHeight = panel.scrollHeight + 'px'
            }
          }
        }
      }
    }
  }

  function openMenu() {
    menu.addClass('active')
    // menu.css('right', "0");
    fsOverlay.css('pointer-events', 'auto')
    menuActive = true
  }

  function closeMenu() {
    menu.removeClass('active')
    fsOverlay.css('pointer-events', 'none')
    menuActive = false
  }

  /* 

	4. Init Timer

	*/

  function initTimer() {
    if ($('.timer').length) {
      // Uncomment line below and replace date
      // var target_date = new Date("Dec 7, 2017").getTime();

      // comment lines below
      var date = new Date()
      date.setDate(date.getDate() + 3)
      var target_date = date.getTime()
      //----------------------------------------

      // variables for time units
      var days, hours, minutes, seconds

      var d = $('#day')
      var h = $('#hour')
      var m = $('#minute')
      var s = $('#second')

      setInterval(function () {
        // find the amount of "seconds" between now and target
        var current_date = new Date().getTime()
        var seconds_left = (target_date - current_date) / 1000

        // do some time calculations
        days = parseInt(seconds_left / 86400)
        seconds_left = seconds_left % 86400

        hours = parseInt(seconds_left / 3600)
        seconds_left = seconds_left % 3600

        minutes = parseInt(seconds_left / 60)
        seconds = parseInt(seconds_left % 60)

        // display result
        d.text(days)
        h.text(hours)
        m.text(minutes)
        s.text(seconds)
      }, 1000)
    }
  }

  /* 

	5. Init Favorite

	*/

  function initFavorite() {
    if ($('.favorite').length) {
      var favs = $('.favorite')

      favs.each(function () {
        var fav = $(this)
        var active = false
        if (fav.hasClass('active')) {
          active = true
        }

        fav.on('click', function () {
          if (active) {
            fav.removeClass('active')
            active = false
          } else {
            fav.addClass('active')
            active = true
          }
        })
      })
    }
  }

  /* 

	6. Init Fix Product Border

	*/

  function initFixProductBorder() {
    if ($('.product_filter').length) {
      var products = $('.product_filter:visible')
      var wdth = window.innerWidth

      // reset border
      products.each(function () {
        $(this).css('border-right', 'solid 1px #e9e9e9')
      })

      // if window width is 991px or less

      if (wdth < 480) {
        for (var i = 0; i < products.length; i++) {
          var product = $(products[i])
          product.css('border-right', 'none')
        }
      } else if (wdth < 576) {
        if (products.length < 5) {
          var product = $(products[products.length - 1])
          product.css('border-right', 'none')
        }
        for (var i = 1; i < products.length; i += 2) {
          var product = $(products[i])
          product.css('border-right', 'none')
        }
      } else if (wdth < 768) {
        if (products.length < 5) {
          var product = $(products[products.length - 1])
          product.css('border-right', 'none')
        }
        for (var i = 2; i < products.length; i += 3) {
          var product = $(products[i])
          product.css('border-right', 'none')
        }
      } else if (wdth < 992) {
        if (products.length < 5) {
          var product = $(products[products.length - 1])
          product.css('border-right', 'none')
        }
        for (var i = 3; i < products.length; i += 4) {
          var product = $(products[i])
          product.css('border-right', 'none')
        }
      }

      //if window width is larger than 991px
      else {
        if (products.length < 5) {
          var product = $(products[products.length - 1])
          product.css('border-right', 'none')
        }
        for (var i = 4; i < products.length; i += 5) {
          var product = $(products[i])
          product.css('border-right', 'none')
        }
      }
    }
  }

  /* 

	7. Init Isotope Filtering

	*/

  function initIsotopeFiltering() {
    if ($('.grid_sorting_button').length) {
      $('.grid_sorting_button').click(function () {
        // putting border fix inside of setTimeout because of the transition duration
        setTimeout(function () {
          initFixProductBorder()
        }, 500)

        $('.grid_sorting_button.active').removeClass('active')
        $(this).addClass('active')

        var selector = $(this).attr('data-filter')
        $('.product-grid').isotope({
          filter: selector,
          animationOptions: {
            duration: 750,
            easing: 'linear',
            queue: false,
          },
        })

        return false
      })
    }
  }

  /* 

	8. Init Slider

	*/

  function initSlider() {
    if ($('.product_slider').length) {
      var slider1 = $('.product_slider')

      slider1.owlCarousel({
        loop: false,
        dots: false,
        nav: false,
        responsive: {
          0: { items: 1 },
          480: { items: 2 },
          768: { items: 3 },
          991: { items: 4 },
          1280: { items: 5 },
          1440: { items: 5 },
        },
      })

      if ($('.product_slider_nav_left').length) {
        $('.product_slider_nav_left').on('click', function () {
          slider1.trigger('prev.owl.carousel')
        })
      }

      if ($('.product_slider_nav_right').length) {
        $('.product_slider_nav_right').on('click', function () {
          slider1.trigger('next.owl.carousel')
        })
      }
    }
  }
})
