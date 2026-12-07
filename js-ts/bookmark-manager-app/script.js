const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const bookmarkListSection = document.getElementById('bookmark-list-section');
const categoryDropdown = document.getElementById('category-dropdown');
const categoryName = document.querySelectorAll('.category-name');
const addBookmarkButton = document.getElementById('add-bookmark-button');
const addBookmarkButtonForm = document.getElementById("add-bookmark-button-form");
const bookmarkName = document.getElementById("name");
const bookmarkURL = document.getElementById("url");
const closeFormButton = document.getElementById('close-form-button');
const viewCategoryButton = document.getElementById("view-category-button");
const categoryList = document.getElementById("category-list");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

function getBookmarks() {
  try {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
    if (Array.isArray(bookmarks) && (bookmarks.every(item => item.hasOwnProperty('category') && item.hasOwnProperty('name') && item.hasOwnProperty('url')))) {
      return bookmarks;
    } else {
      return [];
    }
  } catch (e) {
    return [];
  }
}

function displayOrCloseForm() {
  mainSection.classList.toggle('hidden');
  formSection.classList.toggle('hidden');
}

function displayOrHideCategory() {
  mainSection.classList.toggle('hidden');
  bookmarkListSection.classList.toggle('hidden');
}

function deleteBookmark() {
  const radioBookmarks = document.querySelectorAll('input[type="radio"]');
  for (const radioBookmark of radioBookmarks) {
    if (radioBookmark.checked) {
      const bookmarks = getBookmarks();
      const filtered = bookmarks.filter(i => !(i.name === radioBookmark.value && i.category === categoryDropdown.value));
      localStorage.setItem("bookmarks", JSON.stringify(filtered));
      return;
    }
  }
}

function populateBookmarkList() {
  categoryName[1].innerText = categoryDropdown.value.charAt(0).toUpperCase() + categoryDropdown.value.slice(1);
  const bookmarksToDisplay = getBookmarks().filter(i => i.category === categoryDropdown.value);
  if (bookmarksToDisplay.length) {
    categoryList.innerHTML = '';
    for (const bookmark of bookmarksToDisplay) {
      categoryList.innerHTML += `
            <div>
              <input type="radio" name="bookmarks" id="${bookmark.name}" value="${bookmark.name}">
              <label for="${bookmark.name}">
                <a href="${bookmark.url}">${bookmark.name}</a>
              </label>
            </div>`;
    }
  } else {
    categoryList.innerHTML = '<p>No Bookmarks Found</p>';
  }
}

addBookmarkButton.addEventListener('click', () => {
  categoryName[0].innerText = categoryDropdown.value;
  displayOrCloseForm();
});

addBookmarkButtonForm.addEventListener("click", () => {
  const bookmark = {
    name: bookmarkName.value,
    category: categoryDropdown.value,
    url: bookmarkURL.value
  };
  if (bookmark.name && bookmark.category && bookmark.url) {
    const bookmarks = getBookmarks();
    bookmarks.push(bookmark);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

    bookmarkName.value = "";
    bookmarkURL.value = "";
    displayOrCloseForm();
  } else {
    alert("Please, provide valid name and URL.");
  }
});

viewCategoryButton.addEventListener("click", () => {
  populateBookmarkList();
  displayOrHideCategory();
});

deleteBookmarkButton.addEventListener("click", () => {
  deleteBookmark();
  populateBookmarkList();
});
closeListButton.addEventListener("click", displayOrHideCategory);
closeFormButton.addEventListener('click', displayOrCloseForm);