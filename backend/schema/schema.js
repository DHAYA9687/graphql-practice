
import { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLNonNull, GraphQLInt, GraphQLList, GraphQLID } from "graphql";
import Book from "../models/bookSchema.js";
import Author from "../models/authorSchema.js";
// Authors array
// const authors = [
//     { id: 1, name: "J.K. Rowling", age: 55 },
//     { id: 2, name: "George R.R. Martin", age: 76 },
//     { id: 3, name: "J.R.R. Tolkien", age: 81 }
// ];

// // Books array
// const books = [
//     { id: 1, name: "Harry Potter and the Sorcerer's Stone", authorId: 1 },
//     { id: 2, name: "Harry Potter and the Chamber of Secrets", authorId: 1 },
//     { id: 3, name: "A Game of Thrones", authorId: 2 },
//     { id: 4, name: "A Clash of Kings", authorId: 2 },
//     { id: 5, name: "The Fellowship of the Ring", authorId: 3 },
//     { id: 6, name: "The Two Towers", authorId: 3 }
// ];

const BookType = new GraphQLObjectType({
    name: "Book",
    description: "This represent a book written by an author",
    fields: () => ({
        id: { type: GraphQLNonNull(GraphQLID), },
        name: { type: GraphQLNonNull(GraphQLString) },
        authorId: { type: GraphQLNonNull(GraphQLInt) },
        genre: { type: GraphQLString },
        author: {
            type: AuthorType,
            resolve: (book) => {
                return Author.findById(book.authorId);
            }
        }
    })
})

const AuthorType = new GraphQLObjectType({
    name: "author",
    description: "This represent an author of the books",
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        age: { type: GraphQLInt },
        books: {
            type: new GraphQLList(BookType),
            resolve: (author) => {
                return Book.find({ authorId: author.id });
            }
        }
    })
})

const RootQueryType = new GraphQLObjectType({

    name: "Query",
    description: "Root Query",
    fields: () => ({
        book: {
            type: BookType,
            description: "Single book",
            args: {
                id: { type: GraphQLID }
            },
            resolve: (parent, args) => {
                return Book.findById(args.id);
            }
        },

        books: {
            type: new GraphQLList(BookType),
            description: "List of books",
            resolve: () => Book.find()
        },

        authors: {
            type: new GraphQLList(AuthorType),
            description: "List of authors",
            resolve: () => Author.find()

        },
        author: {
            type: AuthorType,
            description: " Single author",
            args: {
                id: { type: GraphQLID }
            },
            resolve(parent, args) {
                return Author.findById(args.id);
            }
        }
    })
})


const RootMutationType = new GraphQLObjectType({
    name: "Mutation",
    description: "Mutation for authors and books",
    fields: () => ({
        addAuthor: {
            type: AuthorType,
            description: "Add the single author",
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) },

            },
            resolve(parent, args) {
                const author = new Author({
                    name: args.name,
                    age: args.age,

                });
                console.log("Author :", author);

                return author.save();
            }
        },
        addBook: {
            type: BookType,
            description: "Add the single Book",
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                genre: { type: new GraphQLNonNull(GraphQLString) },
                authorId: { type: new GraphQLNonNull(GraphQLID) }

            },
            resolve(parent, args) {
                const book = new Book({
                    name: args.name,
                    genre: args.genre,
                    authorId: args.authorId
                });
                console.log("Author :", book);
                return book.save();
            }
        }
    })
})



export const schema = new GraphQLSchema({
    query: RootQueryType,
    mutation: RootMutationType
})