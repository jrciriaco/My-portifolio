const images = [
  'imgs/1.jpg',
  'imgs/2.jpg',
  'imgs/3.jpg',
  'imgs/4.jpg',
  'imgs/5.jpg'
];

let index = 0;
const img = document.getElementById('slider');

setInterval(() => {
  img.style.opacity = 0;

  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index];
    img.style.opacity = 1;
  }, 300);
}, 3000);

