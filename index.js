const searchForm = document.querySelector("form");
const imageContainer = document.querySelector(".image-container");
const searchInput = document.querySelector(".search-input");
const loadMoreBtn = document.querySelector(".loadMoreBtn");
const accessKey = "VTqlUDkta6U9Z3hAGbRzja2fnop4fhDNwAKf4_efYJw";
let page = 1;
//fetching Image function
const fetchImage = async (query, pageNo) => {
  try {
    if (pageNo === 1) {
      imageContainer.innerHTML = "";
    }

    const url = `https://api.unsplash.com/search/photos/?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data);
    if (data.results.length > 0) {
      data.results.forEach((element) => {
        // creating img div
        const imageElement = document.createElement("div");
        imageElement.classList.add("imageDiv");
        imageElement.innerHTML = `<img src="${element.urls.regular}"/>`;
        // creating overlay element for color
        const overlayElement = document.createElement("div");
        overlayElement.classList.add("overlayClass");
        // creating overlay  element for text
        const overlayText = document.createElement("h3");
        overlayText.innerText = `${element.alt_description}`;

        //class adding work
        overlayElement.appendChild(overlayText);
        imageElement.appendChild(overlayElement);
        imageContainer.appendChild(imageElement);
      });
      if (data.total_pages === pageNo) {
        loadMoreBtn.style.display = "none";
      } else {
        loadMoreBtn.style.display = "block";
      }
    } else {
      imageContainer.innerHTML = `<h2>No Image found.</h2>`;
      if (loadMoreBtn.style.display === "block") {
        loadMoreBtn.style.display = "none"
    }
    }
  } catch (error) {
    imageContainer.innerHTML = `<h2>Failed to fetch Images. Please try again later! </h2>`;
    if (loadMoreBtn.style.display === "block") {
        loadMoreBtn.style.display = "none"
    }
  }
};

// Search form
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputText = searchInput.value.trim();
  if (inputText !== "") {
    page = 1;
    fetchImage(inputText, page);
  } else {
    imageContainer.innerHTML = `<h2>Please, Search for an Image.</h2>`;
    if (loadMoreBtn.style.display === "block") {
        loadMoreBtn.style.display = "none"
    }
  }
});

//load button listner
loadMoreBtn.addEventListener("click", () => {
  fetchImage(searchInput.value.trim(), ++page);
});
