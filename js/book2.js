/* =========================
   BOOK DATA
========================= */

const bookData = {
  romance: [
    {
      id: 1,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNQOqNz5BNMTGXMVS82T6p6M4KekaMLnicyw&s",
      available: true
    },
    {
      id: 2,
      title: "Me Before You",
      author: "Jojo Moyes",
      image: "https://imgv2-1-f.scribdassets.com/img/document/359433183/original/921fdaf1eb/1?v=1",
      available: true
    },
    {
      id: 3,
      title: "The Notebook",
      author: "Nicholas Sparks",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPgd55ObXtv-Ah4zZHOEaQOkJA5D4Hk6X-mQ&s",
      available: true
    },
    {
      id: 4,
      title: "It Ends With Us",
      author: "Colleen Hoover",
      image: "https://static-01.daraz.com.np/p/3bdad99fdb7429308d796d5e202acf62.jpg",
      available: true
    },
    {
      id: 5,
      title: "Outlander",
      author: "Diana Gabaldon",
      image: "https://m.media-amazon.com/images/M/MV5BMTc4M2JmYmEtMjJhOC00MmRlLThhZDEtMWRhZTZiNTI0ZDZhXkEyXkFqcGc@._V1_.jpg",
      available: true
    },
    {
      id: 6,
      title: "Love & Other Words",
      author: "Christina Lauren",
      image: "https://imgv2-1-f.scribdassets.com/img/word_document/372755316/original/216x287/d35e7bf53e/1765548499?v=1",
      available: true
    }
  ],

  thriller: [
    {
      id: 7,
      title: "1984",
      author: "George Orwell",
      image: "https://bci.kinokuniya.com/jsp/images/book-img/97801/97801410/9780141036144.JPG",
      available: true
    },
    {
      id: 8,
      title: "Gone Girl",
      author: "Gillian Flynn",
      image: "https://covers.openlibrary.org/b/id/7261284-L.jpg",
      available: true
    },
    {
      id: 9,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      image: "https://covers.openlibrary.org/b/id/9255891-L.jpg",
      available: true
    },
    {
      id: 10,
      title: "Shutter Island",
      author: "Dennis Lehane",
      image: "https://covers.openlibrary.org/b/id/8235080-L.jpg",
      available: true
    },
    {
      id: 11,
      title: "The Da Vinci Code",
      author: "Dan Brown",
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
      available: true
    },
    {
      id: 12,
      title: "The Girl with the Dragon Tattoo",
      author: "Stieg Larsson",
      image: "https://covers.openlibrary.org/b/id/8235116-L.jpg",
      available: true
    }
  ],

  academics: [
    {
      id: 13,
      title: "Operating Systems",
      author: "Silberschatz",
      image: "https://covers.openlibrary.org/b/id/8271916-L.jpg",
      available: true
    },
    {
      id: 14,
      title: "Computer Networks",
      author: "Andrew S. Tanenbaum",
      image: "https://covers.openlibrary.org/b/id/8231924-L.jpg",
      available: true
    },
    {
      id: 15,
      title: "Database System Concepts",
      author: "Elmasri",
      image: "https://covers.openlibrary.org/b/id/8272451-L.jpg",
      available: true
    },
    {
      id: 16,
      title: "Software Engineering",
      author: "Ian Sommerville",
      image: "https://covers.openlibrary.org/b/id/8272652-L.jpg",
      available: true
    },
    {
      id: 17,
      title: "Artificial Intelligence",
      author: "Stuart Russell",
      image: "https://covers.openlibrary.org/b/id/8272811-L.jpg",
      available: true
    },
    {
      id: 18,
      title: "Introduction to Algorithms",
      author: "Cormen",
      image: "https://covers.openlibrary.org/b/id/8272794-L.jpg",
      available: true
    }
  ],

  classics: [
    {
      id: 19,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      image: "https://covers.openlibrary.org/b/id/7222161-L.jpg",
      available: true
    },
    {
      id: 20,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      image: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
      available: true
    },
    {
      id: 21,
      title: "Moby Dick",
      author: "Herman Melville",
      image: "https://covers.openlibrary.org/b/id/8104461-L.jpg",
      available: true
    },
    {
      id: 22,
      title: "Little Women",
      author: "Louisa May Alcott",
      image: "https://covers.openlibrary.org/b/id/8231994-L.jpg",
      available: true
    },
    {
      id: 23,
      title: "Jane Eyre",
      author: "Charlotte Brontë",
      image: "https://covers.openlibrary.org/b/id/8225231-L.jpg",
      available: true
    },
    {
      id: 24,
      title: "Wuthering Heights",
      author: "Emily Brontë",
      image: "https://covers.openlibrary.org/b/id/8232821-L.jpg",
      available: true
    }
  ],

  fantasy: [
    {
      id: 25,
      title: "Harry Potter",
      author: "J.K. Rowling",
      image: "https://covers.openlibrary.org/b/id/7984916-L.jpg",
      available: true
    },
    {
      id: 26,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      image: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
      available: true
    },
    {
      id: 27,
      title: "The Name of the Wind",
      author: "Patrick Rothfuss",
      image: "https://covers.openlibrary.org/b/id/8232006-L.jpg",
      available: true
    },
    {
      id: 28,
      title: "Percy Jackson",
      author: "Rick Riordan",
      image: "https://covers.openlibrary.org/b/id/7984918-L.jpg",
      available: true
    },
    {
      id: 29,
      title: "Mistborn",
      author: "Brandon Sanderson",
      image: "https://covers.openlibrary.org/b/id/8235122-L.jpg",
      available: true
    },
    {
      id: 30,
      title: "The Witcher",
      author: "Andrzej Sapkowski",
      image: "https://covers.openlibrary.org/b/id/8235125-L.jpg",
      available: true
    }
  ],

  scifi: [
    {
      id: 31,
      title: "Dune",
      author: "Frank Herbert",
      image: "https://covers.openlibrary.org/b/id/8101351-L.jpg",
      available: true
    },
    {
      id: 32,
      title: "The Martian",
      author: "Andy Weir",
      image: "https://covers.openlibrary.org/b/id/8370222-L.jpg",
      available: true
    },
    {
      id: 33,
      title: "Foundation",
      author: "Isaac Asimov",
      image: "https://covers.openlibrary.org/b/id/8101348-L.jpg",
      available: true
    },
    {
      id: 34,
      title: "Ender's Game",
      author: "Orson Scott Card",
      image: "https://covers.openlibrary.org/b/id/8225261-L.jpg",
      available: true
    },
    {
      id: 35,
      title: "Neuromancer",
      author: "William Gibson",
      image: "https://covers.openlibrary.org/b/id/8235129-L.jpg",
      available: true
    },
    {
      id: 36,
      title: "Snow Crash",
      author: "Neal Stephenson",
      image: "https://covers.openlibrary.org/b/id/8235130-L.jpg",
      available: true
    }
  ],

  nepali: [
    {
      id: 37,
      title: "Palpasa Café",
      author: "Narayan Wagle",
      image: "https://covers.openlibrary.org/b/id/11019958-L.jpg",
      available: true
    },
    {
      id: 38,
      title: "Karnali Blues",
      author: "Buddhisagar",
      image: "https://covers.openlibrary.org/b/id/11019960-L.jpg",
      available: true
    },
    {
      id: 39,
      title: "Seto Dharti",
      author: "Amar Neupane",
      image: "https://covers.openlibrary.org/b/id/11019962-L.jpg",
      available: true
    },
    {
      id: 40,
      title: "Basain",
      author: "Lil Bahadur Chhetri",
      image: "https://covers.openlibrary.org/b/id/11019964-L.jpg",
      available: true
    },
    {
      id: 41,
      title: "Jiwan Kada Ki Phool",
      author: "Jhamak Ghimire",
      image: "https://covers.openlibrary.org/b/id/11019966-L.jpg",
      available: true
    },
    {
      id: 42,
      title: "Radha",
      author: "Krishna Dharabasi",
      image: "https://covers.openlibrary.org/b/id/11019968-L.jpg",
      available: true
    }
  ]
};

