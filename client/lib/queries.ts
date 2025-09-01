export const QUERY_BOOKS = `
  query Books {
    books {
      id
      name
      genre
      author {
        id
        name
        age
      }
    }
  }
`

export const QUERY_AUTHORS = `
  query Authors {
    authors {
      id
      name
      age
      books { id name genre }
    }
  }
`

export const QUERY_BOOK = `
  query Book($id: ID) {
    book(id: $id) {
      id
      name
      genre
      author {
        id
        name
        age
      }
    }
  }
`

export const MUTATION_ADD_AUTHOR = `
  mutation AddAuthor($name: String!, $age: Int!) {
    addAuthor(name: $name, age: $age) {
      id
      name
      age
    }
  }
`

export const MUTATION_ADD_BOOK = `
  mutation AddBook($name: String!, $genre: String!, $authorId: ID!) {
    addBook(name: $name, genre: $genre, authorId: $authorId) {
      id
      name
      genre
      author { id name }
    }
  }
`
