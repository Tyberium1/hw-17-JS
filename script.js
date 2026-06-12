const API_KEY = '56130880-6d6ecc22f0d828f593ebc612b';

const gallery = document.querySelector('.gallery');
const loadMoreBtn = document.querySelector('.load-more');

let page = 1;
const perPage = 20;

async function getImages() {
  const response = await fetch(
    `https://pixabay.com/api/?key=${API_KEY}&editors_choice=true&page=${page}&per_page=${perPage}`
  );

  const data = await response.json();

  renderGallery(data.hits);
}

function renderGallery(images) {
  const markup = images
    .map(
      image => `
      <li>
        <img
          src="${image.webformatURL}"
          alt="${image.tags}"
        >
      </li>
    `
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
}

loadMoreBtn.addEventListener('click', () => {
  page += 1;
  getImages();
});

getImages();