function searchBooks() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("booksGrid");

  document.getElementById("categories").style.display = "none";
  document.getElementById("booksSection").classList.remove("hidden");
  document.getElementById("categoryTitle").innerText = "Search Results";

  grid.innerHTML = "";

  if (query.trim() === "") return;

  const allBooks = Object.values(bookData).flat();

  const results = allBooks.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    grid.innerHTML = "<p>No books found.</p>";
    return;
  }

  results.forEach(book => {
    grid.innerHTML += `
      <div class="book-card ${book.available ? "" : "borrowed-card"}">
        <img src="${book.image}">
        <h4>${book.title}</h4>
        <p>${book.author}</p>
        <p class="status ${book.available ? "available" : "borrowed"}">
          ${book.available ? "Available" : "Borrowed"}
        </p>
        <button onclick="toggleBorrow(${book.id})">
          ${book.available ? "Borrow" : "Return"}
        </button>
      </div>
    `;
  });
}


function openCategory(category) {
  if (!bookData[category]) {
    console.error("Category not found:", category);
    return;
  }

  document.getElementById("categories").style.display = "none";
  document.getElementById("booksSection").classList.remove("hidden");

  document.getElementById("categoryTitle").innerText =
    category.charAt(0).toUpperCase() + category.slice(1) + " Books";

  renderBooks(category);
}

function renderBooks(category) {
  const grid = document.getElementById("booksGrid");
  grid.innerHTML = "";

  bookData[category].forEach(book => {
    grid.innerHTML += `
      <div class="book-card">
        <img src="${book.image}" alt="${book.title}">
        <h4>${book.title}</h4>
        <p>${book.author}</p>
        <p class="status ${book.available ? "available" : "borrowed"}">
          ${book.available ? "Available" : "Borrowed"}
        </p>
        <button onclick="toggleBorrow(${book.id})">
          ${book.available ? "Borrow" : "Return"}
        </button>
      </div>
    `;
  });
}

function toggleBorrow(bookId) {
  for (let category in bookData) {
    const book = bookData[category].find(b => b.id === bookId);
    if (book) {
      book.available = !book.available;
      renderBooks(category);
      break;
    }
  }
}

function goBack() {
  document.getElementById("categories").style.display = "block";
  document.getElementById("booksSection").classList.add("hidden");
}
