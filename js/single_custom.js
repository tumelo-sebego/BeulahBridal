/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Set Header
3. Init Menu
4. Init Thumbnail
5. Init Quantity
6. Init Star Rating
7. Init Favorite
8. Init Tabs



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
      desc: 'Ball Gown',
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
      desc: 'Ball Gown',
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
      desc: 'Mermaid Dress',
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
      desc: 'Two-in-One Ball Gown with Detachable lace overlay skirt and becomes a Mermaid Dress',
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
      desc: 'Two-in-One Ball Gown with Detachable lace overlay skirt and becomes a Mermaid Dress',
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
      desc: 'Two-in-One Ball Gown with Detachable lace overlay skirt and becomes a Mermaid Dress',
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
      desc: 'Ball Gown with Detachable long sleeves',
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
      desc: 'Tutu Ball Gown',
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
      desc: 'Classy Wedding Dress',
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
      desc: 'Ball Gown',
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
      desc: 'Classy Dress with pockets',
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
      desc: 'Ball Gown with Detachable long sleeves',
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
      desc: 'Ball Gown',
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
      desc: 'Mermaid Dress',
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
      desc: 'Mermaid Dress',
      id: '15',
      available: 0,
      cat: 'Palesa',
    },
    {
      imgArry: [
        './images/product_16.jpg',
        './images/product_16_1.jpg',
        './images/product_16_2.jpg',
      ],
      name: 'Joy',
      desc: 'Mermaid Dress',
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
      desc: 'Ball Gown',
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
      desc: 'Mermaid Dress',
      id: '18',
      available: 0,
      cat: 'mermaid',
    },
  ]

  /* 

	1. Vars and Inits

	*/

  var header = $('.header')
  var topNav = $('.top_nav')
  var hamburger = $('.hamburger_container')
  var menu = $('.hamburger_menu')
  var menuActive = false
  var hamburgerClose = $('.hamburger_close')
  var fsOverlay = $('.fs_menu_overlay')

  setHeader()

  $(window).on('resize', function () {
    setHeader()
  })

  $(document).on('scroll', function () {
    setHeader()
  })

  initMenu()
  iniContent()
  initThumbnail()
  initQuantity()
  initStarRating()
  initFavorite()
  initTabs()

  function iniContent() {
    const urlParams = new URLSearchParams(window.location.search)
    var id = urlParams.get('id')
    var dressObj = data.filter((item) => {
      return item.id == id 
    })[0]

    console.log(dressObj)
    var dressTemplate = `<div class="row">
                <div class="col-lg-3 thumbnails_col order-lg-1 order-2">
                  <div class="single_product_thumbnails">
                    <ul>
                      <li class="active">
                        <img
                          src="<?php echo product['imgArry']; ?>"
                          alt=""
                          data-image="<?php echo product['imgArry']; ?>"
                        />
                      </li>
                      <li>
                        <img
                          src="${dressObj.imgArry[1]}"
                          alt=""
                          data-image="${dressObj.imgArry[1]}"
                        />
                      </li>
                      <li>
                        <img
                          src="${dressObj.imgArry[2]}"
                          alt=""
                          data-image="${dressObj.imgArry[2]}"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="col-lg-9 image_col order-lg-2 order-1">
                  <div class="single_product_image">
                    <div
                      class="single_product_image_background"
                      style="background-image: url(<?php echo product['imgArry']; ?>)"
                    ></div>
                  </div>
                </div>
              </div>`
    $('.single_product_pics').append(dressTemplate)

    var detailsTemplate = `<div class="product_details_title">
                <h2>${dressObj.name}</h2>
                <p>
                  ${dressObj.desc}
                </p>
              </div>`
    $('.product_details').prepend(detailsTemplate)
  }
  /* 

	2. Set Header

	*/

  function setHeader() {
    if (window.innerWidth < 992) {
      if ($(window).scrollTop() > 100) {
        header.css({ top: '0' })
      } else {
        header.css({ top: '0' })
      }
    } else {
      if ($(window).scrollTop() > 100) {
        header.css({ top: '-50px' })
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

	4. Init Thumbnail

	*/

  function initThumbnail() {
    if ($('.single_product_thumbnails ul li').length) {
      var thumbs = $('.single_product_thumbnails ul li')
      var singleImage = $('.single_product_image_background')

      thumbs.each(function () {
        var item = $(this)
        item.on('click', function () {
          thumbs.removeClass('active')
          item.addClass('active')
          var img = item.find('img').data('image')
          singleImage.css('background-image', 'url(' + img + ')')
        })
      })
    }
  }

  /* 

	5. Init Quantity

	*/

  function initQuantity() {
    if ($('.plus').length && $('.minus').length) {
      var plus = $('.plus')
      var minus = $('.minus')
      var value = $('#quantity_value')

      plus.on('click', function () {
        var x = parseInt(value.text())
        value.text(x + 1)
      })

      minus.on('click', function () {
        var x = parseInt(value.text())
        if (x > 1) {
          value.text(x - 1)
        }
      })
    }
  }

  /* 

	6. Init Star Rating

	*/

  function initStarRating() {
    if ($('.user_star_rating li').length) {
      var stars = $('.user_star_rating li')

      stars.each(function () {
        var star = $(this)

        star.on('click', function () {
          var i = star.index()

          stars.find('i').each(function () {
            $(this).removeClass('fa-star')
            $(this).addClass('fa-star-o')
          })
          for (var x = 0; x <= i; x++) {
            $(stars[x]).find('i').removeClass('fa-star-o')
            $(stars[x]).find('i').addClass('fa-star')
          }
        })
      })
    }
  }

  /* 

	7. Init Favorite

	*/

  function initFavorite() {
    if ($('.product_favorite').length) {
      var fav = $('.product_favorite')

      fav.on('click', function () {
        fav.toggleClass('active')
      })
    }
  }

  /* 

	8. Init Tabs

	*/

  function initTabs() {
    if ($('.tabs').length) {
      var tabs = $('.tabs li')
      var tabContainers = $('.tab_container')

      tabs.each(function () {
        var tab = $(this)
        var tab_id = tab.data('active-tab')

        tab.on('click', function () {
          if (!tab.hasClass('active')) {
            tabs.removeClass('active')
            tabContainers.removeClass('active')
            tab.addClass('active')
            $('#' + tab_id).addClass('active')
          }
        })
      })
    }
  }
})
