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