$(document).ready(function () {

    // Initialize Main Slider
    $('.slider-main').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.slider-nav',
        adaptiveHeight: false,
        prevArrow: '<button type="button" class="slick-prev" aria-label="Previous">←</button>',
        nextArrow: '<button type="button" class="slick-next" aria-label="Next">→</button>'
    });

    // Initialize Navigation Slider
    $('.slider-nav').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        asNavFor: '.slider-main',
        dots: false,
        centerMode: true,
        focusOnSelect: true,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                }
            }
        ]
    });

    // --- Lightbox Logic ---

    const $lightboxOverlay = $('#lightbox-overlay');
    const $lightboxSlider = $('.lightbox-slider');
    const $lightboxClose = $('.lightbox-close');
    let isLightboxInitialized = false;

    // Open lightbox when click on main slider image
    $('.slider-main').on('click', '.image-wrapper', function () {
        const index = $(this).data('slide-index');

        // Populate and init lightbox slider if not done yet
        if (!isLightboxInitialized) {
            initLightboxSlider();
            isLightboxInitialized = true;
        }

        // Show lightbox
        $lightboxOverlay.removeClass('d-none');

        // Go to clicked slide
        // A slight timeout ensures the slider is visible before jumping to index
        setTimeout(function () {
            $lightboxSlider.slick('slickGoTo', index, true);
        }, 50);

        // Prevent body scrolling
        $('body').css('overflow', 'hidden');
    });

    // Close lightbox
    $lightboxClose.on('click', closeLightbox);

    // Close on click outside content
    $lightboxOverlay.on('click', function (e) {
        if ($(e.target).hasClass('lightbox-overlay') || $(e.target).hasClass('lightbox-content')) {
            closeLightbox();
        }
    });

    // Close on ESC key
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && !$lightboxOverlay.hasClass('d-none')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        $lightboxOverlay.addClass('d-none');
        $('body').css('overflow', 'auto');
    }

    function initLightboxSlider() {
        // Collect data elements representing slides
        const $dataElements = $('.lightbox-item-data');
        let slidesHtml = '';

        $dataElements.each(function () {
            const src = $(this).data('src');
            const title = $(this).data('title');

            slidesHtml += `
                <div class="lightbox-slide">
                    <div>
                        <img src="${src}" alt="${title}">
                        <div class="lightbox-slide-caption">${title}</div>
                    </div>
                </div>
            `;
        });

        // Append HTML
        $lightboxSlider.html(slidesHtml);

        // Init slick
        $lightboxSlider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: true,
            fade: true,
            infinite: true,
            prevArrow: '<button type="button" class="slick-prev" aria-label="Previous">←</button>',
            nextArrow: '<button type="button" class="slick-next" aria-label="Next">→</button>'
        });
    }
});
