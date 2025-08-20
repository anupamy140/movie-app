// Movie data (add more as needed)
const movies = [
  {
    title: "Wonder Woman 1984",
    genres: "Action, Adventure, Fantasy",
    img: "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"
  },
  {
    title: "Black Widow",
    genres: "Action, Adventure, Thriller",
    img: "https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg"
  },
  {
    title: "Tom and Jerry",
    genres: "Comedy, Crime",
    img: "https://image.tmdb.org/t/p/w500/6KErczPBROQty7QoIsaa6wJYXZi.jpg"
  },
  {
    title: "Tenet",
    genres: "Action, Sci-Fi, Thriller",
    img: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg"
  },
  {
    title: "Soul",
    genres: "Animation, Comedy, Family",
    img: "https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg"
  },
  {
    title: "No Time to Die",
    genres: "Action, Adventure, Thriller",
    img: "https://image.tmdb.org/t/p/w500/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg"
  }
];

// Fetch movies from OMDB API and append to movies array
fetch('https://www.omdbapi.com/?apikey=943946bf&s=adventure')
  .then(response => response.json())
  .then(data => {
    if (data.Search) {
      data.Search.forEach(movie => {
        movies.push({
          title: movie.Title,
          genres: "Adventure", 
          img: movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"
        });
      });
    }
  })
  .then(
    () => {
      // Render movies after fetching
      const movieSection = document.querySelector('.movie-listing');
      if (movieSection) {
        movieSection.innerHTML = movies.map(movie => `
          <div class="movie-card">
            <img src="${movie.img}" alt="${movie.title}" />
            <h3>${movie.title}</h3>
            <p>${movie.genres}</p>
          </div>
        `).join('');
      }
    }
  );

// Dynamically render movies
// const movieSection = document.querySelector('.movie-listing');
// if (movieSection) {
//   movieSection.innerHTML = movies.map(movie => `
//     <div class="movie-card">
//       <img src="${movie.img}" alt="${movie.title}" />
//       <h3>${movie.title}</h3>
//       <p>${movie.genres}</p>
//     </div>
//   `).join('');
// }

// Hero slider logic
const slides = document.querySelectorAll('.hero-slider .slide');
let currentSlide = 0;
function showSlide(idx) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === idx);
  });
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
setInterval(nextSlide, 2500);
showSlide(currentSlide);

// Email subscription POST
const emailForm = document.getElementById('emailForm');
if (emailForm) {
  emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = emailForm.querySelector('input[type="email"]').value;
    fetch('https://email-subscribe-app.vercel.app/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })
    .then(res => res.json())
    .then(data => {
      alert(`${email} ${data.message}`);
      emailForm.reset();
    })
    .catch(() => {
      alert('Subscription failed. Please try again.');
    });
  });
}
