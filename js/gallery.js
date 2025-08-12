jQuery(document).ready(function ($) {
  'use strict'

  set_content()
  ini_popup()

  function set_content() {
    let container = $('.portfolio-item')
    for (let i = 1; i < 22; ++i) {
      if(i==2 || i==18) continue;
       
      let temp = ` <div class="item col-lg-3 col-md-4 col-6 col-sm my-3">
            <a
              href="./images/g${i}.jpg"
              class="fancylight popup-btn"
              data-fancybox-group="light"
            >
              <img
                class="img-fluid"
                src="./images/g${i}.jpg"
                alt=""
              />
            </a>
          </div>`

      container.append(temp)
    }
  }

  function ini_popup() {
    var popup_btn = $('.popup-btn')
    popup_btn.magnificPopup({
      type: 'image',
      gallery: {
        enabled: true,
      },
    })
  }
})
