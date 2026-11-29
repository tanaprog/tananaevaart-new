(function () {
    const overlay = document.getElementById('imageZoom');
    if (!overlay) return;                       // page without zoom overlay

    const zoomedImage = document.getElementById('zoomedImage');
    const closeButton = overlay.querySelector('.imageZoomClose');
    let opener = null;

    function openZoom(img) {
        opener = img;
        zoomedImage.src = img.currentSrc || img.src;
        zoomedImage.alt = img.alt;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';   // no page scroll behind the overlay
        setTimeout(function () { closeButton.focus(); }, 50);
    }

    function closeZoom() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        if (opener) opener.focus();
    }

    document.querySelectorAll('.zoomImage').forEach(function (img) {
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.addEventListener('click', function () { openZoom(img); });
        img.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openZoom(img);
            }
        });
    });

    closeButton.addEventListener('click', closeZoom);

    // click on the dark area or on the enlarged image closes it (cursor is zoom-out)
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay || e.target === zoomedImage) closeZoom();
    });

    document.addEventListener('keydown', function (e) {
        if (!overlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeZoom();
        if (e.key === 'Tab') {                      // keep focus inside the dialog
            e.preventDefault();
            closeButton.focus();
        }
    });
})();



/*
const images = document.querySelectorAll('.seriesCard img, .zoomImage');
const imageZoom = document.getElementById('imageZoom');
const zoomedImage = document.getElementById('zoomedImage');
const closeButton = document.querySelector('.imageZoomClose');

images.forEach(image => {
    image.addEventListener('click', function () {
        zoomedImage.src = this.src;
        zoomedImage.alt = this.alt;
        imageZoom.classList.add('active');
    });
});

closeButton.addEventListener('click', function () {
    imageZoom.classList.remove('active');
});

imageZoom.addEventListener('click', function (event) {
    if (event.target === imageZoom) {
        imageZoom.classList.remove('active');
    }
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        imageZoom.classList.remove('active');
    }
});  
*/
